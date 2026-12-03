export interface RealtimeWishEntry {
  id: string;
  name: string;
  relation?: string;
  message: string;
  createdAt: number; // Unix timestamp ms
}

const STORAGE_KEY = 'hyduyen_realtime_wishes_v1';
const CHANNEL_NAME = 'hyduyen_wishes_realtime';
const API_URL = import.meta.env.VITE_WISHES_API_URL as string | undefined;

export function formatRelativeTime(createdAt: number, nowMs: number): {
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

export function loadLocalWishes(): RealtimeWishEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as RealtimeWishEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function fetchWishes(): Promise<RealtimeWishEntry[]> {
  if (API_URL) {
    try {
      const res = await fetch(API_URL, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const data = (await res.json()) as RealtimeWishEntry[];
        if (Array.isArray(data)) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
          return data;
        }
      }
    } catch {
      // Fallback to localStorage below
    }
  }
  return loadLocalWishes();
}

export async function postWish(entry: RealtimeWishEntry): Promise<RealtimeWishEntry[]> {
  const current = loadLocalWishes();
  const next = [entry, ...current];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }

  // Broadcast immediately to any open tabs in real time
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      const ch = new BroadcastChannel(CHANNEL_NAME);
      ch.postMessage({ type: 'NEW_WISH', entries: next });
      ch.close();
    } catch {
      // ignore
    }
  }

  if (API_URL) {
    try {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      });
    } catch {
      // Keep local optimistic update
    }
  }

  return next;
}

export function subscribeRealtimeWishes(
  onUpdate: (entries: RealtimeWishEntry[]) => void,
): () => void {
  let channel: BroadcastChannel | null = null;
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      channel = new BroadcastChannel(CHANNEL_NAME);
      channel.onmessage = (ev) => {
        if (ev.data?.type === 'NEW_WISH' && Array.isArray(ev.data.entries)) {
          onUpdate(ev.data.entries as RealtimeWishEntry[]);
        }
      };
    } catch {
      channel = null;
    }
  }

  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      onUpdate(loadLocalWishes());
    }
  };
  window.addEventListener('storage', onStorage);

  // Optional live polling if external API endpoint is configured
  let pollTimer: number | null = null;
  if (API_URL) {
    pollTimer = window.setInterval(async () => {
      const latest = await fetchWishes();
      onUpdate(latest);
    }, 8000);
  }

  return () => {
    window.removeEventListener('storage', onStorage);
    if (channel) channel.close();
    if (pollTimer !== null) window.clearInterval(pollTimer);
  };
}
