const KEY = 'gang360-demo-v3';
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
function fresh() { return { index: 0, answers: {}, fields: {}, entries: {}, visited: {}, details: {} }; }
let state = Object.assign(fresh(), load() || {});
let view = 'overview';

function persist() { localStorage.setItem(KEY, JSON.stringify(state)); }
function esc(s = '') { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function fieldVal(i, key) { return String((state.fields[i] || {})[key] || ''); }
function entryText(i, entry) {
  const fields = Q[i].repeat.fields;
  return fields.map(f => { const v = String(entry[f.key] || '').trim(); return v && fields.length > 1 ? `${f.label}: ${v}` : v; }).filter(Boolean).join('\n');
}
function answerText(i) {
  const lines = [String(state.answers[i] || '').trim()];
  Q[i].fields.forEach(f => { const v = fieldVal(i, f.key).trim(); if (v) lines.push(`${f.label}: ${v}`); });
  if (Q[i].repeat) lines.push((state.entries[i] || []).map(e => entryText(i, e)).filter(Boolean).join(Q[i].repeat.fields.length > 1 ? '\n\n' : '\n'));
  return lines.filter(Boolean).join('\n');
}
function has(i) { return answerText(i) !== ''; }
function firstName() { return fieldVal(0, 'first').trim(); }
function fullName() { return [firstName(), fieldVal(0, 'last').trim()].filter(Boolean).join(' '); }
function count() { return Q.filter((_, i) => has(i)).length; }
function hasDraft() { return count() > 0 || state.index > 0 || Object.values(state.details).some(Boolean); }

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
let entryId = 0;
function fieldHtml(f, id, value, attr) {
  return `<div class="field sub-field"><label for="${id}">${esc(f.label)}</label>${f.type === 'textarea'
    ? `<textarea id="${id}" ${attr}="${f.key}" placeholder="${esc(f.placeholder || '')}">${esc(value)}</textarea>`
    : `<input id="${id}" ${attr}="${f.key}" value="${esc(value)}">`}</div>`;
}
function entryHtml(q, entry = {}) {
  const n = ++entryId;
  return `<div class="entry">${q.repeat.fields.map(f => fieldHtml(f, `r${n}_${f.key}`, entry[f.key] || '', 'data-entry')).join('')}
    <button type="button" class="link remove-entry" data-action="removeEntry">Remove</button></div>`;
}
function addEntry() {
  const list = $('#entries');
  list.insertAdjacentHTML('beforeend', entryHtml(Q[state.index]));
  list.lastElementChild.querySelector('input, textarea').focus();
}
function removeEntry(button) { button.closest('.entry').remove(); saveAnswer(); }

function renderQuestion() {
  view = 'question'; enterStage();
  const i = state.index, q = Q[i], ch = CHAPTERS[q.chapter];
  els.stageHeading.textContent = 'Getting to Know You';
  els.bar.style.width = `${(i / total) * 100}%`;
  els.progressCopy.textContent = `Question ${i + 1} of ${total} · Chapter ${q.chapter + 1} of ${CHAPTERS.length}`;

  const greeting = i === 0
    ? `<div class="question-message greeting"><p>Hello, I’m ${GUIDE}. There are no right or wrong answers—share a few sentences, a funny anecdote or a longer story. You can skip anything you don’t wish to answer.</p></div>`
    : '';
  const chapterCard = `<div class="chapter-card"><span class="chapter-eyebrow">Chapter ${q.chapter + 1}</span><h3>${esc(ch.name)}</h3>${q.intro ? `<p>${esc(q.intro)}</p>` : ''}</div>`;
  const history = ch.indices.filter(n => n < i).map(n => `<div class="question-message"><p>${esc(Q[n].question)}</p></div>${has(n) ? `<div class="answer-message">${esc(answerText(n))}</div>` : `<div class="answer-message skipped">Skipped</div>`}`).join('');

  const placeholder = 'Take your time. Write as much or as little as you like…';
  const reply = !q.main ? '' : q.short
    ? `<div class="field"><input id="answer" value="${esc(state.answers[i] || '')}"></div>`
    : `<div class="field"><textarea id="answer" placeholder="${placeholder}">${esc(state.answers[i] || '')}</textarea></div>`;
  const extras = q.fields.map(f => fieldHtml(f, `f_${f.key}`, fieldVal(i, f.key), 'data-field')).join('');
  const saved = (state.entries[i] || []).length ? state.entries[i] : [{}];
  const groups = q.repeat
    ? `<div id="entries">${saved.map(e => entryHtml(q, e)).join('')}</div><button type="button" class="outline add-entry" data-action="addEntry">+ ${esc(q.repeat.add)}</button>`
    : '';
  const longText = (q.main && !q.short) || [...q.fields, ...(q.repeat ? q.repeat.fields : [])].some(f => f.type === 'textarea');

  els.form.innerHTML = `<div class="chat-history">${greeting}${chapterCard}${history}</div>
    <div class="question-message" id="currentQuestion"><p>${esc(q.question)}</p></div>
    <span class="reply-label">Your reply</span>
    ${reply}${extras}${groups}
    ${longText ? '<p class="hint">A few sentences are perfectly fine. You can always come back and add more.</p>' : ''}
    <div class="actions">
      ${i ? '<button type="button" class="secondary" data-action="back">Back</button>' : ''}
      <button type="button" class="secondary" data-action="skip">Skip</button>
      <button type="submit" class="primary">${i === total - 1 ? 'Finish questions →' : 'Send reply →'}</button>
    </div>`;
  els.form.onsubmit = e => { e.preventDefault(); saveAnswer(); advance(); };
  updateInfo();
  $('#currentQuestion').scrollIntoView({ behavior: 'smooth', block: 'center' });
  els.form.querySelector('textarea, input')?.focus({ preventScroll: true });
}

function saveAnswer() {
  const el = els.form.querySelector('#answer');
  if (el) state.answers[state.index] = el.value;
  const values = {};
  els.form.querySelectorAll('[data-field]').forEach(f => { values[f.dataset.field] = f.value; });
  state.fields[state.index] = values;
  state.entries[state.index] = [...els.form.querySelectorAll('.entry')].map(entry =>
    Object.fromEntries([...entry.querySelectorAll('[data-entry]')].map(f => [f.dataset.entry, f.value])));
  state.visited[state.index] = true;
  persist();
}
function advance() {
  if (state.index < total - 1) { state.index++; persist(); renderQuestion(); }
  else renderDetails();
}
function skip() { state.answers[state.index] = ''; state.fields[state.index] = {}; state.entries[state.index] = []; state.visited[state.index] = true; persist(); advance(); }
function back() { saveAnswer(); state.index = Math.max(0, state.index - 1); persist(); renderQuestion(); }
function jump(ch) { if (view === 'question') saveAnswer(); if (view === 'details') collectDetails(); state.index = CHAPTERS[ch].indices[0]; persist(); renderQuestion(); }

/* ---------- A few quick details ---------- */
function renderDetails() {
  view = 'details'; enterStage();
  const d = state.details;
  els.stageHeading.textContent = 'A Few Quick Details';
  els.bar.style.width = '92%';
  els.progressCopy.textContent = `Almost there · ${count()} of ${total} questions answered`;
  const field = f => `<div class="field"><label for="d_${f.key}">${esc(f.label)}</label>${f.type === 'textarea'
    ? `<textarea id="d_${f.key}" data-detail="${f.key}">${esc(d[f.key] || '')}</textarea>`
    : `<input id="d_${f.key}" data-detail="${f.key}" value="${esc(d[f.key] || '')}">`}</div>`;
  const groups = GANG360_DETAILS.map(g => `<div class="question-message detail-question"><p>${esc(g.title)}</p></div>${g.fields.map(field).join('')}`).join('');
  els.form.innerHTML = `<div class="chat-history"><div class="question-message greeting"><p>Thank you for sharing your story so far. Finally, help other members find and connect with you.</p></div></div>
    ${groups}
    <div class="question-message detail-question"><p>Lastly, upload a photograph you’d like the community to associate with you.</p></div>
    <div class="field"><input type="file" id="photo" accept="image/*" aria-label="Upload a photograph"></div>
    <div id="photoPreview"></div>
    <p class="error" id="detailsError" role="alert" hidden></p>
    <div class="actions"><button type="button" class="secondary" data-action="toQuestions">Back to questions</button><button type="submit" class="primary">Review profile →</button></div>`;
  showPhoto();
  $('#photo').addEventListener('change', e => loadPhoto(e.target.files[0]));
  els.form.onsubmit = e => { e.preventDefault(); collectDetails(); renderReview(); };
  updateInfo();
  els.stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function collectDetails() {
  els.form.querySelectorAll('[data-detail]').forEach(f => { state.details[f.dataset.detail] = f.value.trim(); });
  persist();
}
/* The photo is shrunk and kept in this browser only. */
function loadPhoto(file) {
  if (!file) return;
  const box = $('#detailsError'); box.hidden = true;
  const url = URL.createObjectURL(file), img = new Image();
  img.onload = () => {
    const scale = Math.min(1, 480 / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    collectDetails();
    state.details.photo = canvas.toDataURL('image/jpeg', 0.8);
    persist(); showPhoto();
  };
  img.onerror = () => { URL.revokeObjectURL(url); box.textContent = 'That file could not be read as an image. Please try a JPG or PNG.'; box.hidden = false; };
  img.src = url;
}
function showPhoto() {
  const box = $('#photoPreview'), src = state.details.photo;
  if (!box) return;
  box.innerHTML = src ? `<img class="photo-preview" src="${esc(src)}" alt="Your photograph"><button type="button" class="link" data-action="removePhoto">Remove photograph</button>` : '';
}
function removePhoto() { collectDetails(); delete state.details.photo; persist(); $('#photo').value = ''; showPhoto(); }

/* ---------- Review & submit ---------- */
function renderReview() {
  view = 'review'; enterStage();
  const d = state.details;
  els.stageHeading.textContent = 'Your Profile Preview';
  els.bar.style.width = '100%';
  els.progressCopy.textContent = `Ready to submit · ${count()} of ${total} questions answered`;
  const chapters = CHAPTERS.map((c, ch) => {
    const rows = c.indices.filter(has).map(n => `<div><strong>${esc(Q[n].question)}</strong><span>${esc(answerText(n))}</span></div>`).join('');
    return `<div class="summary-chapter"><div class="summary-head"><h3>${ch + 1}. ${esc(c.name)}</h3><button type="button" class="outline" data-action="jump" data-chapter="${ch}">Edit</button></div><div class="summary">${rows || '<span class="empty">No answers in this chapter yet.</span>'}</div></div>`;
  }).join('');
  const detailRows = GANG360_DETAILS.flatMap(g => g.fields)
    .map(f => `<div><strong>${esc(f.label)}</strong><span>${esc(d[f.key] || '') || '—'}</span></div>`).join('')
    + `<div><strong>Photograph</strong><span>${d.photo ? `<img class="photo-preview" src="${esc(d.photo)}" alt="Your photograph">` : '—'}</span></div>`;
  els.form.innerHTML = `<div class="complete"><h2>This is your story${fullName() ? `, ${esc(fullName())}` : ''}.</h2><p>Please check your answers before submitting. You can edit any chapter.</p>
    ${chapters}
    <div class="summary-chapter"><div class="summary-head"><h3>A few quick details</h3><button type="button" class="outline" data-action="toDetails">Edit</button></div><div class="summary">${detailRows}</div></div></div>
    <p class="notice" style="margin-top:22px">This is a demo. Submitting does not send or save your answers anywhere.</p>
    <div class="actions"><button type="button" class="secondary" data-action="toDetails">Edit details</button><button type="submit" class="primary" id="submit">Submit profile ✓</button></div>`;
  els.form.onsubmit = e => { e.preventDefault(); submitProfile(); };
  updateInfo();
  els.stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* Demo: nothing is sent or stored. Submitting clears the draft and shows the thank-you screen. */
function submitProfile() {
  const name = firstName();
  localStorage.removeItem(KEY);
  state = fresh();
  renderDone(name);
}

function renderDone(name) {
  view = 'done'; enterStage();
  els.stageHeading.textContent = 'Thank You';
  els.bar.style.width = '100%';
  els.progressCopy.textContent = 'Profile submitted';
  els.form.innerHTML = `<div class="done"><div class="mark">✓</div><div class="complete"><h2>Thank you for sharing your story${name ? `, ${esc(name)}` : ''}!</h2><p>This was a demo, so nothing was sent or saved.</p></div></div>`;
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
    removePhoto,
    addEntry,
    removeEntry: () => removeEntry(t),
    reset: resetDraft
  };
  actions[t.dataset.action]?.();
});
els.infoToggle.addEventListener('click', () => toggleInfo());
els.form.addEventListener('keydown', e => { if (view === 'question' && e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); els.form.requestSubmit(); } });

updateInfo();
