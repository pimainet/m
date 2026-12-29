import { api, enqueuePendingPatch } from '../api.js';
import { mountGameEngine } from '../engines/index.js';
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
    supportLevel: 'light_hint',
    explanationQuality: 'partial',
    transferReadiness: 'needs_practice',
    engagement: 'comfortable',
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
      container.innerHTML = `
        <div class="play-shell">
          ${header}
          <div class="card">
            <div class="row-wrap" style="margin-bottom:8px">
              <span class="badge" style="background:${competency?.color || '#2B8A6E'}18;color:${competency?.color || '#2B8A6E'}">${escapeHtml(competency?.shortTitle || '')}</span>
              <span class="badge">${difficultyLabel(exercise.difficulty)}</span>
              <span class="badge">Nhóm ${escapeHtml(exercise.ageGroup)} tuổi</span>
              <span class="badge">v${escapeHtml(exercise.contentVersion)}</span>
            </div>
            <h2 style="margin:0 0 6px;font-size:1.18rem">${escapeHtml(exercise.title)}</h2>
            <p class="small" style="margin:0 0 12px"><strong>Mục tiêu tư duy:</strong> ${escapeHtml(exercise.thinkingGoal)}</p>
            ${template ? `<p class="tiny muted" style="margin:-6px 0 12px">Mẫu gốc: ${escapeHtml(template.title)}</p>` : ''}

            <div class="card-soft" style="margin-bottom:10px;background:#EBF7F2;border-color:#CBE5D8">
              <div class="tiny" style="font-weight:800;color:var(--pattern);text-transform:uppercase;margin-bottom:4px">Cách cha mẹ tổ chức</div>
              <p class="small" style="margin:0">${escapeHtml(exercise.parentGuide?.setup || '')}</p>
            </div>
            <div class="card-soft" style="margin-bottom:10px;background:#FFF7EB;border-color:#F2D5A5">
              <div class="tiny" style="font-weight:800;color:#9A5B06;text-transform:uppercase;margin-bottom:4px">Gợi ý kết hợp đồ vật / vận động tại nhà</div>
              <p class="small" style="margin:0">${escapeHtml(exercise.parentGuide?.householdTip || exercise.householdActivity || '')}</p>
            </div>
            ${
              exercise.parentGuide?.avoid
                ? `<div class="card-soft" style="margin-bottom:12px">
                    <div class="tiny" style="font-weight:800;color:var(--ink-muted);text-transform:uppercase;margin-bottom:3px">Điều nên tránh</div>
                    <p class="small muted" style="margin:0">${escapeHtml(exercise.parentGuide.avoid)}</p>
                   </div>`
                : ''
            }

            ${
              variants.length > 0
                ? `<div class="field">
                    <label>Chọn phiên bản tình huống:</label>
                    <div class="choice-pills">
                      <button type="button" class="choice-pill ${!selectedVariantId ? 'active' : ''}" data-var="">Bài gốc</button>
                      ${variants
                        .map(
                          (v) => `<button type="button" class="choice-pill ${selectedVariantId === v.id ? 'active' : ''}" data-var="${escapeHtml(v.id)}">${escapeHtml(v.label)}</button>`
                        )
                        .join('')}
                    </div>
                   </div>`
                : ''
            }

            <button class="btn btn-primary btn-block" type="button" id="btn-start-play" style="margin-top:8px">
              ${UI_ICONS.play} Mời ${escapeHtml(activeChild.nickname)} bắt đầu chơi
            </button>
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
                ? 'Sang bước giải thích & sáng tạo →'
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
                ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-skip-explain">Cùng cha mẹ sang phần giải thích →</button>`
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

    // STEP 3: EXPLAIN & CREATE CHALLENGE
    if (step === 'explain') {
      container.innerHTML = `
        <div class="play-shell">
          ${header}
          <div class="card">
            <span class="badge badge-ok" style="margin-bottom:8px">Bước trò chuyện cùng con</span>
            <h2 style="margin:0 0 8px;font-size:1.15rem">${escapeHtml(active.whyPrompt || 'Vì sao con chọn cách làm như vậy?')}</h2>
            <div class="field">
              <label for="child-exp">Ghi lại ngắn cách giải thích của ${escapeHtml(activeChild.nickname)} (không bắt buộc):</label>
              <textarea id="child-exp" placeholder="Ví dụ: Con thấy cứ 1 vuông lại đến 2 tròn...">${escapeHtml(childExplanation)}</textarea>
            </div>

            <div class="card-soft" style="background:#EBF7F2;border-color:#CBE5D8;margin-bottom:12px">
              <div class="tiny" style="font-weight:800;color:var(--pattern);text-transform:uppercase;margin-bottom:4px">Giải thích tham khảo (cha mẹ đọc sau khi con nói xong)</div>
              <p class="small" style="margin:0">${escapeHtml(active.explanation)}</p>
            </div>

            ${
              (active.alternatives || []).length > 0
                ? `<div class="card-soft" style="background:#EEF4FD;border-color:#C8DBF6;margin-bottom:12px">
                    <div class="tiny" style="font-weight:800;color:var(--reason);text-transform:uppercase;margin-bottom:4px">Các cách hiểu / đáp án thay thế hợp lý</div>
                    <ul style="margin:4px 0 0;padding-left:18px" class="small">
                      ${active.alternatives.map((a) => `<li><strong>${escapeHtml(a.answer)}:</strong> ${escapeHtml(a.reason)}</li>`).join('')}
                    </ul>
                   </div>`
                : ''
            }

            ${
              active.challengePrompt
                ? `<div class="card-soft" style="background:#FFF7EB;border-color:#F2D5A5;margin-bottom:12px">
                    <div class="tiny" style="font-weight:800;color:#9A5B06;text-transform:uppercase;margin-bottom:4px">Thử thách sáng tạo / Vận dụng đồ vật thật</div>
                    <p class="small" style="margin:0 0 8px">${escapeHtml(active.challengePrompt)}</p>
                    <input id="child-challenge" type="text" placeholder="Ghi nhanh thử thách con tự nghĩ (nếu có)..." value="${escapeHtml(childCreatedChallenge)}" style="width:100%;padding:9px 11px;border:1px solid #E9C789;border-radius:10px;background:#fff" />
                   </div>`
                : ''
            }

            ${
              (active.extensionQuestions || []).length > 0
                ? `<div style="margin-bottom:14px">
                    <div class="tiny muted" style="font-weight:800;text-transform:uppercase;margin-bottom:4px">Câu hỏi mở rộng gợi ý</div>
                    <ul class="small" style="margin:0;padding-left:18px;color:var(--ink-muted)">
                      ${active.extensionQuestions.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}
                    </ul>
                   </div>`
                : ''
            }

            <div class="grid-2">
              <button type="button" class="btn btn-secondary" id="btn-back-play">← Quay lại trò chơi</button>
              <button type="button" class="btn btn-primary" id="btn-to-observe">Cha mẹ ghi nhận →</button>
            </div>
          </div>
        </div>
      `;

      bindCommon(container);
      container.querySelector('#child-exp').addEventListener('input', (e) => { childExplanation = e.target.value; persistDraft(); });
      const chInp = container.querySelector('#child-challenge');
      if (chInp) chInp.addEventListener('input', (e) => { childCreatedChallenge = e.target.value; persistDraft(); });
      container.querySelector('#btn-back-play').addEventListener('click', () => { step = 'play'; render(); });
      container.querySelector('#btn-to-observe').addEventListener('click', () => {
        step = 'observe';
        // Suggest realistic initial support level from hints used (parent can change freely!)
        if (hintsShown === 0 && lastEval?.match !== 'needs_support') obs.supportLevel = 'independent';
        else if (hintsShown <= 1 && lastEval?.match !== 'needs_support') obs.supportLevel = 'light_hint';
        else obs.supportLevel = 'guided';
        render();
      });
      return;
    }

    // STEP 4: PARENT OBSERVATION
    if (step === 'observe') {
      const renderPills = (key, items) =>
        `<div class="choice-pills">${items
          .map(
            ([val, lbl]) =>
              `<button type="button" class="choice-pill ${obs[key] === val ? 'active' : ''}" data-obs-key="${key}" data-obs-val="${val}">${lbl}</button>`
          )
          .join('')}</div>`;

      container.innerHTML = `
        <div class="play-shell">
          ${header}
          <div class="card">
            <h2 style="margin:0 0 4px;font-size:1.15rem">Ghi nhận biểu hiện của ${escapeHtml(activeChild.nickname)}</h2>
            <p class="small muted" style="margin:0 0 14px">
              Dùng để gợi ý hoạt động phù hợp hơn — không chấm điểm, không gắn nhãn thông minh hay kém.
            </p>

            <div class="field">
              <label>1. Mức độ hỗ trợ con cần ở bài này (đã mở ${hintsShown} gợi ý):</label>
              ${renderPills('supportLevel', [
                ['independent', 'Tự làm được'],
                ['light_hint', 'Cần gợi ý nhẹ'],
                ['guided', 'Cần đồng hành'],
                ['co_solved', 'Cùng làm với cha mẹ'],
              ])}
            </div>

            <div class="field">
              <label>2. Khả năng giải thích lý do của con:</label>
              ${renderPills('explanationQuality', [
                ['clear', 'Giải thích rõ ràng'],
                ['partial', 'Đang tập diễn đạt'],
                ['developing', 'Cần gợi mở thêm'],
                ['not_asked', 'Hôm nay chưa hỏi'],
              ])}
            </div>

            <div class="field">
              <label>3. Bước tiếp theo cha mẹ thấy hợp với con:</label>
              ${renderPills('transferReadiness', [
                ['ready', 'Sẵn sàng bài mới vận dụng'],
                ['needs_practice', 'Luyện thêm bài cùng mức'],
                ['needs_review', 'Ôn nhẹ lại sau'],
              ])}
            </div>

            <div class="field">
              <label>4. Cảm xúc & hứng thú của con:</label>
              ${renderPills('engagement', [
                ['excited', 'Hào hứng'],
                ['comfortable', 'Thoải mái'],
                ['tired', 'Hơi mệt'],
                ['frustrated', 'Chưa muốn tiếp'],
              ])}
            </div>

            ${
              (exercise.observationCriteria || []).length > 0
                ? `<div class="field">
                    <label>Tiêu chí quan sát nhanh (tick những điều cha mẹ thấy):</label>
                    <div class="stack" style="gap:6px">
                      ${exercise.observationCriteria
                        .map(
                          (cr) => `
                          <label class="check-item">
                            <input type="checkbox" data-check="${escapeHtml(cr)}" ${obs.checks.includes(cr) ? 'checked' : ''} />
                            <span>${escapeHtml(cr)}</span>
                          </label>`
                        )
                        .join('')}
                    </div>
                   </div>`
                : ''
            }

            <div class="field">
              <label for="parent-note-obs">Ghi chú thêm của cha mẹ (không bắt buộc):</label>
              <textarea id="parent-note-obs" placeholder="Điều thú vị con vừa nói, hoặc điểm con hay nhầm để buổi sau để ý...">${escapeHtml(obs.parentObservation)}</textarea>
            </div>

            <button type="button" class="btn btn-primary btn-block" id="btn-save-obs">Lưu kết quả & xem gợi ý tiếp theo</button>
          </div>
        </div>
      `;

      bindCommon(container);
      container.querySelectorAll('[data-obs-key]').forEach((btn) => {
        btn.addEventListener('click', () => {
          obs[btn.dataset.obsKey] = btn.dataset.obsVal;
          render();
        });
      });
      container.querySelectorAll('[data-check]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const val = cb.dataset.check;
          if (cb.checked && !obs.checks.includes(val)) obs.checks.push(val);
          if (!cb.checked) obs.checks = obs.checks.filter((x) => x !== val);
          persistDraft();
        });
      });
      container.querySelector('#parent-note-obs').addEventListener('input', (e) => {
        obs.parentObservation = e.target.value;
        persistDraft();
      });
      container.querySelector('#btn-save-obs').addEventListener('click', async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        btn.textContent = 'Đang lưu...';
        try {
          await finishSession('completed');
          step = 'done';
          render();
        } catch (err) {
          btn.disabled = false;
          btn.textContent = 'Lưu kết quả & xem gợi ý tiếp theo';
          showToast(err.message, 'err');
        }
      });
      return;
    }

    // STEP 5: DONE & NEXT SUGGESTIONS
    container.innerHTML = `
      <div class="play-shell">
        ${header}
        <div class="card" style="text-align:center;padding:24px 18px">
          <div style="font-size:2.4rem">🌱</div>
          <h2 style="margin:6px 0 6px">Đã ghi nhận buổi chơi cùng ${escapeHtml(activeChild.nickname)}!</h2>
          <p class="small muted" style="margin:0 0 12px">
            ${savedResult?.offline
              ? 'Kết quả đã lưu tạm trên máy và sẽ tự đồng bộ khi có mạng lại.'
              : 'Mỗi buổi trò chuyện nhỏ đều giúp con quen với cách quan sát và suy luận.'}
          </p>
          ${exercise.householdActivity ? `<div class="card-soft small" style="text-align:left;background:#FFF7EB;border-color:#F2D5A5;margin-bottom:14px"><strong>Ý tưởng chơi thêm ngoài đời:</strong> ${escapeHtml(exercise.householdActivity)}</div>` : ''}
          <div class="grid-2">
            <button type="button" class="btn btn-secondary" id="btn-go-home">Nghỉ & Về trang chủ</button>
            <button type="button" class="btn btn-primary" id="btn-go-history">Xem lịch sử</button>
          </div>
        </div>

        ${
          nextSuggestions.length > 0
            ? `<div class="section-title"><h2>Nếu bé vẫn hứng thú, thử tiếp:</h2></div>
               <div class="stack">
                 ${nextSuggestions
                   .map(
                     (item) => `
                     <div class="card card-clickable suggest-card" style="margin-bottom:0;border-left:4px solid ${item.competencyColor}" data-next-ex="${escapeHtml(item.exerciseId)}" ${item.suggestedVariant ? `data-next-var="${escapeHtml(item.suggestedVariant.id)}"` : ''}>
                       <div class="suggest-body">
                         <div class="row-wrap" style="margin-bottom:4px">
                           <span class="badge">${escapeHtml(item.competencyTitle)}</span>
                           <span class="badge">${difficultyLabel(item.difficulty)}</span>
                         </div>
                         <h3>${escapeHtml(item.title)}</h3>
                         <p>${escapeHtml(item.reason)}</p>
                       </div>
                       <button class="btn btn-primary btn-sm" type="button">Chơi</button>
                     </div>`
                   )
                   .join('')}
               </div>`
            : ''
        }
      </div>
    `;

    bindCommon(container);
    container.querySelector('#btn-go-home').addEventListener('click', () => navigate('#/home'));
    container.querySelector('#btn-go-history').addEventListener('click', () => navigate('#/history'));
    container.querySelectorAll('[data-next-ex]').forEach((el) => {
      el.addEventListener('click', () => {
        const qs = new URLSearchParams({ ex: el.dataset.nextEx });
        if (el.dataset.nextVar) qs.set('variant', el.dataset.nextVar);
        navigate(`#/play?${qs.toString()}`);
      });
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
