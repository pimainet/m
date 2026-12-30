import { api, enqueuePendingPatch } from '../api.js';
import { mountGameEngine } from '../engines/index.js';
import { celebrate } from '../celebrate.js';
import { resolveContent } from '../variant.js';
import { difficultyLabel, escapeHtml, UI_ICONS } from '../icons.js';

const DRAFT_PREFIX = 'mtd_play_draft_';

function saveDraft(key, draft) {
  try {
    sessionStorage.setItem(DRAFT_PREFIX + key, JSON.stringify(draft));
  } catch { /* ignore */ }
}
function loadDraft(key) {
  try {
    const raw = sessionStorage.getItem(DRAFT_PREFIX + key);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
function clearDraft(key) {
  try { sessionStorage.removeItem(DRAFT_PREFIX + key); } catch { /* ignore */ }
}

export async function renderPlayView(container, ctx) {
  const { activeChild, navigate, showToast, query, updateOfflineUi } = ctx;
  const exerciseId = query.get('ex');
  const resumeSessionId = query.get('session');
  const initialVariantId = query.get('variant') || '';
  const isReview = query.get('review') === '1';

  if (!activeChild) {
    navigate('#/children?new=1');
    return;
  }
  if (!exerciseId) {
    navigate('#/games');
    return;
  }

  container.innerHTML = `<div class="card empty-state"><p>Đang mở hoạt động...</p></div>`;

  let exData;
  try {
    exData = await api(`/api/exercises/${encodeURIComponent(exerciseId)}`);
  } catch (err) {
    showToast(err.message, 'err');
    navigate('#/games');
    return;
  }

  const { exercise, gameType, competency, template } = exData;
  const draftKey = `${activeChild.id}_${exercise.id}`;
  const saved = loadDraft(draftKey);

  // Create or resume session on server
  let sessionId = resumeSessionId || saved?.sessionId || null;
  let startedAtMs = saved?.startedAtMs || Date.now();
  let step = saved?.step || 'guide'; // guide | play | explain | observe | done
  let selectedVariantId = initialVariantId || saved?.selectedVariantId || '';
  let gameState = saved?.gameState || {};
  let hintsShown = saved?.hintsShown || 0;
  let rephraseShown = saved?.rephraseShown || false;
  let rephraseCount = saved?.rephraseCount || 0;
  let lastEval = saved?.lastEval || null;
  let childExplanation = saved?.childExplanation || '';
  let childCreatedChallenge = saved?.childCreatedChallenge || '';
  let obs = saved?.obs || {
    supportLevel: null,
    explanationQuality: 'not_asked',
    transferReadiness: null,
    engagement: null,
    parentObservation: '',
    checks: [],
  };
  let savedResult = null;
  let nextSuggestions = [];

  if (sessionId) {
    try {
      const sRes = await api(`/api/sessions/${encodeURIComponent(sessionId)}`);
      if (sRes.session && sRes.session.status === 'in_progress') {
        if (!saved) {
          step = sRes.session.currentStep || 'guide';
          hintsShown = sRes.session.hintsUsed || 0;
          rephraseCount = sRes.session.rephraseUsed || 0;
          selectedVariantId = sRes.session.variantId || selectedVariantId;
          childExplanation = sRes.session.childExplanation || '';
          childCreatedChallenge = sRes.session.childCreatedChallenge || '';
        }
      } else {
        sessionId = null;
      }
    } catch {
      // Keep local draft working even if temporarily offline
    }
  }

  // Giữ cố định một mã yêu cầu để gửi lại không tạo phiên trùng.
  const clientRequestId = saved?.clientRequestId || `req_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const createBody = () => ({
    childId: activeChild.id,
    exerciseId: exercise.id,
    variantId: selectedVariantId || null,
    isReview,
    clientRequestId,
  });

  const ensureSession = async () => {
    if (sessionId) return sessionId;
    try {
      const res = await api('/api/sessions', { method: 'POST', body: createBody() });
      sessionId = res.session.id;
      persistDraft();
      return sessionId;
    } catch {
      return null;
    }
  };

  const getActiveContent = () => resolveContent(exercise, gameType.engine, selectedVariantId);

  const persistDraft = () => {
    saveDraft(draftKey, {
      sessionId,
      clientRequestId,
      startedAtMs,
      step,
      selectedVariantId,
      gameState,
      hintsShown,
      rephraseShown,
      rephraseCount,
      lastEval,
      childExplanation,
      childCreatedChallenge,
      obs,
    });
  };

  const syncProgressSoft = async (extra = {}) => {
    if (!sessionId) return;
    try {
      await api(`/api/sessions/${encodeURIComponent(sessionId)}`, {
        method: 'PATCH',
        body: {
          currentStep: step,
          hintsUsed: hintsShown,
          rephraseUsed: rephraseCount,
          durationSeconds: Math.round((Date.now() - startedAtMs) / 1000),
          ...extra,
        },
      });
    } catch {
      // silent during active play; finish handles offline queueing
    }
  };

  const finishSession = async (status, extraPayload = {}) => {
    const sid = await ensureSession();
    const payload = {
      status,
      currentStep: status === 'ended_early' ? 'ended_early' : 'done',
      hintsUsed: hintsShown,
      rephraseUsed: rephraseCount,
      childResponse: gameState,
      childExplanation,
      childCreatedChallenge,
      answerMatch: status === 'ended_early' ? 'skipped' : (lastEval?.match || 'exploratory'),
      supportLevel: status === 'ended_early' ? (obs.supportLevel || null) : obs.supportLevel,
      explanationQuality: status === 'ended_early' ? 'not_asked' : obs.explanationQuality,
      transferReadiness: status === 'ended_early' ? 'needs_review' : obs.transferReadiness,
      engagement: obs.engagement,
      parentObservation: obs.parentObservation,
      observationChecks: obs.checks,
      durationSeconds: Math.round((Date.now() - startedAtMs) / 1000),
      ...extraPayload,
    };

    if (!sid) {
      enqueuePendingPatch(clientRequestId, payload, { create: createBody(), userId: ctx.user.id });
      savedResult = { offline: true };
      clearDraft(draftKey);
      updateOfflineUi();
      return;
    }

    try {
      await api(`/api/sessions/${encodeURIComponent(sid)}`, {
        method: 'PATCH',
        body: payload,
      });
      savedResult = { offline: false };
      clearDraft(draftKey);
      try {
        const rec = await api(`/api/recommendations?childId=${encodeURIComponent(activeChild.id)}`);
        nextSuggestions = (rec.todayPlan || []).filter((x) => x.exerciseId !== exercise.id).slice(0, 2);
        if (nextSuggestions.length === 0) {
          nextSuggestions = (rec.balancedNext || []).filter((x) => x.exerciseId !== exercise.id).slice(0, 2);
        }
      } catch {
        nextSuggestions = [];
      }
    } catch (err) {
      if (err.offline || err.status >= 500 || err.status === 401) {
        enqueuePendingPatch(sid, payload, { userId: ctx.user.id });
        savedResult = { offline: true };
        clearDraft(draftKey);
        updateOfflineUi();
        showToast('Đang ngoại tuyến — đã lưu tạm kết quả trên máy!', 'warn');
      } else {
        throw err;
      }
    }
  };

  const openEarlyExitModal = () => {
    const modalRoot = document.getElementById('modal-root');
    modalRoot.innerHTML = `
      <div class="modal-backdrop" id="exit-backdrop">
        <div class="modal-panel">
          <h2 style="margin:0 0 6px;font-size:1.15rem">Dừng buổi chơi một chút nhé?</h2>
          <p class="small muted" style="margin:0 0 12px">Không sao cả! Khi bé mệt hoặc chưa muốn chơi tiếp, dừng đúng lúc giúp con giữ hứng thú lâu dài.</p>
          <div class="field">
            <label>Cảm nhận lúc này của ${escapeHtml(activeChild.nickname)}:</label>
            <div class="choice-pills" id="exit-eng">
              <button type="button" class="choice-pill active" data-eng="tired">Hơi mệt / buồn ngủ</button>
              <button type="button" class="choice-pill" data-eng="frustrated">Bài hơi khó / chưa hứng thú</button>
              <button type="button" class="choice-pill" data-eng="comfortable">Hết giờ chơi hôm nay</button>
            </div>
          </div>
          <div class="field">
            <label for="exit-note">Ghi chú nhanh (không bắt buộc):</label>
            <input id="exit-note" type="text" placeholder="Ví dụ: Con hơi đói, mai chơi tiếp..." />
          </div>
          <div class="grid-2">
            <button type="button" class="btn btn-secondary" id="exit-continue">Chơi tiếp</button>
            <button type="button" class="btn btn-primary" id="exit-confirm">Lưu & Kết thúc sớm</button>
          </div>
        </div>
      </div>
    `;
    let chosenEng = 'tired';
    modalRoot.querySelectorAll('[data-eng]').forEach((b) => {
      b.addEventListener('click', () => {
        modalRoot.querySelectorAll('[data-eng]').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        chosenEng = b.dataset.eng;
      });
    });
    modalRoot.querySelector('#exit-continue').addEventListener('click', () => { modalRoot.innerHTML = ''; });
    modalRoot.querySelector('#exit-confirm').addEventListener('click', async () => {
      obs.engagement = chosenEng;
      obs.parentObservation = modalRoot.querySelector('#exit-note').value.trim();
      modalRoot.innerHTML = '';
      await finishSession('ended_early');
      showToast('Đã lưu lại. Hẹn hai mẹ con buổi sau nhé!', 'ok');
      navigate('#/home');
    });
  };

  const stepOrder = ['guide', 'play', 'explain', 'observe', 'done'];
  const renderStepDots = () => {
    const idx = stepOrder.indexOf(step);
    return `<div class="step-dots">${stepOrder
      .map((_, i) => `<div class="step-dot ${i < idx ? 'done' : i === idx ? 'active' : ''}"></div>`)
      .join('')}</div>`;
  };

  const render = () => {
    persistDraft();
    const active = getActiveContent();
    const header = `
      <div class="play-header">
        <button class="btn-icon" type="button" id="btn-back" aria-label="Quay lại">${UI_ICONS.back}</button>
        <div style="flex:1;min-width:0;text-align:center">
          <div class="tiny muted" style="font-weight:700">${escapeHtml(gameType?.title || '')} • ${escapeHtml(exercise.id)}</div>
          <div style="font-weight:800;font-size:0.98rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(exercise.title)}</div>
        </div>
        ${step !== 'done' ? `<button class="btn btn-ghost btn-sm" type="button" id="btn-early-exit" style="font-size:0.8rem">Nghỉ</button>` : `<span style="width:40px"></span>`}
      </div>
      ${renderStepDots()}
    `;

    // STEP 1: PARENT GUIDE
    if (step === 'guide') {
      const variants = exercise.variants || [];
      const g = exercise.parentGuide || {};
      container.innerHTML = `
        <div class="play-shell">
          ${header}
          <div class="card" style="text-align:center">
            <h2>${escapeHtml(exercise.title)}</h2>
            <button class="btn btn-primary btn-block" type="button" id="btn-start-play" style="font-size:1.2rem">
              ${UI_ICONS.play} ${escapeHtml(activeChild.nickname)} chơi thôi!
            </button>
            <details style="text-align:left;margin-top:12px">
              <summary>Mẹo cho ba mẹ (không bắt buộc đọc)</summary>
              <p class="small">${escapeHtml(g.setup || '')}</p>
              <p class="small muted">${escapeHtml(g.householdTip || exercise.householdActivity || '')}</p>
              ${variants.length ? `<div class="choice-pills">
                <button type="button" class="choice-pill ${!selectedVariantId ? 'active' : ''}" data-var="">Bài gốc</button>
                ${variants.map((v) => `<button type="button" class="choice-pill ${selectedVariantId === v.id ? 'active' : ''}" data-var="${escapeHtml(v.id)}">${escapeHtml(v.label)}</button>`).join('')}
              </div>` : ''}
            </details>
          </div>
        </div>
      `;

      bindCommon(container);
      container.querySelectorAll('[data-var]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedVariantId = btn.dataset.var;
          gameState = {};
          lastEval = null;
          hintsShown = 0;
          rephraseShown = false;
          render();
        });
      });
      container.querySelector('#btn-start-play').addEventListener('click', async () => {
        await ensureSession();
        step = 'play';
        startedAtMs = Date.now();
        syncProgressSoft();
        render();
      });
      return;
    }

    // STEP 2: CHILD PLAY ZONE
    if (step === 'play') {
      const mounted = mountGameEngine(gameType.engine, active.displayData, gameState, {
        onStateChange(next) {
          gameState = next;
          lastEval = null;
          render();
        },
      });
      const availableHints = active.hints || [];
      const shownHints = availableHints.slice(0, hintsShown);

      container.innerHTML = `
        <div class="play-shell">
          ${header}
          <div class="child-stage">
            ${active.variant ? `<div style="text-align:center;margin-bottom:8px"><span class="badge badge-reason">${escapeHtml(active.variant.label)}</span></div>` : ''}
            <h2 class="child-question">${escapeHtml(active.question)}</h2>
            <div id="game-mount">${mounted.html}</div>

            ${
              rephraseShown && active.rephrasePrompt
                ? `<div class="hint-box" style="background:#EEF4FD;border-color:#C8DBF6"><strong style="color:var(--reason)">Nói cách khác cho dễ hiểu:</strong> ${escapeHtml(active.rephrasePrompt)}</div>`
                : ''
            }

            ${shownHints
              .map(
                (h, i) => `<div class="hint-box"><strong>Gợi ý ${i + 1}:</strong> ${escapeHtml(typeof h === 'string' ? h : h.text)}</div>`
              )
              .join('')}

            ${
              lastEval
                ? `<div class="feedback-box ${lastEval.match === 'primary' || lastEval.match === 'alternative' || lastEval.match === 'exploratory' ? 'ok' : 'gentle'}">
                    <strong>${escapeHtml(lastEval.title)}</strong>
                    <div style="margin-top:4px">${escapeHtml(lastEval.detail)}</div>
                   </div>`
                : ''
            }
          </div>

          <div class="stack">
            <button type="button" class="btn btn-primary btn-block" id="btn-check">
              ${lastEval && (lastEval.match === 'primary' || lastEval.match === 'alternative' || lastEval.match === 'exploratory')
                ? 'Xong rồi! 🎉'
                : 'Kiểm tra câu trả lời'}
            </button>
            <div class="grid-2">
              <button type="button" class="btn btn-secondary btn-sm" id="btn-hint" ${hintsShown >= availableHints.length ? 'disabled' : ''}>
                ${UI_ICONS.lightbulb} ${hintsShown === 0 ? 'Gợi ý nhẹ' : hintsShown >= availableHints.length ? 'Đã mở hết gợi ý' : `Thêm gợi ý (${hintsShown}/${availableHints.length})`}
              </button>
              <button type="button" class="btn btn-secondary btn-sm" id="btn-rephrase" ${active.rephrasePrompt ? '' : 'hidden'}>
                Diễn đạt lại câu hỏi
              </button>
            </div>
            ${
              lastEval && lastEval.match === 'needs_support'
                ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-skip-explain">Để mai thử tiếp →</button>`
                : ''
            }
          </div>
        </div>
      `;

      bindCommon(container);
      mounted.bind(container.querySelector('#game-mount'));

      container.querySelector('#btn-hint').addEventListener('click', () => {
        if (hintsShown < availableHints.length) {
          hintsShown++;
          syncProgressSoft();
          render();
        }
      });
      container.querySelector('#btn-rephrase').addEventListener('click', () => {
        rephraseShown = true;
        rephraseCount++;
        syncProgressSoft();
        render();
      });
      container.querySelector('#btn-check').addEventListener('click', () => {
        if (lastEval && (lastEval.match === 'primary' || lastEval.match === 'alternative' || lastEval.match === 'exploratory')) {
          step = 'explain';
          syncProgressSoft({ childResponse: mounted.getResponse(), answerMatch: lastEval.match });
          render();
          return;
        }
        const result = mounted.evaluate(active.answer, active.alternatives);
        if (!result.ready) {
          showToast(result.message, 'warn');
          return;
        }
        if (result.stayOnPlay) {
          showToast(result.title, 'ok');
          lastEval = null;
          render();
          return;
        }
        lastEval = result;
        syncProgressSoft({ childResponse: mounted.getResponse(), answerMatch: result.match });
        render();
      });
      const skipBtn = container.querySelector('#btn-skip-explain');
      if (skipBtn) {
        skipBtn.addEventListener('click', () => {
          step = 'explain';
          syncProgressSoft({ childResponse: mounted.getResponse(), answerMatch: 'needs_support' });
          render();
        });
      }
      return;
    }

    // Màn kết thúc: một chạm để lưu.
    if (step !== 'done') {
      const solved = lastEval && lastEval.match !== 'needs_support';
      container.innerHTML = `
        <div class="play-shell">
          ${header}
          <div class="card" style="text-align:center">
            <div style="font-size:4rem">${solved ? '🌟' : '🌱'}</div>
            <h2>${solved ? `${escapeHtml(activeChild.nickname)} làm được rồi!` : 'Cố gắng tốt lắm!'}</h2>
            <p>Hỏi con: <strong>${escapeHtml(getActiveContent().whyPrompt || 'Vì sao con chọn vậy?')}</strong></p>
            <p class="small muted">Chạm một nút là xong:</p>
            <div class="stack">
              <button type="button" class="btn btn-primary btn-block" data-help="independent">💪 Con tự làm</button>
              <button type="button" class="btn btn-secondary btn-block" data-help="guided">🤝 Ba mẹ có giúp</button>
            </div>
          </div>
        </div>`;
      bindCommon(container);
      if (solved) celebrate(`Giỏi quá, ${activeChild.nickname}!`);
      container.querySelectorAll('[data-help]').forEach((btn) => btn.addEventListener('click', async () => {
        container.querySelectorAll('[data-help]').forEach((x) => { x.disabled = true; });
        obs.supportLevel = btn.dataset.help;
        try {
          await finishSession('completed');
          step = 'done';
          render();
        } catch (err) {
          ctx.showToast(err.message, 'err');
          container.querySelectorAll('[data-help]').forEach((x) => { x.disabled = false; });
        }
      }));
      return;
    }

    const next = nextSuggestions[0];
    container.innerHTML = `
      <div class="play-shell">
        ${header}
        <div class="card" style="text-align:center">
          <div style="font-size:4rem">🎈</div>
          <h2>Đã lưu!</h2>
          ${savedResult?.offline ? '<p class="small muted">Sẽ đồng bộ khi có mạng.</p>' : ''}
          <div class="stack">
            ${next ? '<button type="button" class="btn btn-primary btn-block" id="btn-next">Chơi tiếp ▶</button>' : ''}
            <button type="button" class="btn btn-secondary btn-block" id="btn-go-home">Nghỉ thôi</button>
          </div>
        </div>
      </div>`;
    bindCommon(container);
    container.querySelector('#btn-go-home').addEventListener('click', () => navigate('#/home'));
    container.querySelector('#btn-next')?.addEventListener('click', () => {
      const qs = new URLSearchParams({ ex: next.exerciseId });
      if (next.suggestedVariant) qs.set('variant', next.suggestedVariant.id);
      navigate(`#/play?${qs.toString()}`);
    });
  };

  function bindCommon(root) {
    const backBtn = root.querySelector('#btn-back');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        if (step === 'guide' || step === 'done') {
          navigate(`#/games?gt=${encodeURIComponent(exercise.gameTypeId)}`);
        } else if (step === 'play') {
          step = 'guide';
          render();
        } else if (step === 'explain') {
          step = 'play';
          render();
        } else if (step === 'observe') {
          step = 'explain';
          render();
        }
      });
    }
    const exitBtn = root.querySelector('#btn-early-exit');
    if (exitBtn) exitBtn.addEventListener('click', openEarlyExitModal);
  }

  render();
}
