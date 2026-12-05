export interface RealtimeWishEntry {
  id: string;
  name: string;
  relation?: string;
  message: string;
  createdAt: number; // Unix timestamp ms
}

const STORAGE_KEY = 'hyduyen_realtime_wishes_v1';
const CHANNEL_NAME = 'hyduyen_wishes_realtime';
const LOCAL_EVENT_NAME = 'hyduyen:wishes-updated';
const MAX_WISHES = 200;

const CUSTOM_API_URL = (import.meta.env.VITE_WISHES_API_URL as string | undefined)?.trim() || '';
const FIREBASE_DB_URL = ((import.meta.env.VITE_FIREBASE_DB_URL as string | undefined)?.trim() || '').replace(
  /\/+$/,
  '',
);
const DEFAULT_API_URL = '/api/wishes';

let defaultApiUnavailable = false;

function getActiveApiUrl(): string | null {
  if (CUSTOM_API_URL) return CUSTOM_API_URL;
  if (FIREBASE_DB_URL) return null;
  return defaultApiUnavailable ? null : DEFAULT_API_URL;
}

export function isCloudSyncEnabled(): boolean {
  return Boolean(FIREBASE_DB_URL || CUSTOM_API_URL || !defaultApiUnavailable);
}

export function formatRelativeTime(
  createdAt: number,
  nowMs: number,
): {
  relative: string;
  exact: string;
} {
  const diffSec = Math.max(0, Math.floor((nowMs - createdAt) / 1000));
  const d = new Date(createdAt);
  const exact = `${d.toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  })} · ${d.toLocaleDateString('vi-VN')}`;

  if (diffSec < 45) return { relative: 'Vừa xong', exact };
  if (diffSec < 3600) {
    return { relative: `${Math.floor(diffSec / 60)} phút trước`, exact };
  }
  if (diffSec < 86400) {
    return { relative: `${Math.floor(diffSec / 3600)} giờ trước`, exact };
  }
  return { relative: exact, exact };
}

function sanitizeWish(raw: unknown): RealtimeWishEntry | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const id = typeof obj.id === 'string' ? obj.id.trim() : '';
  const name = typeof obj.name === 'string' ? obj.name.trim() : '';
  const message = typeof obj.message === 'string' ? obj.message.trim() : '';
  const createdAt = typeof obj.createdAt === 'number' && Number.isFinite(obj.createdAt) ? obj.createdAt : 0;
  const relation = typeof obj.relation === 'string' && obj.relation.trim() ? obj.relation.trim() : undefined;

  if (!id || !name || !message || createdAt <= 0) return null;
  return { id, name, relation, message, createdAt };
}

function normalizeWishList(raw: unknown): RealtimeWishEntry[] {
  let items: unknown[] = [];
  if (Array.isArray(raw)) {
    items = raw;
  } else if (raw && typeof raw === 'object') {
    const record = raw as Record<string, unknown>;
    if (Array.isArray(record.wishes)) {
      items = record.wishes;
    } else {
      items = Object.values(record);
    }
  }

  const byId = new Map<string, RealtimeWishEntry>();
  for (const item of items) {
    const clean = sanitizeWish(item);
    if (clean) {
      byId.set(clean.id, clean);
    }
  }

  return Array.from(byId.values())
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, MAX_WISHES);
}

function wishesSignature(list: RealtimeWishEntry[]): string {
  return list.map((w) => `${w.id}:${w.createdAt}:${w.message}`).join('|');
}

export function loadLocalWishes(): RealtimeWishEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return normalizeWishList(JSON.parse(raw));
  } catch {
    return [];
  }
}

function persistLocalWishes(entries: RealtimeWishEntry[], broadcast = false): RealtimeWishEntry[] {
  const normalized = normalizeWishList(entries);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    // ignore storage quota errors
  }

  // Notify subscribers in the SAME tab immediately (BroadcastChannel & storage event only fire in other tabs)
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<RealtimeWishEntry[]>(LOCAL_EVENT_NAME, { detail: normalized }));
  }

  if (broadcast && typeof BroadcastChannel !== 'undefined') {
    try {
      const ch = new BroadcastChannel(CHANNEL_NAME);
      ch.postMessage({ type: 'NEW_WISH', entries: normalized });
      ch.close();
    } catch {
      // ignore
    }
  }

  return normalized;
}

export async function fetchWishes(): Promise<RealtimeWishEntry[]> {
  if (FIREBASE_DB_URL) {
    try {
      const res = await fetch(`${FIREBASE_DB_URL}/wishes.json`, {
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      });
      if (res.ok) {
        const data: unknown = await res.json();
        const normalized = normalizeWishList(data ?? []);
        return persistLocalWishes(normalized, false);
      }
    } catch {
      // Fallback to localStorage below
    }
  }

  const apiUrl = getActiveApiUrl();
  if (apiUrl) {
    try {
      const res = await fetch(apiUrl, {
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      });
      if (res.ok) {
        const data: unknown = await res.json();
        const normalized = normalizeWishList(data);
        return persistLocalWishes(normalized, false);
      }
      if (!CUSTOM_API_URL && (res.status === 404 || res.status === 503)) {
        defaultApiUnavailable = true;
      }
    } catch {
      // Fallback to localStorage below
    }
  }

  return loadLocalWishes();
}

export async function postWish(entry: RealtimeWishEntry): Promise<RealtimeWishEntry[]> {
  const cleanEntry = sanitizeWish(entry) ?? entry;
  const optimistic = persistLocalWishes([cleanEntry, ...loadLocalWishes()], true);

  if (FIREBASE_DB_URL) {
    try {
      const res = await fetch(`${FIREBASE_DB_URL}/wishes/${encodeURIComponent(cleanEntry.id)}.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanEntry),
      });
      if (res.ok) {
        return fetchWishes();
      }
    } catch {
      // Keep local optimistic update
    }
    return optimistic;
  }

  const apiUrl = getActiveApiUrl();
  if (apiUrl) {
    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanEntry),
      });
      if (res.ok) {
        const payload: unknown = await res.json().catch(() => null);
        const serverList = normalizeWishList(payload);
        if (serverList.length > 0) {
          return persistLocalWishes(serverList, true);
        }
        return fetchWishes();
      }
      if (!CUSTOM_API_URL && (res.status === 404 || res.status === 503)) {
        defaultApiUnavailable = true;
      }
    } catch {
      // Keep local optimistic update
    }
  }

  return optimistic;
}

export function subscribeRealtimeWishes(
  onUpdate: (entries: RealtimeWishEntry[]) => void,
): () => void {
  let lastSig = wishesSignature(loadLocalWishes());

  const emitIfChanged = (entries: RealtimeWishEntry[]) => {
    const normalized = normalizeWishList(entries);
    const sig = wishesSignature(normalized);
    if (sig !== lastSig) {
      lastSig = sig;
      onUpdate(normalized);
    }
  };

  // 1. Same-tab live updates (e.g. Chapter 06 form -> GlobalChrome livestream overlay)
  const onLocalEvent = (ev: Event) => {
    const custom = ev as CustomEvent<RealtimeWishEntry[]>;
    if (Array.isArray(custom.detail)) {
      emitIfChanged(custom.detail);
    }
  };
  window.addEventListener(LOCAL_EVENT_NAME, onLocalEvent);

  // 2. Same-browser multi-tab live updates
  let channel: BroadcastChannel | null = null;
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      channel = new BroadcastChannel(CHANNEL_NAME);
      channel.onmessage = (ev) => {
        if (ev.data?.type === 'NEW_WISH' && Array.isArray(ev.data.entries)) {
          const merged = persistLocalWishes(ev.data.entries as RealtimeWishEntry[], false);
          emitIfChanged(merged);
        }
      };
    } catch {
      channel = null;
    }
  }

  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      emitIfChanged(loadLocalWishes());
    }
  };
  window.addEventListener('storage', onStorage);

  // 3. Cross-guest real-time cloud sync (Firebase SSE push or HTTP API polling)
  let eventSource: EventSource | null = null;
  let pollTimer: number | null = null;
  const firebaseRecords = new Map<string, RealtimeWishEntry>();

  const startPolling = (intervalMs: number) => {
    if (pollTimer !== null) return;
    pollTimer = window.setInterval(() => {
      if (!FIREBASE_DB_URL && !getActiveApiUrl()) {
        if (pollTimer !== null) {
          window.clearInterval(pollTimer);
          pollTimer = null;
        }
        return;
      }
      if (document.visibilityState === 'visible') {
        void fetchWishes().then(emitIfChanged);
      }
    }, intervalMs);
  };

  if (FIREBASE_DB_URL && typeof EventSource !== 'undefined') {
    try {
      eventSource = new EventSource(`${FIREBASE_DB_URL}/wishes.json`);
      const applyFirebasePatch = (path: string, data: unknown) => {
        if (path === '/') {
          firebaseRecords.clear();
          if (data && typeof data === 'object') {
            for (const [k, v] of Object.entries(data as Record<string, unknown>)) {
              const clean = sanitizeWish(v);
              if (clean) firebaseRecords.set(k, clean);
            }
          }
        } else {
          const key = path.replace(/^\/+/, '').split('/')[0];
          if (key) {
            if (data === null) {
              firebaseRecords.delete(key);
            } else {
              const clean = sanitizeWish(data);
              if (clean) firebaseRecords.set(key, clean);
            }
          }
        }
        const merged = persistLocalWishes(Array.from(firebaseRecords.values()), false);
        emitIfChanged(merged);
      };

      eventSource.addEventListener('put', (ev) => {
        try {
          const parsed = JSON.parse((ev as MessageEvent<string>).data) as {
            path?: string;
            data?: unknown;
          };
          applyFirebasePatch(parsed.path ?? '/', parsed.data);
        } catch {
          // ignore malformed SSE chunk
        }
      });

      eventSource.addEventListener('patch', (ev) => {
        try {
          const parsed = JSON.parse((ev as MessageEvent<string>).data) as {
            path?: string;
            data?: Record<string, unknown>;
          };
          if ((parsed.path ?? '/') === '/' && parsed.data && typeof parsed.data === 'object') {
            for (const [k, v] of Object.entries(parsed.data)) {
              const clean = sanitizeWish(v);
              if (clean) firebaseRecords.set(k, clean);
            }
            const merged = persistLocalWishes(Array.from(firebaseRecords.values()), false);
            emitIfChanged(merged);
          }
        } catch {
          // ignore malformed SSE chunk
        }
      });

      eventSource.onerror = () => {
        // Fall back to short polling if SSE is blocked by an in-app browser
        startPolling(3000);
      };
    } catch {
      startPolling(3000);
    }
  } else if (FIREBASE_DB_URL || getActiveApiUrl()) {
    startPolling(3000);
  }

  const onFocusOrVisible = () => {
    if (document.visibilityState === 'visible' && (FIREBASE_DB_URL || getActiveApiUrl())) {
      void fetchWishes().then(emitIfChanged);
    }
  };
  window.addEventListener('focus', onFocusOrVisible);
  document.addEventListener('visibilitychange', onFocusOrVisible);

  return () => {
    window.removeEventListener(LOCAL_EVENT_NAME, onLocalEvent);
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('focus', onFocusOrVisible);
    document.removeEventListener('visibilitychange', onFocusOrVisible);
    if (channel) channel.close();
    if (eventSource) eventSource.close();
    if (pollTimer !== null) window.clearInterval(pollTimer);
  };
}
