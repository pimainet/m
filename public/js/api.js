const PENDING_SYNC_KEY = 'mtd_pending_sync_v1';

export class ApiError extends Error {
  constructor(message, status, details = null, offline = false) {
    super(message);
    this.status = status;
    this.details = details;
    this.offline = offline;
  }
}

export async function api(path, options = {}) {
  const method = options.method || 'GET';
  const headers = { ...(options.headers || {}) };
  let body = options.body;
  if (body && typeof body === 'object' && !(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(body);
  }

  let res;
  try {
    res = await fetch(path, {
      method,
      headers,
      body,
      credentials: 'same-origin',
    });
  } catch {
    throw new ApiError('Không kết nối được máy chủ. Vui lòng kiểm tra mạng.', 0, null, true);
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = {};
  }

  if (!res.ok) {
    throw new ApiError(
      data?.error || `Lỗi máy chủ (${res.status})`,
      res.status,
      data?.details || null,
      false
    );
  }
  return data;
}

export function getPendingQueue() {
  try {
    const raw = localStorage.getItem(PENDING_SYNC_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function enqueuePendingPatch(sessionId, payload, { create = null, userId = null } = {}) {
  const list = getPendingQueue().filter((x) => x.sessionId !== sessionId);
  list.push({ sessionId, payload, create, userId, queuedAt: new Date().toISOString() });
  try {
    localStorage.setItem(PENDING_SYNC_KEY, JSON.stringify(list));
  } catch {
    // ignore storage quota errors
  }
  return list.length;
}

export async function flushPendingQueue(currentUserId = null) {
  const list = getPendingQueue();
  if (list.length === 0) return { synced: 0, remaining: 0 };

  const remaining = [];
  let synced = 0;
  for (const item of list) {
    // Kết quả của tài khoản khác trên cùng máy: giữ lại chờ đúng người đăng nhập.
    if (item.userId && item.userId !== currentUserId) {
      remaining.push(item);
      continue;
    }
    try {
      let id = item.sessionId;
      if (item.create) {
        const res = await api('/api/sessions', { method: 'POST', body: item.create });
        id = res.session.id;
      }
      await api(`/api/sessions/${encodeURIComponent(id)}`, { method: 'PATCH', body: item.payload });
      synced++;
    } catch (err) {
      // Lỗi tạm thời (mất mạng, máy chủ lỗi, hết phiên đăng nhập) thì giữ lại.
      if (err.offline || err.status >= 500 || err.status === 401 || err.status === 403) remaining.push(item);
    }
  }
  try {
    localStorage.setItem(PENDING_SYNC_KEY, JSON.stringify(remaining));
  } catch {
    // ignore
  }
  return { synced, remaining: remaining.length };
}
