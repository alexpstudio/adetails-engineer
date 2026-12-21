import { getStore } from '@netlify/blobs';
import { hashIp } from './security';

interface RateBucket {
  count: number;
  resetAt: number;
}

export async function checkRateLimit(
  namespace: string,
  ip: string,
  limit: number,
  windowMs: number
): Promise<{ allowed: boolean }> {
  const salt = process.env.RATE_LIMIT_SALT || 'default-local-salt';
  const key = `${namespace}:${hashIp(ip, salt)}`;
  const now = Date.now();

  try {
    const store = getStore('rate-limits');
    const existing = (await store.get(key, { type: 'json' })) as RateBucket | null;

    if (!existing || existing.resetAt <= now) {
      await store.setJSON(key, { count: 1, resetAt: now + windowMs });
      return { allowed: true };
    }

    if (existing.count >= limit) {
      return { allowed: false };
    }

    await store.setJSON(key, { count: existing.count + 1, resetAt: existing.resetAt });
    return { allowed: true };
  } catch {
    // Em ambiente local sem Blobs configurado, não bloqueia o desenvolvimento
    return { allowed: true };
  }
}

export async function checkDailyCap(capKey: string, maxPerDay: number): Promise<boolean> {
  const today = new Date().toISOString().slice(0, 10);
  const key = `${capKey}:${today}`;

  try {
    const store = getStore('rate-limits');
    const current = ((await store.get(key, { type: 'json' })) as { count: number } | null)?.count ?? 0;
    if (current >= maxPerDay) return false;
    await store.setJSON(key, { count: current + 1 });
    return true;
  } catch {
    return true;
  }
}
