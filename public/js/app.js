import { bindUiSounds } from './sound.js';
import { api, flushPendingQueue, getPendingQueue } from './api.js';
import { UI_ICONS } from './icons.js';
import { renderAdminView } from './views/admin.js';
import { renderAuthView } from './views/auth.js';
import { renderChildrenView } from './views/children.js';
import { renderGuideView } from './views/guide.js';
import { mountSubscriptionCard } from './views/subscriptions.js';
import { renderGamesView } from './views/games.js';
import { renderHistoryView } from './views/history.js';
import { renderHomeView } from './views/home.js';
import { renderPlayView } from './views/play.js';

const ACTIVE_CHILD_KEY = 'mtd_active_child_id';
const appEl = document.getElementById('app');
const toastRoot = document.getElementById('toast-root');
const offlineBanner = document.getElementById('offline-banner');
const offlineText = document.getElementById('offline-text');
const syncRetryBtn = document.getElementById('sync-retry-btn');

const state = {
  user: null,
  children: [],
  activeChildId: localStorage.getItem(ACTIVE_CHILD_KEY) || '',
};

function showToast(message, type = '') {
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = message;
  toastRoot.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3000);
}

function updateOfflineUi() {
  const pending = getPendingQueue().length;
  const offline = !navigator.onLine;
  if (offline || pending > 0) {
    offlineBanner.classList.remove('hidden');
    if (offline) {
      offlineText.textContent = pending > 0
        ? `Đang ngoại tuyến — còn ${pending} kết quả lưu tạm trên máy.`
        : 'Đang ngoại tuyến — bạn vẫn xem được giao diện, kết quả sẽ tự lưu tạm.';
      syncRetryBtn.classList.add('hidden');
    } else {
      offlineText.textContent = `Đã có mạng trở lại — có ${pending} kết quả đang chờ đồng bộ.`;
      syncRetryBtn.classList.remove('hidden');
    }
  } else {
    offlineBanner.classList.add('hidden');
  }
}

async function trySyncPending() {
  if (!navigator.onLine || !state.user) return;
  const res = await flushPendingQueue(state.user.id);
  if (res.synced > 0) {
    showToast(`Đã đồng bộ ${res.synced} kết quả lưu tạm lên hệ thống!`, 'ok');
  }
  updateOfflineUi();
}

window.addEventListener('online', () => { updateOfflineUi(); trySyncPending(); });
window.addEventListener('offline', updateOfflineUi);
syncRetryBtn.addEventListener('click', trySyncPending);

function getActiveChild() {
  if (!state.children.length) return null;
  const found = state.children.find((c) => c.id === state.activeChildId);
  if (found) return found;
  state.activeChildId = state.children[0].id;
  localStorage.setItem(ACTIVE_CHILD_KEY, state.activeChildId);
  return state.children[0];
}

async function refreshChildren(preferId = null) {
  const res = await api('/api/children');
  state.children = res.children || [];
  if (preferId) {
    state.activeChildId = preferId;
    localStorage.setItem(ACTIVE_CHILD_KEY, preferId);
  }
  getActiveChild();
}

function selectChild(childId) {
  state.activeChildId = childId;
  localStorage.setItem(ACTIVE_CHILD_KEY, childId);
  route();
}

function navigate(hash) {
  if (window.location.hash === hash) {
    route();
  } else {
    window.location.hash = hash;
  }
}

function renderBottomNav(activeRoute) {
  let nav = document.getElementById('bottom-nav');
  const shouldHide = !state.user || activeRoute === 'play';
  if (shouldHide) {
    if (nav) nav.remove();
    document.body.classList.add('no-nav');
    return;
  }
  document.body.classList.remove('no-nav');
  if (!nav) {
    nav = document.createElement('nav');
    nav.id = 'bottom-nav';
    nav.className = 'bottom-nav';
    nav.setAttribute('aria-label', 'Điều hướng chính');
    document.body.appendChild(nav);
  }
  const items = [
    { key: 'home', hash: '#/home', label: 'Trang chủ', icon: UI_ICONS.home },
    { key: 'history', hash: '#/history', label: 'Lịch sử', icon: UI_ICONS.history },
    { key: 'children', hash: '#/children', label: 'Hồ sơ', icon: UI_ICONS.profile },
  ];
  if (state.user?.role === 'admin') {
    items.push({ key: 'admin', hash: '#/admin', label: 'Quản trị', icon: UI_ICONS.admin });
  }
  nav.innerHTML = items
    .map(
      (it) => `<button type="button" class="nav-item ${activeRoute === it.key ? 'active' : ''}" data-hash="${it.hash}">${it.icon}<span>${it.label}</span></button>`
    )
    .join('');
  nav.querySelectorAll('[data-hash]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.hash));
  });
}

async function handleLogout() {
  try {
    await api('/api/auth/logout', { method: 'POST' });
  } catch { /* ignore */ }
  state.user = null;
  state.children = [];
  state.activeChildId = '';
  localStorage.removeItem(ACTIVE_CHILD_KEY);
  showToast('Đã đăng xuất.', 'ok');
  navigate('#/auth');
}

function parseHash() {
  const raw = (window.location.hash || '#/home').replace(/^#\/?/, '');
  const [pathPart, qsPart = ''] = raw.split('?');
  return {
    routeName: pathPart || 'home',
    query: new URLSearchParams(qsPart),
  };
}

async function route() {
  const { routeName, query } = parseHash();
  // Màn của bé (đường học và bài chơi) không có thanh menu.
  document.body.classList.toggle('kid', Boolean(state.user && state.children.length) && ['', 'home', 'play'].includes(routeName || ''));
  window.speechSynthesis?.cancel();
  document.getElementById('sub-card')?.remove();
  updateOfflineUi();

  if (!state.user) {
    appEl.classList.remove('wide');
    renderBottomNav('auth');
    renderAuthView(appEl, {
      showToast,
      async onAuthSuccess(user) {
        state.user = (await api('/api/auth/me')).user;
        await refreshChildren();
        await trySyncPending();
        navigate(state.children.length === 0 ? '#/children?new=1' : '#/home');
      },
    });
    return;
  }

  appEl.classList.toggle('wide', routeName === 'admin');
  renderBottomNav(routeName);

  const ctx = {
    user: state.user,
    children: state.children,
    activeChild: getActiveChild(),
    query,
    navigate,
    selectChild,
    refreshChildren,
    showToast,
    onLogout: handleLogout,
    updateOfflineUi,
  };

  window.scrollTo({ top: 0 });
  if (routeName === 'games') return renderGamesView(appEl, ctx);
  if (routeName === 'guide') return renderGuideView(appEl, ctx);
  if (routeName === 'play') return renderPlayView(appEl, ctx);
  if (routeName === 'history') return renderHistoryView(appEl, ctx);
  if (routeName === 'children') return renderChildrenView(appEl, ctx);
  if (routeName === 'admin') {
    if (state.user.role === 'admin') mountSubscriptionCard(appEl, ctx);
    return renderAdminView(appEl, ctx);
  }
  return renderHomeView(appEl, ctx);
}

async function boot() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
  try {
    const me = await api('/api/auth/me');
    state.user = me.user;
    await refreshChildren();
    await trySyncPending();
  } catch {
    state.user = null;
  }
  window.addEventListener('hashchange', route);
  route();
}

boot();

bindUiSounds();
