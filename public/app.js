const KEY = 'gang360-pilot-v1';
const GUIDE = 'Trinity';
const Q = GANG360_QUESTIONS;
const total = Q.length;
const CHAPTERS = [...new Set(Q.map(q => q.chapterName))].map((name, i) => ({
  name,
  intro: Q.find(q => q.chapter === i).intro,
  indices: Q.map((q, n) => (q.chapter === i ? n : -1)).filter(n => n >= 0)
}));

const $ = s => document.querySelector(s);
const els = {
  overview: $('#overview'), introPanel: $('#introPanel'), flow: $('#flow'), welcome: $('#welcome'),
  welcomeTitle: $('#welcomeTitle'), welcomeText: $('#welcomeText'), welcomeActions: $('#welcomeActions'),
  stage: $('#stage'), stageHeading: $('#stageHeading'), bar: $('#bar'), progressCopy: $('#progressCopy'), form: $('#form'),
  infoToggle: $('#infoToggle'), infoPanel: $('#infoPanel'), chapterList: $('#chapterList'), answeredCount: $('#answeredCount')
};

function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
function fresh() { return { index: 0, answers: {}, visited: {}, details: {}, consent: false }; }
let state = Object.assign(fresh(), load() || {});
let view = 'overview';

function persist() { localStorage.setItem(KEY, JSON.stringify(state)); }
function esc(s = '') { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function has(i) { return String(state.answers[i] || '').trim() !== ''; }
function count() { return Q.filter((_, i) => has(i)).length; }
function hasDraft() { return count() > 0 || state.index > 0 || !!state.details.name; }

/* ---------- Landing & welcome ---------- */
$('#chapterNames').innerHTML = CHAPTERS.map(c => `<li>${esc(c.name)}</li>`).join('');

function showWelcome() {
  view = 'welcome';
  els.overview.hidden = true; els.flow.hidden = false; els.welcome.hidden = false; els.stage.hidden = true;
  const returning = hasDraft();
  els.welcomeTitle.textContent = returning ? 'Welcome back.' : `Hello, I’m ${GUIDE}.`;
  els.welcomeText.textContent = returning
    ? `You have answered ${count()} of ${total} questions so far. Your draft is saved on this device, so you can pick up right where you left off.`
    : `I’ll be your Gang360 guide. I’ll ask you ${total} questions across ${CHAPTERS.length} chapters about your journey, your world and what makes you, you. Your answers are saved on this device while you complete your profile.`;
  els.welcomeActions.innerHTML = returning
    ? `<button type="button" class="secondary" data-action="reset">Start fresh</button><button type="button" class="primary" data-action="begin">Continue where I left off →</button>`
    : `<button type="button" class="primary" data-action="begin">Let’s begin →</button>`;
  updateInfo();
  els.welcome.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function enterStage() {
  els.overview.hidden = true; els.introPanel.hidden = true; els.flow.hidden = false; els.welcome.hidden = true; els.stage.hidden = false;
}

/* ---------- Questions ---------- */
function renderQuestion() {
  view = 'question'; enterStage();
  const i = state.index, q = Q[i], ch = CHAPTERS[q.chapter];
  els.stageHeading.textContent = 'Getting to Know You';
  els.bar.style.width = `${(i / total) * 100}%`;
  els.progressCopy.textContent = `Question ${i + 1} of ${total} · Chapter ${q.chapter + 1} of ${CHAPTERS.length}`;

  const greeting = i === 0
    ? `<div class="question-message greeting"><p>Hello, I’m ${GUIDE}. There are no right or wrong answers—share a few sentences, a funny anecdote or a longer story. You can skip anything you don’t wish to answer.</p></div>`
    : '';
  const chapterIntro = `<div class="question-message greeting"><p><span class="chapter-tag">Chapter ${q.chapter + 1} · ${esc(ch.name)}</span>${esc(q.intro)}</p></div>`;
  const history = ch.indices.filter(n => n < i).map(n => `<div class="question-message"><p>${esc(Q[n].question)}</p></div>${has(n) ? `<div class="answer-message">${esc(state.answers[n].trim())}</div>` : `<div class="answer-message skipped">Skipped</div>`}`).join('');

  els.form.innerHTML = `<div class="chat-history">${greeting}${chapterIntro}${history}</div>
    <div class="question-message" id="currentQuestion"><p>${esc(q.question)}</p></div>
    <label class="reply-label" for="answer">Your reply</label>
    <textarea id="answer" placeholder="Take your time. Write as much or as little as you like…">${esc(state.answers[i] || '')}</textarea>
    <p class="hint">A few sentences are perfectly fine. You can always come back and add more.</p>
    <div class="actions">
      ${i ? '<button type="button" class="secondary" data-action="back">Back</button>' : ''}
      <button type="button" class="secondary" data-action="skip">Skip</button>
      <button type="submit" class="primary">${i === total - 1 ? 'Finish questions →' : 'Send reply →'}</button>
    </div>`;
  els.form.onsubmit = e => { e.preventDefault(); saveAnswer(); advance(); };
  updateInfo();
  const answer = els.form.querySelector('#answer');
  answer.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) els.form.requestSubmit(); });
  $('#currentQuestion').scrollIntoView({ behavior: 'smooth', block: 'center' });
  answer.focus({ preventScroll: true });
}

function saveAnswer() {
  const el = els.form.querySelector('#answer');
  if (el) state.answers[state.index] = el.value;
  state.visited[state.index] = true;
  persist();
}
function advance() {
  if (state.index < total - 1) { state.index++; persist(); renderQuestion(); }
  else renderDetails();
}
function skip() { state.answers[state.index] = ''; state.visited[state.index] = true; persist(); advance(); }
function back() { saveAnswer(); state.index = Math.max(0, state.index - 1); persist(); renderQuestion(); }
function jump(ch) { if (view === 'question') saveAnswer(); if (view === 'details') collectDetails(); state.index = CHAPTERS[ch].indices[0]; persist(); renderQuestion(); }

/* ---------- Final details ---------- */
function renderDetails() {
  view = 'details'; enterStage();
  const d = state.details;
  els.stageHeading.textContent = 'A Few Final Details';
  els.bar.style.width = '92%';
  els.progressCopy.textContent = `Almost there · ${count()} of ${total} questions answered`;
  els.form.innerHTML = `<div class="chat-history"><div class="question-message greeting"><p>Thank you for sharing your story so far. Finally, help other members find and connect with you.</p></div></div>
    <div class="field"><label for="name">Full name *</label><input id="name" value="${esc(d.name || '')}" autocomplete="name" maxlength="200"></div>
    <div class="field"><label for="email">Email address *</label><input id="email" type="email" value="${esc(d.email || '')}" autocomplete="email" maxlength="320"></div>
    <div class="field-grid">
      <div class="field"><label for="city">City</label><input id="city" value="${esc(d.city || '')}" autocomplete="address-level2"></div>
      <div class="field"><label for="pincode">PIN code</label><input id="pincode" value="${esc(d.pincode || '')}" autocomplete="postal-code" inputmode="numeric"></div>
    </div>
    <div class="field"><label for="locality">Locality <span class="optional">(optional)</span></label><input id="locality" value="${esc(d.locality || '')}" placeholder="Locality / area"></div>
    <div class="field"><label for="links">Social profiles &amp; links</label><textarea id="links" placeholder="LinkedIn, Instagram, website…">${esc(d.links || '')}</textarea></div>
    <div class="field"><label for="extra">Work, creative projects or anything else to share</label><textarea id="extra" placeholder="Links and a little about each…">${esc(d.extra || '')}</textarea></div>
    <p class="notice">Photograph upload will be added in the next iteration. For this pilot, you can include a link to a photograph in the links field if you wish.</p>
    <span class="reply-label">Consent</span>
    <label class="choice"><input type="checkbox" id="consent" ${state.consent ? 'checked' : ''}> I understand this is a Gang360 pilot profile submission. I agree to submit the answers and details above for the stated pilot purpose. I understand I can ask the Gang360 team about access or deletion.</label>
    <p class="error" id="detailsError" role="alert" hidden></p>
    <div class="actions"><button type="button" class="secondary" data-action="toQuestions">Back to questions</button><button type="submit" class="primary">Review profile →</button></div>`;
  els.form.onsubmit = e => { e.preventDefault(); collectDetails(); const err = validateDetails(); const box = $('#detailsError'); if (err) { box.textContent = err; box.hidden = false; return; } renderReview(); };
  updateInfo();
  els.stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function val(id) { return document.getElementById(id)?.value.trim() || ''; }
function collectDetails() {
  if (!$('#name')) return;
  state.details = { name: val('name'), email: val('email'), city: val('city'), pincode: val('pincode'), locality: val('locality'), links: val('links'), extra: val('extra') };
  state.consent = $('#consent').checked;
  persist();
}
function validateDetails() {
  if (!state.details.name || !state.details.email) return 'Please add your name and email address.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.details.email)) return 'Please enter a valid email address.';
  if (!state.consent) return 'Please confirm consent before continuing.';
  return '';
}

/* ---------- Review & submit ---------- */
function renderReview() {
  view = 'review'; enterStage();
  const d = state.details;
  els.stageHeading.textContent = 'Your Profile Preview';
  els.bar.style.width = '100%';
  els.progressCopy.textContent = `Ready to submit · ${count()} of ${total} questions answered`;
  const chapters = CHAPTERS.map((c, ch) => {
    const rows = c.indices.filter(has).map(n => `<div><strong>${esc(Q[n].question)}</strong><span>${esc(state.answers[n].trim())}</span></div>`).join('');
    return `<div class="summary-chapter"><div class="summary-head"><h3>${ch + 1}. ${esc(c.name)}</h3><button type="button" class="outline" data-action="jump" data-chapter="${ch}">Edit</button></div><div class="summary">${rows || '<span class="empty">No answers in this chapter yet.</span>'}</div></div>`;
  }).join('');
  const detailRows = [['Name', d.name], ['Email', d.email], ['City', d.city], ['PIN code', d.pincode], ['Locality', d.locality], ['Links', d.links], ['Anything else', d.extra]]
    .map(([k, v]) => `<div><strong>${k}</strong><span>${esc(v) || '—'}</span></div>`).join('');
  els.form.innerHTML = `<div class="complete"><h2>This is your story, ${esc(d.name)}.</h2><p>Please check your answers before submitting. You can edit any chapter.</p>
    ${chapters}
    <div class="summary-chapter"><div class="summary-head"><h3>Your details</h3><button type="button" class="outline" data-action="toDetails">Edit</button></div><div class="summary">${detailRows}</div></div></div>
    <p class="notice" style="margin-top:22px">Your profile is submitted to the Gang360 pilot database. The original answers are stored as provided; no AI-generated biography is created in this version.</p>
    <div class="actions"><button type="button" class="secondary" data-action="toDetails">Edit details</button><button type="submit" class="primary" id="submit">Submit profile ✓</button></div>
    <p class="status" id="submitStatus" role="status"></p>`;
  els.form.onsubmit = e => { e.preventDefault(); submitProfile(); };
  updateInfo();
  els.stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

async function submitProfile() {
  const b = $('#submit'), s = $('#submitStatus'), d = state.details;
  b.disabled = true; s.textContent = 'Submitting securely…';
  const payload = {
    name: d.name, email: d.email, city: d.city, locality: d.locality, pincode: d.pincode, links: d.links, extra: d.extra,
    answers: Q.map((q, i) => ({ chapter: q.chapterName, question: q.question, answer: state.answers[i] || '' })),
    answered_count: count(), consent: true, website: ''
  };
  try {
    const r = await fetch('/.netlify/functions/submit-profile', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.error || 'Submission failed');
    localStorage.removeItem(KEY);
    const name = d.name;
    state = fresh();
    renderDone(name, data.id);
  } catch (e) {
    b.disabled = false;
    s.textContent = `${e.message.replace(/\.$/, '')}. Your answers remain saved on this device. Please try again later.`;
  }
}

function renderDone(name, id) {
  view = 'done'; enterStage();
  els.stageHeading.textContent = 'Thank You';
  els.bar.style.width = '100%';
  els.progressCopy.textContent = 'Profile submitted';
  els.form.innerHTML = `<div class="done"><div class="mark">✓</div><div class="complete"><h2>Thank you for sharing your story${name ? `, ${esc(name)}` : ''}!</h2><p>Your Gang360 pilot profile has been submitted successfully. The Gang360 team can now review the pilot responses.</p></div>
    <div class="reference"><strong>Submission reference</strong>${esc(id || 'Received')}</div></div>`;
  els.form.onsubmit = e => e.preventDefault();
  els.infoToggle.hidden = true; els.infoPanel.hidden = true;
  els.stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------- Side panel ---------- */
function updateInfo() {
  els.answeredCount.textContent = `${count()} of ${total} questions answered`;
  const current = view === 'question' ? Q[state.index].chapter : -1;
  els.chapterList.innerHTML = CHAPTERS.map((c, ch) => {
    const done = c.indices.filter(has).length;
    return `<li><button type="button" class="${ch === current ? 'active' : ''}" data-action="jump" data-chapter="${ch}"${ch === current ? ' aria-current="step"' : ''}><span>${ch + 1}. ${esc(c.name)}</span><span class="count">${done}/${c.indices.length}</span></button></li>`;
  }).join('');
}
function toggleInfo(force) {
  const opening = force ?? els.infoPanel.hidden;
  els.infoPanel.hidden = !opening;
  els.infoToggle.setAttribute('aria-expanded', String(opening));
  els.infoToggle.textContent = opening ? 'Close chapters & information' : 'Chapters & information';
  if (opening && window.matchMedia('(max-width:900px)').matches) els.infoPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetDraft() {
  if (!confirm('Start a fresh profile? This clears the saved draft on this device.')) return;
  localStorage.removeItem(KEY);
  state = fresh();
  if (view === 'overview') return;
  toggleInfo(false);
  els.introPanel.hidden = true;
  showWelcome();
}

/* ---------- Events ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-action]');
  if (!t) return;
  const actions = {
    understood: showWelcome,
    begin: renderQuestion,
    back, skip,
    jump: () => { jump(Number(t.dataset.chapter)); if (window.matchMedia('(max-width:900px)').matches) toggleInfo(false); },
    toQuestions: () => { collectDetails(); state.index = total - 1; persist(); renderQuestion(); },
    toDetails: renderDetails,
    reset: resetDraft
  };
  actions[t.dataset.action]?.();
});
els.infoToggle.addEventListener('click', () => toggleInfo());

updateInfo();
