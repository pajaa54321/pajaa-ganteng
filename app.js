const STORE_KEY = 'ruanglolos-data-v1';
const starterData = {
  tasks: [
    { id: 'task-twk', title: 'Rangkuman nilai-nilai Pancasila', description: 'TWK · Materi kebangsaan', due: '2026-10-14', done: true },
    { id: 'task-tiu', title: 'Latihan perbandingan kuantitatif', description: 'TIU · 15 soal', due: '2026-10-15', done: false },
    { id: 'task-tkp', title: 'Refleksi studi kasus pelayanan publik', description: 'TKP · Catat poin penting', due: '2026-10-17', done: false }
  ],
  practices: [
    { id: 'practice-tiu', category: 'TIU', title: 'Pola bilangan & deret', description: 'Temukan pola, lalu lanjutkan deret berikut.', week: 'Minggu 12 Okt', question: 'Perhatikan deret berikut: 3, 7, 11, 15, ... Angka selanjutnya adalah ...', options: ['17', '18', '19', '21'], correct: 2, explanation: 'Setiap bilangan bertambah 4. Jadi, setelah 15 adalah 15 + 4 = 19.' },
    { id: 'practice-twk', category: 'TWK', title: 'Pancasila dalam kehidupan', description: 'Kenali penerapan nilai Pancasila sehari-hari.', week: 'Minggu 12 Okt', question: 'Mengutamakan musyawarah untuk mencapai mufakat mencerminkan pengamalan Pancasila, terutama sila ke ...', options: ['Satu', 'Dua', 'Tiga', 'Empat'], correct: 3, explanation: 'Sila keempat menekankan kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan.' },
    { id: 'practice-tkp', category: 'TKP', title: 'Orientasi pelayanan publik', description: 'Pilih respons yang paling menunjukkan sikap profesional.', week: 'Minggu 12 Okt', question: 'Seorang warga kesulitan memahami alur layanan yang baru. Apa yang paling tepat kamu lakukan?', options: ['Memintanya membaca ulang pengumuman yang tersedia.', 'Menjelaskan tahap layanan dengan bahasa sederhana dan memastikan ia memahami langkah berikutnya.', 'Menyarankan agar ia meminta bantuan orang lain.', 'Melanjutkan pekerjaan karena petunjuk sudah dipasang.'], correct: 1, explanation: 'Respons yang paling kuat mengutamakan pelayanan: komunikatif, sabar, dan memastikan kebutuhan warga terbantu.' }
  ],
  attempts: {}
};

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved && Array.isArray(saved.tasks) && Array.isArray(saved.practices)) {
      return { tasks: saved.tasks, practices: saved.practices, attempts: saved.attempts || {} };
    }
  } catch (error) {
    console.warn('Data belajar belum dapat dibaca; memakai materi contoh.', error);
  }
  return structuredClone(starterData);
}

let data = loadData();
let activePage = 'beranda';
let activeCategory = 'Semua';
let currentPractice = null;
let selectedAnswer = null;
let toastTimer;
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

function saveData() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); }
  catch (error) { showToast('Penyimpanan perangkat penuh.'); }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function dueLabel(value) {
  if (!value) return 'Tanpa batas waktu';
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return 'Tanpa batas waktu';
  return `Sampai ${new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(date)}`;
}

function matchesSearch(value) {
  const query = $('#searchInput').value.trim().toLocaleLowerCase('id');
  return !query || value.toLocaleLowerCase('id').includes(query);
}

function renderTasks() {
  const openCount = data.tasks.filter(task => !task.done).length;
  const doneCount = data.tasks.length - openCount;
  const percent = data.tasks.length ? Math.round(doneCount / data.tasks.length * 100) : 0;
  $('#taskNavCount').textContent = openCount;
  $('#taskProgressText').textContent = `${doneCount} dari ${data.tasks.length}`;
  $('#taskProgressBar').style.width = `${percent}%`;
  $('#taskOverviewText').textContent = `Kamu sudah menyelesaikan ${doneCount} dari ${data.tasks.length} tugas minggu ini.`;
  $('#taskOverviewTitle').textContent = openCount ? 'Satu per satu, pasti selesai.' : 'Semua tugas minggu ini beres!';
  $('#taskOverviewBar').style.width = `${percent}%`;
  const cards = data.tasks.filter(task => matchesSearch(`${task.title} ${task.description}`)).map(task => {
    const dateText = task.done ? 'Selesai ✓' : dueLabel(task.due);
    return `<div class="task-item ${task.done ? 'done' : ''}"><button class="task-check ${task.done ? 'done' : ''}" data-task-check="${escapeHtml(task.id)}" aria-label="${task.done ? 'Batalkan penyelesaian' : 'Tandai selesai'}: ${escapeHtml(task.title)}">${task.done ? '✓' : ''}</button><div class="task-copy"><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(task.description || 'Tugas belajar')}</small></div><span class="task-dot"></span></div>`;
  }).join('');
  $('#taskList').innerHTML = cards || '<div class="empty-state">Belum ada tugas yang cocok.</div>';
  const pageCards = data.tasks.filter(task => matchesSearch(`${task.title} ${task.description}`)).map(task => `<article class="task-page-card ${task.done ? 'done' : ''}"><button class="task-check ${task.done ? 'done' : ''}" data-task-check="${escapeHtml(task.id)}" aria-label="${task.done ? 'Batalkan penyelesaian' : 'Tandai selesai'}: ${escapeHtml(task.title)}">${task.done ? '✓' : ''}</button><div class="task-copy"><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(task.description || 'Tugas belajar')}</small></div><span class="task-date">${task.done ? 'Selesai ✓' : escapeHtml(dueLabel(task.due))}</span></article>`).join('');
  $('#taskPageList').innerHTML = pageCards || '<div class="empty-state panel">Belum ada tugas yang cocok. Tambahkan tugas pertamamu.</div>';
}

function practiceMarkup(practice, compact = true) {
  const category = escapeHtml(practice.category);
  const completed = Boolean(data.attempts[practice.id]);
  if (compact) {
    return `<article class="practice-item"><div class="practice-icon ${category}">${category.slice(0, 1)}</div><div class="practice-meta"><strong>${escapeHtml(practice.title)}</strong><small><b>${category}</b><span>·</span>${escapeHtml(practice.week || 'Latihan mingguan')}${completed ? '<span>·</span>✓ Selesai' : ''}</small></div><button class="start-button" data-start-practice="${escapeHtml(practice.id)}">${completed ? 'Ulangi' : 'Mulai latihan'} <span>→</span></button></article>`;
  }
  return `<article class="practice-card ${category}"><div class="practice-card-head"><span class="practice-card-tag">${category}</span><small>${escapeHtml(practice.week || 'Latihan mingguan')}</small></div><h3>${escapeHtml(practice.title)}</h3><p>${escapeHtml(practice.description || 'Satu soal latihan untuk mengasah kemampuanmu.')}</p><div class="practice-card-bottom"><span>${completed ? '✓ Sudah dikerjakan' : '1 soal · Pembahasan tersedia'}</span><button class="start-button" data-start-practice="${escapeHtml(practice.id)}">${completed ? 'Ulangi latihan' : 'Mulai latihan'} →</button></div></article>`;
}

function renderPractices() {
  const filtered = data.practices.filter(practice => (activeCategory === 'Semua' || practice.category === activeCategory) && matchesSearch(`${practice.title} ${practice.description} ${practice.category} ${practice.question}`));
  const compactList = $('#practiceList');
  compactList.innerHTML = filtered.map(item => practiceMarkup(item)).join('') || '<div class="empty-state">Belum ada latihan untuk pilihan ini.</div>';
  const grid = $('#allPracticeGrid');
  grid.innerHTML = filtered.map(item => practiceMarkup(item, false)).join('') || '<div class="empty-state panel">Belum ada latihan yang cocok. Tambahkan latihan mingguan untuk memulai.</div>';
  const total = data.practices.length;
  $('#allQuestionCount').textContent = total;
  const categoryIndexes = { TIU: 1, TWK: 2, TKP: 3 };
  $$('.filter-chip').forEach(button => {
    const category = button.dataset.category;
    const amount = category === 'Semua' ? total : data.practices.filter(item => item.category === category).length;
    const count = button.querySelector('span');
    if (count) count.textContent = amount;
  });
  $$('.practice-tab').forEach(button => {
    const amount = data.practices.filter(item => item.category === button.dataset.category).length;
    const count = button.querySelector('span');
    if (count) count.textContent = String(amount).padStart(2, '0');
  });
  void categoryIndexes;
  $$('.filter-chip').forEach(button => button.classList.toggle('selected', button.dataset.category === activeCategory));
  $$('.practice-tab').forEach(button => button.classList.toggle('active', button.dataset.category === activeCategory));
}

function renderProgress() {
  const completed = 8 + Object.keys(data.attempts).length;
  $('#completedStat').textContent = completed;
  $('#progressCompleted').textContent = completed;
  const percent = Math.min(100, Math.round(completed / 12 * 100));
  $('.progress-ring').style.background = `conic-gradient(#fff 0 ${percent}%,rgba(255,255,255,.22) ${percent}% 100%)`;
  $('.ring-inner strong').innerHTML = `${percent}<span>%</span>`;
  $('.ring-caption').innerHTML = `<span>✦</span> ${Math.min(completed, 12)} dari 12 target selesai`;
}

function renderAll() {
  renderTasks();
  renderPractices();
  renderProgress();
}

function showPage(name) {
  activePage = name;
  const ids = { beranda: 'dashboardPage', tugas: 'tasksPage', latihan: 'practicePage', progres: 'progressPage' };
  const names = { beranda: 'Beranda', tugas: 'Tugas saya', latihan: 'Latihan soal', progres: 'Progres belajar' };
  $$('.page-view').forEach(page => page.classList.toggle('active-view', page.id === ids[name]));
  $$('.nav-link[data-page]').forEach(link => link.classList.toggle('active', link.dataset.page === name));
  $('#currentPageName').textContent = names[name];
  $('#sidebar').classList.remove('mobile-open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setCategory(category) {
  activeCategory = category;
  renderPractices();
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function openEditor(kind = 'practice') {
  const form = $('#contentForm');
  form.reset();
  $('#contentType').value = kind;
  syncEditorFields();
  $('#modalBackdrop').classList.add('open');
  $('#modalBackdrop').setAttribute('aria-hidden', 'false');
  setTimeout(() => $('input[name="title"]', form).focus(), 30);
}

function closeEditor() {
  $('#modalBackdrop').classList.remove('open');
  $('#modalBackdrop').setAttribute('aria-hidden', 'true');
}

function syncEditorFields() {
  const isPractice = $('#contentType').value === 'practice';
  $('#questionFields').hidden = !isPractice;
  $('#categoryField').hidden = !isPractice;
  $('#dueDateField').hidden = isPractice;
  $('input[name="question"]').required = isPractice;
  $$('[name^="option"]', $('#contentForm')).forEach(input => input.required = isPractice);
  $('#dialogTitle').textContent = isPractice ? 'Tambah latihan mingguan' : 'Buat tugas belajar';
  $('#dialogKicker').textContent = isPractice ? 'BANK LATIHAN' : 'TUGAS BELAJAR';
}

function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function saveContent(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const values = new FormData(form);
  const isPractice = values.get('type') === 'practice';
  const title = String(values.get('title') || '').trim();
  const description = String(values.get('description') || '').trim();
  if (isPractice) {
    const options = [0, 1, 2, 3].map(index => String(values.get(`option${index}`) || '').trim());
    if (options.some(option => !option)) {
      showToast('Lengkapi empat pilihan jawaban terlebih dahulu.');
      return;
    }
    data.practices.unshift({
      id: makeId('practice'), category: String(values.get('category')), title,
      description, week: 'Latihan mingguan', question: String(values.get('question') || '').trim(),
      options, correct: Number(values.get('correct') || 0), explanation: String(values.get('explanation') || '').trim()
    });
    setCategory('Semua');
    showPage('latihan');
    showToast('Latihan mingguan berhasil ditambahkan.');
  } else {
    data.tasks.unshift({ id: makeId('task'), title, description: description || 'Tugas belajar', due: String(values.get('due') || ''), done: false });
    showPage('tugas');
    showToast('Tugas baru berhasil dibuat.');
  }
  saveData();
  renderAll();
  closeEditor();
}

function openQuiz(id) {
  const practice = data.practices.find(item => item.id === id);
  if (!practice) return;
  currentPractice = practice;
  selectedAnswer = null;
  $('#quizKicker').textContent = `LATIHAN MINGGU INI · ${practice.category}`;
  $('#quizTitle').textContent = practice.title;
  $('#quizQuestion').textContent = practice.question;
  $('#quizOptions').innerHTML = practice.options.map((option, index) => `<label class="quiz-option"><input type="radio" name="quizAnswer" value="${index}" /><span>${String.fromCharCode(65 + index)}.</span> ${escapeHtml(option)}</label>`).join('');
  $('#quizResult').hidden = true;
  $('#quizResult').classList.remove('incorrect');
  $('#submitAnswer').hidden = false;
  $('#submitAnswer').disabled = true;
  $('#finishQuiz').hidden = true;
  $('#quizBackdrop').classList.add('open');
  $('#quizBackdrop').setAttribute('aria-hidden', 'false');
}

function closeQuiz() {
  $('#quizBackdrop').classList.remove('open');
  $('#quizBackdrop').setAttribute('aria-hidden', 'true');
}

function submitQuiz() {
  if (!currentPractice || selectedAnswer === null) return;
  const correct = selectedAnswer === Number(currentPractice.correct);
  data.attempts[currentPractice.id] = { answer: selectedAnswer, correct, date: new Date().toISOString() };
  saveData();
  renderAll();
  $$('.quiz-option').forEach((option, index) => {
    const radio = $('input', option);
    radio.disabled = true;
    if (index === Number(currentPractice.correct)) option.classList.add('correct');
    else if (index === selectedAnswer) option.classList.add('wrong');
  });
  const result = $('#quizResult');
  result.classList.toggle('incorrect', !correct);
  result.innerHTML = `<strong>${correct ? 'Jawabanmu tepat. Bagus!' : `Belum tepat. Jawaban yang benar: ${String.fromCharCode(65 + Number(currentPractice.correct))}.`}</strong>${escapeHtml(currentPractice.explanation || 'Terus berlatih dan pahami konsep di balik soal.')}`;
  result.hidden = false;
  $('#submitAnswer').hidden = true;
  $('#finishQuiz').hidden = false;
}

document.addEventListener('click', event => {
  const pageButton = event.target.closest('[data-page]');
  if (pageButton) showPage(pageButton.dataset.page);
  const gotoButton = event.target.closest('[data-goto]');
  if (gotoButton) showPage(gotoButton.dataset.goto);
  const categoryButton = event.target.closest('[data-category]');
  if (categoryButton && (categoryButton.classList.contains('filter-chip') || categoryButton.classList.contains('practice-tab'))) {
    setCategory(categoryButton.dataset.category);
    if (categoryButton.classList.contains('practice-tab')) showPage('latihan');
  }
  const sideFilter = event.target.closest('[data-filter]');
  if (sideFilter) { setCategory(sideFilter.dataset.filter); showPage('latihan'); }
  const startButton = event.target.closest('[data-start-practice]');
  if (startButton) openQuiz(startButton.dataset.startPractice);
  const checkButton = event.target.closest('[data-task-check]');
  if (checkButton) {
    const task = data.tasks.find(item => item.id === checkButton.dataset.taskCheck);
    if (task) { task.done = !task.done; saveData(); renderAll(); }
  }
  if (event.target.closest('#addContentButton, #addQuestionInline, #addPracticePageButton')) openEditor('practice');
  if (event.target.closest('#addTaskInline, #addTaskPageButton')) openEditor('task');
  if (event.target.closest('#closeDialog, #cancelDialog') || event.target === $('#modalBackdrop')) closeEditor();
  if (event.target.closest('#closeQuiz, #finishQuiz') || event.target === $('#quizBackdrop')) closeQuiz();
  if (event.target.closest('#submitAnswer')) submitQuiz();
  if (event.target.closest('#helpButton')) showToast('Coba belajar 25 menit, lalu istirahat 5 menit.');
});

$('#contentForm').addEventListener('submit', saveContent);
$('#contentType').addEventListener('change', syncEditorFields);
$('#searchInput').addEventListener('input', renderAll);
$('#menuToggle').addEventListener('click', () => $('#sidebar').classList.toggle('mobile-open'));
$('#quizOptions').addEventListener('change', event => {
  if (event.target.name !== 'quizAnswer') return;
  selectedAnswer = Number(event.target.value);
  $$('.quiz-option', $('#quizOptions')).forEach(option => option.classList.toggle('selected', $('input', option).checked));
  $('#submitAnswer').disabled = false;
});
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); $('#searchInput').focus(); }
  if (event.key === 'Escape') { closeEditor(); closeQuiz(); $('#sidebar').classList.remove('mobile-open'); }
});

renderAll();
