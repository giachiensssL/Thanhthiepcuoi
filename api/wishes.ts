interface WishEntry {
  id: string;
  name: string;
  relation?: string;
  message: string;
  createdAt: number;
}

interface NodeReq {
  method?: string;
  body?: unknown;
  on?: (event: string, listener: (chunk: Uint8Array | string) => void) => void;
}

interface NodeRes {
  status: (code: number) => NodeRes;
  setHeader: (name: string, value: string) => void;
  json: (data: unknown) => void;
  end: (body?: string) => void;
}

const REDIS_KEY = 'hyduyen:wishes:v1';
const MAX_WISHES = 200;

function getRedisConfig(): { url: string; token: string } | null {
  const url = (
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_URL ||
    ''
  )
    .trim()
    .replace(/\/+$/, '');
  const token = (
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    ''
  ).trim();

  if (!url || !token) return null;
  return { url, token };
}

async function redisCommand(
  config: { url: string; token: string },
  command: string[],
): Promise<unknown> {
  const response = await fetch(config.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
  });
  if (!response.ok) {
    throw new Error(`Redis REST error: ${response.status}`);
  }
  const data = (await response.json()) as { result?: unknown };
  return data.result;
}

async function redisPipeline(
  config: { url: string; token: string },
  commands: string[][],
): Promise<Array<{ result?: unknown }>> {
  const response = await fetch(`${config.url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
  });
  if (!response.ok) {
    throw new Error(`Redis pipeline error: ${response.status}`);
  }
  return (await response.json()) as Array<{ result?: unknown }>;
}

function parseWishList(rawList: unknown): WishEntry[] {
  if (!Array.isArray(rawList)) return [];
  const byId = new Map<string, WishEntry>();

  for (const item of rawList) {
    try {
      const parsed = (typeof item === 'string' ? JSON.parse(item) : item) as Record<string, unknown>;
      const id = typeof parsed?.id === 'string' ? parsed.id.trim() : '';
      const name = typeof parsed?.name === 'string' ? parsed.name.trim() : '';
      const message = typeof parsed?.message === 'string' ? parsed.message.trim() : '';
      const createdAt =
        typeof parsed?.createdAt === 'number' && Number.isFinite(parsed.createdAt)
          ? parsed.createdAt
          : 0;
      const relation =
        typeof parsed?.relation === 'string' && parsed.relation.trim()
          ? parsed.relation.trim()
          : undefined;

      if (id && name && message && createdAt > 0) {
        byId.set(id, { id, name, relation, message, createdAt });
      }
    } catch {
      // skip malformed item
    }
  }

  return Array.from(byId.values())
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, MAX_WISHES);
}

async function readJsonBody(req: NodeReq): Promise<Record<string, unknown> | null> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      return null;
    }
  }
  if (typeof req.on !== 'function') return null;

  return new Promise((resolve) => {
    let raw = '';
    req.on?.('data', (chunk) => {
      raw += typeof chunk === 'string' ? chunk : Buffer.from(chunk).toString('utf8');
    });
    req.on?.('end', () => {
      try {
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : null);
      } catch {
        resolve(null);
      }
    });
  });
}

export default async function handler(req: NodeReq, res: NodeRes): Promise<void> {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  const redis = getRedisConfig();
  if (!redis) {
    res.status(503).json({
      configured: false,
      error: 'Wishes storage is not configured (missing KV_REST_API_URL / UPSTASH_REDIS_REST_URL).',
    });
    return;
  }

  try {
    if (req.method === 'GET') {
      const result = await redisCommand(redis, ['LRANGE', REDIS_KEY, '0', String(MAX_WISHES - 1)]);
      res.status(200).json(parseWishList(result));
      return;
    }

    if (req.method === 'POST') {
      const body = await readJsonBody(req);
      const name = typeof body?.name === 'string' ? body.name.trim().slice(0, 80) : '';
      const message = typeof body?.message === 'string' ? body.message.trim().slice(0, 500) : '';
      const relation =
        typeof body?.relation === 'string' && body.relation.trim()
          ? body.relation.trim().slice(0, 60)
          : undefined;

      if (name.length < 1 || message.length < 2) {
        res.status(400).json({ error: 'Invalid wish payload' });
        return;
      }

      const id =
        typeof body?.id === 'string' && body.id.trim()
          ? body.id.trim().slice(0, 64)
          : `wish-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const createdAt =
        typeof body?.createdAt === 'number' && Number.isFinite(body.createdAt)
          ? body.createdAt
          : Date.now();

      const entry: WishEntry = { id, name, relation, message, createdAt };
      const results = await redisPipeline(redis, [
        ['LPUSH', REDIS_KEY, JSON.stringify(entry)],
        ['LTRIM', REDIS_KEY, '0', String(MAX_WISHES - 1)],
        ['LRANGE', REDIS_KEY, '0', String(MAX_WISHES - 1)],
      ]);

      const latest = parseWishList(results[2]?.result);
      res.status(201).json(latest);
      return;
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Internal server error';
    res.status(500).json({ error: msg });
  }
}
