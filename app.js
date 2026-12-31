const STORE_KEY = 'ruanglolos-data-v1';
const PANRB_SOURCE = 'https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf';
const UUD_SOURCE = 'https://jdih.dpr.go.id/index/uu1945';

function localIso(date) {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return copy.getFullYear() + '-' + String(copy.getMonth() + 1).padStart(2, '0') + '-' + String(copy.getDate()).padStart(2, '0');
}
function isoAfter(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return localIso(date);
}
function q(text, options, correct, explanation, scores) {
  const item = { question: text, options: options, correct: correct, explanation: explanation };
  if (scores) item.scores = scores;
  return item;
}
function createStarterData() {
  const tiu = [
    q('Perhatikan deret: 1, 4, 9, 16, 25, ... Angka berikutnya adalah ...', ['30', '32', '36', '49'], 2, 'Deret ini adalah kuadrat bilangan berurutan: 1², 2², 3², 4², 5². Berikutnya 6² = 36.'),
    q('Perhatikan deret: 2, 6, 12, 20, 30, ... Angka berikutnya adalah ...', ['36', '40', '42', '44'], 2, 'Selisihnya berturut-turut +4, +6, +8, +10. Selisih berikutnya +12, sehingga 30 + 12 = 42.'),
    q('Perhatikan deret: 81, 27, 9, 3, ... Angka berikutnya adalah ...', ['0', '1', '2', '6'], 1, 'Setiap suku dibagi 3. Jadi 3 ÷ 3 = 1.'),
    q('Perhatikan deret: 5, 10, 8, 16, 14, ... Angka berikutnya adalah ...', ['18', '24', '26', '28'], 3, 'Pola bergantian: dikali 2 lalu dikurangi 2. Setelah 14, langkahnya dikali 2 sehingga menjadi 28.'),
    q('Berapakah 25% dari 360?', ['72', '80', '90', '96'], 2, '25% sama dengan seperempat. 360 ÷ 4 = 90.'),
    q('Empat petugas menyelesaikan 48 berkas dalam 6 jam dengan kecepatan sama. Berapa berkas yang diselesaikan dua petugas dalam 3 jam?', ['6', '12', '18', '24'], 1, 'Kecepatan satu petugas adalah 48 ÷ (4 × 6) = 2 berkas per jam. Dua petugas selama 3 jam menyelesaikan 2 × 2 × 3 = 12 berkas.'),
    q('Perbandingan jumlah buku Rani dan Sinta adalah 2 : 3. Jika jumlah buku mereka 40, berapa buku Rani?', ['12', '16', '20', '24'], 1, 'Jumlah bagian 2 + 3 = 5. Setiap bagian bernilai 40 ÷ 5 = 8, sehingga buku Rani berjumlah 2 × 8 = 16.'),
    q('Bandingkan nilai A = 18% dari 250 dan B = 3/5 dari 75.', ['A lebih besar', 'B lebih besar', 'A sama dengan B', 'Tidak dapat ditentukan'], 2, 'A = 0,18 × 250 = 45. B = 3/5 × 75 = 45. Nilainya sama.'),
    q('Semua arsiparis teliti. Sebagian pegawai adalah arsiparis. Kesimpulan yang pasti benar adalah ...', ['Semua pegawai teliti.', 'Sebagian pegawai teliti.', 'Tidak ada pegawai yang teliti.', 'Semua orang teliti adalah arsiparis.'], 1, 'Sebagian pegawai termasuk arsiparis, dan semua arsiparis teliti. Jadi sebagian pegawai pasti teliti.'),
    q('Termometer berhubungan dengan suhu seperti barometer berhubungan dengan ...', ['Kecepatan', 'Tekanan udara', 'Kelembapan', 'Jarak'], 1, 'Termometer mengukur suhu; barometer mengukur tekanan udara.')
  ];
  const twk = [
    q('Dalam rapat warga dengan latar belakang beragam, keputusan perlu diambil bersama. Sikap yang paling mencerminkan persatuan adalah ...', ['Mendahulukan pendapat kelompok sendiri.', 'Mengajak semua pihak bermusyawarah dan menghormati hasil bersama.', 'Menghindari rapat agar tidak berbeda pendapat.', 'Meminta kelompok kecil mengikuti mayoritas tanpa didengar.'], 1, 'Musyawarah yang memberi ruang bagi semua pihak menjaga persatuan sekaligus menghargai keberagaman.'),
    q('Dalam empat konsensus kebangsaan, UUD Negara Republik Indonesia Tahun 1945 berkedudukan sebagai ...', ['Semboyan negara.', 'Bentuk negara.', 'Hukum dasar tertulis.', 'Ideologi negara.'], 2, 'UUD NRI Tahun 1945 merupakan hukum dasar tertulis; Pancasila adalah dasar dan ideologi negara, NKRI bentuk negara, dan Bhinneka Tunggal Ika semboyan negara.'),
    q('Kamu menyadari ada angka yang keliru dalam laporan yang sudah dikirim. Tindakan paling berintegritas adalah ...', ['Membiarkannya karena mungkin tidak diperiksa.', 'Menghapus salinan laporan tanpa memberi tahu siapa pun.', 'Segera memberi tahu pihak terkait dan mengirim perbaikan yang dapat ditelusuri.', 'Menunggu orang lain menemukan kekeliruan tersebut.'], 2, 'Integritas berarti jujur dan bertanggung jawab. Koreksi perlu disampaikan secara terbuka melalui jalur yang tepat.'),
    q('Contoh bela negara yang sesuai dengan peran warga dalam keseharian adalah ...', ['Menyebarkan kabar yang belum terverifikasi.', 'Mematuhi hukum dan berkontribusi menjaga lingkungan serta ketertiban.', 'Mengutamakan kepentingan pribadi di atas aturan bersama.', 'Menolak bekerja sama dengan warga yang berbeda pandangan.'], 1, 'Bela negara dapat diwujudkan sesuai peran melalui kepatuhan pada hukum, tanggung jawab, dan kontribusi bagi lingkungan.'),
    q('Di tempat kerja, ada rekan yang berbeda adat dan cara berkomunikasi. Sikap yang sesuai dengan Bhinneka Tunggal Ika adalah ...', ['Meminta rekan menyesuaikan diri sepenuhnya dengan kebiasaan kita.', 'Menghargai perbedaan dan menyepakati cara kerja yang saling dipahami.', 'Mengurangi komunikasi agar perbedaan tidak terlihat.', 'Membuat aturan hanya berdasarkan kebiasaan kelompok terbanyak.'], 1, 'Bhinneka Tunggal Ika menegaskan persatuan dalam keberagaman. Dialog dan kesepakatan membantu kerja bersama.'),
    q('Kalimat yang paling efektif dan sesuai ragam resmi adalah ...', ['Para peserta-peserta diminta untuk supaya hadir tepat waktu.', 'Kepada seluruh peserta diharapkan hadir tepat waktu.', 'Seluruh peserta diminta hadir tepat waktu.', 'Bagi seluruh peserta diminta untuk hadir tepat waktu.'], 2, '“Seluruh peserta diminta hadir tepat waktu” memiliki subjek dan predikat yang jelas, tanpa kata yang mubazir.'),
    q('Menurut Pasal 1 ayat (1) UUD NRI Tahun 1945, bentuk negara Indonesia adalah ...', ['Federasi dengan bentuk kerajaan.', 'Negara kesatuan yang berbentuk republik.', 'Negara serikat yang berbentuk republik.', 'Negara kesatuan dengan bentuk monarki.'], 1, 'Pasal 1 ayat (1) UUD NRI Tahun 1945 menyatakan bahwa Negara Indonesia ialah Negara Kesatuan yang berbentuk Republik.'),
    q('Sebuah layanan publik memiliki antrean panjang. Agar pelayanan tetap adil, petugas sebaiknya ...', ['Melayani orang yang dikenal lebih dahulu.', 'Menjelaskan antrean dan menerapkan urutan layanan yang berlaku secara konsisten.', 'Mendahulukan orang yang paling keras menyampaikan keluhan.', 'Menutup layanan sampai antrean berkurang.'], 1, 'Pelayanan yang adil perlu mengikuti prosedur yang jelas dan berlaku setara bagi semua warga.'),
    q('Dalam forum resmi nasional, penggunaan Bahasa Indonesia yang baik sekaligus menghargai bahasa daerah dapat dilakukan dengan cara ...', ['Menggunakan Bahasa Indonesia sebagai bahasa forum dan tetap menghormati bahasa daerah.', 'Melarang semua penggunaan bahasa daerah dalam kehidupan sehari-hari.', 'Menghindari Bahasa Indonesia agar identitas daerah tetap kuat.', 'Menganggap bahasa daerah menghambat persatuan.'], 0, 'Bahasa Indonesia menjadi bahasa nasional dan bahasa negara, sedangkan bahasa daerah tetap dihargai sebagai bagian dari kekayaan budaya.'),
    q('Warga dari beberapa daerah bekerja bersama membersihkan fasilitas umum. Nilai Pancasila yang paling tampak dalam kerja bersama lintas kelompok tersebut adalah ...', ['Mengutamakan persatuan dan kepentingan bersama.', 'Menghindari seluruh bentuk kerja sama.', 'Menyerahkan tanggung jawab kepada satu kelompok.', 'Membatasi partisipasi hanya bagi warga tertentu.'], 0, 'Gotong royong lintas kelompok menunjukkan pengutamaan persatuan dan kepentingan bersama.')
  ];
  const tkp = [
    q('Seorang warga kesulitan memahami alur layanan yang baru. Apa yang paling tepat kamu lakukan?', ['Memintanya membaca ulang pengumuman yang tersedia.', 'Menjelaskan tahap layanan dengan bahasa sederhana dan memastikan ia memahami langkah berikutnya.', 'Menyarankan agar ia meminta bantuan orang lain.', 'Melanjutkan pekerjaan karena petunjuk sudah dipasang.', 'Mengarahkannya ke petugas lain tanpa penjelasan.'], 1, 'Respons terbaik mengutamakan pelayanan: komunikatif, sabar, dan memastikan kebutuhan warga terbantu.', [2, 5, 3, 1, 4]),
    q('Tim lintas bagian terlambat karena pembagian informasi tidak jelas. Apa yang kamu lakukan?', ['Menyalahkan bagian lain di grup kerja.', 'Menunggu atasan membagi ulang tugas.', 'Menghubungi pihak terkait, menyepakati pembagian dan tenggat, lalu membagikan catatan bersama.', 'Mengerjakan bagian sendiri tanpa koordinasi.', 'Membatalkan kolaborasi dan bekerja sendiri.'], 2, 'Membangun koordinasi terbuka dan kesepakatan kerja membantu jejaring internal mencapai tujuan bersama.', [1, 3, 5, 2, 1]),
    q('Dalam kegiatan kantor, rekan dari budaya berbeda merasa pendapatnya sering diabaikan. Sikapmu adalah ...', ['Mengajak tim mendengar masukan semua anggota dan menyepakati giliran bicara.', 'Mengatakan bahwa ia terlalu sensitif.', 'Memintanya mengikuti kebiasaan mayoritas.', 'Menghindari topik yang melibatkan perbedaan.', 'Menyampaikan pendapatnya tanpa bertanya lebih dulu.'], 0, 'Menghargai keragaman dan menciptakan ruang dialog membantu membangun hubungan sosial yang positif.', [5, 1, 2, 2, 3]),
    q('Sebuah aplikasi kerja baru menyimpan data warga. Langkah yang paling tepat adalah ...', ['Mencoba semua fitur dengan data asli warga.', 'Menggunakan aplikasi sesuai panduan, menjaga akses, dan melaporkan kendala lewat kanal resmi.', 'Meminta rekan mengirim kata sandi pribadinya.', 'Membagikan tangkapan layar data agar masalah cepat diketahui.', 'Mengabaikan pelatihan karena aplikasi terlihat mudah.'], 1, 'Adaptasi TIK perlu dilakukan dengan bijak, menjaga keamanan informasi, dan mengikuti prosedur yang berlaku.', [1, 5, 1, 1, 2]),
    q('Kamu menerima tugas baru yang belum pernah dikerjakan, dengan tenggat yang jelas. Apa yang kamu lakukan?', ['Menolak karena belum terbiasa.', 'Mencari pedoman, menyusun langkah kerja, lalu meminta arahan pada bagian yang belum jelas.', 'Menunggu hingga ada rekan yang mengerjakan.', 'Mengerjakan seadanya agar cepat selesai.', 'Mencari contoh daring lalu menyalinnya tanpa memeriksa.'], 1, 'Sikap profesional menggabungkan kemauan belajar, akuntabilitas, dan komunikasi saat membutuhkan arahan.', [2, 5, 1, 2, 1]),
    q('Seseorang mengajakmu menyebarkan pesan yang menyerukan kekerasan terhadap kelompok lain. Responsmu adalah ...', ['Meneruskan pesan agar banyak orang tahu.', 'Mengajak berdialog dengan aman, tidak menyebarkan pesan, dan melapor melalui kanal yang tepat bila ada ancaman.', 'Membalas dengan ancaman serupa.', 'Membiarkannya menyebar karena itu urusan pribadi.', 'Menyebarkan identitas pengirim ke publik.'], 1, 'Sikap anti-radikalisme menolak kekerasan dan pemaksaan kehendak. Tanggapi dengan bijak dan gunakan jalur pelaporan yang tepat.', [1, 5, 1, 2, 1]),
    q('Warga datang menjelang jam tutup dengan kebutuhan yang harus diproses hari itu. Kamu sebaiknya ...', ['Menjelaskan batas waktu, mengecek prosedur, dan membantu langkah yang masih bisa diselesaikan.', 'Langsung menyuruhnya datang besok.', 'Mengabaikannya karena jam kerja hampir selesai.', 'Menjanjikan hasil pasti tanpa mengecek aturan.', 'Meminta warga memberi imbalan agar diprioritaskan.'], 0, 'Pelayanan cekatan tetap perlu mengikuti ketentuan dan memberi penjelasan yang jelas kepada warga.', [5, 2, 1, 2, 1]),
    q('Kamu melihat rekan kesulitan menyelesaikan bagian pekerjaan yang memengaruhi target bersama. Apa yang kamu lakukan?', ['Membiarkannya agar ia belajar sendiri.', 'Menawarkan bantuan yang sesuai kapasitas dan menyelaraskan ulang progres tim.', 'Mengambil alih semua tugas tanpa berbicara dengannya.', 'Menyampaikan keluhannya kepada orang lain.', 'Mengubah target sepihak.'], 1, 'Kolaborasi yang baik memberi dukungan, menjaga komunikasi, dan tetap menghormati tanggung jawab tiap anggota.', [2, 5, 3, 1, 1]),
    q('Seorang pemohon layanan mengeluh keras karena salah memahami persyaratan. Respons terbaik adalah ...', ['Membalas dengan nada tinggi agar ia tenang.', 'Mendengarkan keluhan, memeriksa kebutuhan, lalu menerangkan persyaratan dengan jelas.', 'Meminta keamanan mengeluarkannya tanpa penjelasan.', 'Mengatakan bahwa semua informasi sudah tersedia.', 'Mengabaikan pemohon sampai ia berhenti bicara.'], 1, 'Mendengarkan secara tenang lalu memberi penjelasan yang tepat menunjukkan layanan publik yang ramah dan responsif.', [1, 5, 1, 2, 1]),
    q('Kamu menemukan dokumen kerja yang berisi data pribadi tersimpan di folder bersama tanpa pembatasan akses. Langkah awal paling tepat adalah ...', ['Mengunduh salinannya ke perangkat pribadi.', 'Mengirim dokumen ke grup untuk meminta pendapat.', 'Membatasi akses sesuai kewenangan dan segera melaporkan temuan melalui prosedur internal.', 'Menghapus dokumen tanpa memberi tahu pemilik proses.', 'Membiarkannya karena folder tersebut milik tim.'], 2, 'Profesionalisme dan pemanfaatan TIK yang etis menuntut perlindungan data serta pelaporan melalui prosedur yang berlaku.', [1, 1, 5, 2, 1])
  ];
  return {
    tasks: [
      { id: 'task-twk', title: 'Baca ulang empat konsensus kebangsaan', description: 'TWK · Catat satu contoh penerapan', due: isoAfter(1), done: false },
      { id: 'task-tiu', title: 'Latihan pola angka 10 menit', description: 'TIU · Satu paket soal', due: isoAfter(2), done: false },
      { id: 'task-tkp', title: 'Refleksi pelayanan yang ramah', description: 'TKP · Tulis respons terbaikmu', due: isoAfter(4), done: false }
    ],
    practices: [
      { id: 'practice-tiu', category: 'TIU', title: 'Nalar angka & kata', description: 'Deret, hitung cepat, silogisme, dan analogi.', source: PANRB_SOURCE, sourceLabel: 'KepmenPANRB 674/2026', questions: tiu },
      { id: 'practice-twk', category: 'TWK', title: 'Wawasan kebangsaan', description: 'Pancasila, UUD 1945, persatuan, dan Bahasa Indonesia.', source: UUD_SOURCE, sourceLabel: 'JDIH DPR RI · UUD 1945', questions: twk },
      { id: 'practice-tkp', category: 'TKP', title: 'Sikap dalam situasi kerja', description: 'Pelayanan, kolaborasi, adaptasi, dan profesionalisme.', source: PANRB_SOURCE, sourceLabel: 'KepmenPANRB 674/2026', questions: tkp }
    ],
    attempts: {}
  };
}

function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
  });
}
function normalizePractice(practice) {
  if (Array.isArray(practice.questions)) return practice;
  if (practice.question) {
    practice.questions = [{ question: practice.question, options: practice.options || [], correct: Number(practice.correct || 0), explanation: practice.explanation || '' }];
  } else {
    practice.questions = [];
  }
  delete practice.question;
  delete practice.options;
  delete practice.correct;
  delete practice.explanation;
  return practice;
}
function loadData() {
  const base = createStarterData();
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved && Array.isArray(saved.tasks) && Array.isArray(saved.practices)) {
      const legacy = saved.practices.map(normalizePractice);
      const baseIds = base.practices.map(function (practice) { return practice.id; });
      const merged = base.practices.map(function (starter) {
        const old = legacy.find(function (practice) { return practice.id === starter.id; });
        if (!old) return starter;
        if (old.questions.length > 1) {
          const known = starter.questions.map(function (item) { return item.question; });
          starter.questions = starter.questions.concat(old.questions.filter(function (item) { return known.indexOf(item.question) < 0; }));
        }
        return starter;
      });
      legacy.filter(function (practice) { return baseIds.indexOf(practice.id) < 0; }).forEach(function (practice) { merged.push(practice); });
      const today = localIso(new Date());
      let futureIndex = 1;
      saved.tasks.forEach(function (task) {
        if (task.due && task.due < today) {
          task.due = isoAfter(task.done ? 0 : futureIndex * 2);
          if (!task.done) futureIndex += 1;
        }
      });
      return { tasks: saved.tasks, practices: merged, attempts: saved.attempts || {} };
    }
  } catch (error) {
    console.warn('Data belajar belum dapat dibaca; memakai materi contoh.', error);
  }
  return base;
}

let data = loadData();
let activePage = 'beranda';
let activeCategory = 'Semua';
let currentQuiz = null;
let selectedAnswer = null;
let toastTimer;
const $ = function (selector, parent) { return (parent || document).querySelector(selector); };
const $$ = function (selector, parent) { return Array.from((parent || document).querySelectorAll(selector)); };
function saveData() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); }
  catch (error) { showToast('Penyimpanan perangkat penuh.'); }
}
function addDays(date, amount) {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  copy.setDate(copy.getDate() + amount);
  return copy;
}
function formatDate(date, options) {
  return new Intl.DateTimeFormat('id-ID', options).format(date);
}
function dueLabel(value) {
  if (!value) return 'Atur tanggal';
  const date = new Date(value + 'T12:00:00');
  if (Number.isNaN(date.getTime())) return 'Atur tanggal';
  const today = localIso(new Date());
  if (value === today) return 'Hari ini';
  if (value === isoAfter(1)) return 'Besok';
  return formatDate(date, { day: 'numeric', month: 'short' });
}
function matchesSearch(value) {
  const field = $('#searchInput');
  const query = field ? field.value.trim().toLocaleLowerCase('id') : '';
  return !query || String(value).toLocaleLowerCase('id').includes(query);
}
function renderDates() {
  const now = new Date();
  $('#todayLong').textContent = formatDate(now, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  $('#todayShort').textContent = formatDate(now, { day: 'numeric', month: 'short', year: 'numeric' });
  $('#dateChip').textContent = formatDate(now, { weekday: 'long', day: 'numeric', month: 'long' });
  $('#weekLabel').textContent = 'Mulai ' + formatDate(now, { day: 'numeric', month: 'short' });
  const days = Array.from({ length: 7 }, function (_, index) { return addDays(now, index); });
  $('#weekStrip').innerHTML = days.map(function (date, index) {
    return '<div class="week-day ' + (index === 0 ? 'today' : '') + '"><span>' + (index === 0 ? 'HARI INI' : formatDate(date, { weekday: 'short' }).toLocaleUpperCase('id')) + '</span><strong>' + formatDate(date, { day: '2-digit' }) + '</strong><small>' + formatDate(date, { month: 'short' }) + '</small><i>' + (index === 0 ? '✦' : '·') + '</i></div>';
  }).join('');
  $$('input[name="due"]').forEach(function (input) { input.min = localIso(now); });
}
function renderTasks() {
  const openCount = data.tasks.filter(function (task) { return !task.done; }).length;
  const doneCount = data.tasks.length - openCount;
  const percent = data.tasks.length ? Math.round(doneCount / data.tasks.length * 100) : 0;
  $('#taskStat').innerHTML = doneCount + '<span> / ' + data.tasks.length + '</span>';
  $('#taskProgressText').textContent = doneCount + ' dari ' + data.tasks.length;
  $('#taskProgressBar').style.width = percent + '%';
  $('#taskOverviewText').textContent = 'Kamu sudah menyelesaikan ' + doneCount + ' dari ' + data.tasks.length + ' tugas.';
  $('#taskOverviewTitle').textContent = openCount ? 'Satu per satu, pasti selesai.' : 'Semua tugas beres. Keren!';
  $('#taskOverviewBar').style.width = percent + '%';
  $('#progressTaskCount').textContent = doneCount;
  const sorted = data.tasks.slice().sort(function (a, b) { return String(a.due || '9999').localeCompare(String(b.due || '9999')); });
  const visible = sorted.filter(function (task) { return matchesSearch(task.title + ' ' + task.description); });
  const active = visible.filter(function (task) { return !task.done; });
  const next = active[0];
  $('#nextTaskText').textContent = next ? next.title : (data.practices.length ? 'Yuk mulai satu soal hari ini' : 'Tambah tujuan kecil untuk hari ini');
  function itemMarkup(task, page) {
    const label = task.done ? 'Selesai' : dueLabel(task.due);
    return '<article class="' + (page ? 'task-page-card' : 'task-item') + (task.done ? ' done' : '') + '">' +
      '<button class="task-check ' + (task.done ? 'checked' : '') + '" data-task-check="' + escapeHtml(task.id) + '" aria-label="' + (task.done ? 'Batalkan' : 'Tandai selesai') + ': ' + escapeHtml(task.title) + '">' + (task.done ? '✓' : '') + '</button>' +
      '<div class="task-copy"><strong>' + escapeHtml(task.title) + '</strong><small>' + escapeHtml(task.description || 'Tugas belajar') + '</small></div>' +
      (page ? '<span class="task-date">' + escapeHtml(label) + '</span>' : '<span class="task-tag">' + escapeHtml(label) + '</span>') + '</article>';
  }
  $('#taskList').innerHTML = visible.slice(0, 4).map(function (task) { return itemMarkup(task, false); }).join('') || '<div class="empty-state">Belum ada tugas yang cocok.</div>';
  $('#taskPageList').innerHTML = visible.map(function (task) { return itemMarkup(task, true); }).join('') || '<div class="empty-state paper-panel">Belum ada tugas yang cocok. Tambahkan satu langkah kecil.</div>';
}
function countQuestions(practice) {
  return Array.isArray(practice.questions) ? practice.questions.length : 0;
}
function practiceMarkup(practice, compact) {
  const category = escapeHtml(practice.category);
  const amount = countQuestions(practice);
  const attempt = data.attempts[practice.id];
  const attemptScore = attempt && typeof attempt.score === 'number' ? 'nilai ' + attempt.score + '/' + attempt.maxScore : 'pernah dicoba';
  if (compact) {
    return '<article class="practice-row"><span class="category-mark ' + category + '">' + category + '</span><div class="practice-meta"><strong>' + escapeHtml(practice.title) + '</strong><small>' + amount + ' soal <span>·</span> ' + (attempt ? '✓ Sudah dicoba' : 'Pembahasan tersedia') + '</small></div><button class="mini-start" data-start-practice="' + escapeHtml(practice.id) + '" aria-label="Mulai ' + escapeHtml(practice.title) + '">Mulai <span>↗</span></button></article>';
  }
  return '<article class="practice-card ' + category + '"><div class="practice-card-top"><span class="category-mark ' + category + '">' + category + '</span><span class="question-pill">' + amount + ' SOAL</span></div><h2>' + escapeHtml(practice.title) + '</h2><p>' + escapeHtml(practice.description || 'Latihan kecil untuk membangun ritme belajar.') + '</p><div class="practice-card-bottom"><span>' + (attempt ? '✓ Dikerjakan · ' + attemptScore : 'Latihan orisinal · dengan pembahasan') + '</span><button class="button button-dark" data-start-practice="' + escapeHtml(practice.id) + '">' + (attempt ? 'Ulangi latihan' : 'Mulai latihan') + ' <span>↗</span></button></div><div class="card-watermark">' + category + '</div></article>';
}
function renderPractices() {
  const filtered = data.practices.filter(function (practice) {
    return (activeCategory === 'Semua' || practice.category === activeCategory) && matchesSearch(practice.title + ' ' + practice.description + ' ' + practice.category + ' ' + practice.questions.map(function (item) { return item.question; }).join(' '));
  });
  $('#practicePreview').innerHTML = data.practices.slice(0, 3).map(function (practice) { return practiceMarkup(practice, true); }).join('');
  $('#allPracticeGrid').innerHTML = filtered.map(function (practice) { return practiceMarkup(practice, false); }).join('') || '<div class="empty-state paper-panel">Belum ada latihan yang cocok. Tambahkan satu paket soal.</div>';
  const totalQuestions = data.practices.reduce(function (sum, practice) { return sum + countQuestions(practice); }, 0);
  $('#practiceStat').innerHTML = data.practices.length + '<span> set</span>';
  $('#questionStat').innerHTML = totalQuestions + '<span> soal</span>';
  $('#progressQuestionCount').textContent = totalQuestions;
  $('#countAll').textContent = totalQuestions;
  ['TIU', 'TWK', 'TKP'].forEach(function (category) {
    const count = data.practices.filter(function (practice) { return practice.category === category; }).reduce(function (sum, practice) { return sum + countQuestions(practice); }, 0);
    $('#count' + category).textContent = count;
  });
  $$('.filter-chip').forEach(function (button) { button.classList.toggle('selected', button.dataset.category === activeCategory); });
}
function renderProgress() {
  const done = Object.keys(data.attempts).filter(function (id) { return data.practices.some(function (practice) { return practice.id === id; }); }).length;
  $('#completedStat').textContent = done;
  const cats = ['TIU', 'TWK', 'TKP'];
  $('#subjectProgressGrid').innerHTML = cats.map(function (category) {
    const packs = data.practices.filter(function (practice) { return practice.category === category; });
    const attempted = packs.filter(function (practice) { return Boolean(data.attempts[practice.id]); });
    const total = packs.reduce(function (sum, practice) { return sum + countQuestions(practice); }, 0);
    const percent = packs.length ? Math.round(attempted.length / packs.length * 100) : 0;
    const scoreText = attempted.length ? attempted.map(function (practice) {
      const attempt = data.attempts[practice.id];
      return typeof attempt.score === 'number' ? attempt.score + '/' + attempt.maxScore : 'Pernah dicoba';
    }).join(' · ') : 'Belum dicoba — pilih satu paket untuk mulai.';
    return '<article class="subject-progress ' + category + '"><div class="subject-progress-head"><span class="category-mark ' + category + '">' + category + '</span><span>' + total + ' soal</span></div><strong>' + attempted.length + ' dari ' + packs.length + ' paket dicoba</strong><div class="progress-track"><span style="width:' + percent + '%"></span></div><small>' + escapeHtml(scoreText) + '</small></article>';
  }).join('');
}
function renderAll() {
  renderDates();
  renderTasks();
  renderPractices();
  renderProgress();
}
function showPage(name) {
  activePage = name;
  const ids = { beranda: 'dashboardPage', tugas: 'tasksPage', latihan: 'practicePage', progres: 'progressPage' };
  $$('.page-view').forEach(function (page) { page.classList.toggle('active-view', page.id === ids[name]); });
  $$('.nav-link[data-page]').forEach(function (link) { link.classList.toggle('active', link.dataset.page === name); });
  const nav = $('.main-nav');
  nav.classList.remove('mobile-open');
  $('#menuToggle').setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2600);
}
function openEditor(kind) {
  const form = $('#contentForm');
  form.reset();
  $('#contentType').value = kind || 'practice';
  syncEditorFields();
  $('#modalBackdrop').classList.add('open');
  $('#modalBackdrop').setAttribute('aria-hidden', 'false');
  setTimeout(function () { $('input[name="title"]', form).focus(); }, 30);
}
function closeEditor() {
  $('#modalBackdrop').classList.remove('open');
  $('#modalBackdrop').setAttribute('aria-hidden', 'true');
}
function syncEditorFields() {
  const isPractice = $('#contentType').value === 'practice';
  $('#questionFields').hidden = !isPractice;
  $('#optionsFields').hidden = !isPractice;
  $('#explanationField').hidden = !isPractice;
  $('#categoryField').hidden = !isPractice;
  $('#dueDateField').hidden = isPractice;
  $('input[name="question"]').required = isPractice;
  $$('[name^="option"]', $('#contentForm')).forEach(function (input) { input.required = isPractice; });
  $('#dialogTitle').textContent = isPractice ? 'Tambah satu soal' : 'Buat tugas belajar';
  $('#dialogKicker').textContent = isPractice ? 'SOAL BUATAN EVANIA' : 'LANGKAH KECIL';
}
function makeId(prefix) {
  return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
}
function saveContent(event) {
  event.preventDefault();
  const values = new FormData(event.currentTarget);
  const title = String(values.get('title') || '').trim();
  const description = String(values.get('description') || '').trim();
  if (values.get('type') === 'practice') {
    const options = [0, 1, 2, 3].map(function (index) { return String(values.get('option' + index) || '').trim(); });
    if (options.some(function (option) { return !option; })) return showToast('Lengkapi empat pilihan jawaban.');
    data.practices.unshift({
      id: makeId('practice'), category: String(values.get('category')), title: title,
      description: description || 'Satu soal untuk dicoba dengan tenang.', source: PANRB_SOURCE,
      sourceLabel: 'Cakupan kompetensi SKD · latihan orisinal',
      questions: [q(String(values.get('question') || '').trim(), options, Number(values.get('correct') || 0), String(values.get('explanation') || '').trim() || 'Periksa kembali konsep yang diuji dan alasan tiap pilihan.')],
    });
    activeCategory = 'Semua';
    showPage('latihan');
    showToast('Soal baru masuk ke bank latihan.');
  } else {
    data.tasks.unshift({ id: makeId('task'), title: title, description: description || 'Tugas belajar', due: String(values.get('due') || ''), done: false });
    showPage('tugas');
    showToast('Langkah kecilmu berhasil disimpan.');
  }
  saveData();
  renderAll();
  closeEditor();
}
function openQuiz(id) {
  const practice = data.practices.find(function (item) { return item.id === id; });
  if (!practice || !practice.questions.length) return showToast('Paket ini belum memiliki soal.');
  currentQuiz = { practice: practice, index: 0, score: 0, best: 0 };
  selectedAnswer = null;
  $('#quizTitle').textContent = practice.title;
  $('#quizKicker').textContent = 'LATIHAN ' + practice.category + ' · ' + practice.questions.length + ' SOAL';
  $('#quizSource').href = practice.source || PANRB_SOURCE;
  $('#quizSource').textContent = 'Rujukan: ' + (practice.sourceLabel || 'kompetensi SKD') + ' ↗';
  showQuestion();
  $('#quizBackdrop').classList.add('open');
  $('#quizBackdrop').setAttribute('aria-hidden', 'false');
}
function showQuestion() {
  if (!currentQuiz) return;
  const practice = currentQuiz.practice;
  const item = practice.questions[currentQuiz.index];
  selectedAnswer = null;
  const number = currentQuiz.index + 1;
  const percent = Math.round((number - 1) / practice.questions.length * 100);
  $('#quizProgressText').textContent = 'Soal ' + number + ' dari ' + practice.questions.length;
  $('#quizProgressPercent').textContent = percent + '%';
  $('#quizProgressBar').style.width = percent + '%';
  $('#quizQuestion').textContent = item.question;
  $('#quizOptions').innerHTML = item.options.map(function (option, index) {
    return '<label class="quiz-option"><input type="radio" name="quizAnswer" value="' + index + '" /><span class="option-letter">' + String.fromCharCode(65 + index) + '</span><span class="option-copy">' + escapeHtml(option) + '</span><span class="option-score"></span></label>';
  }).join('');
  $('#quizResult').hidden = true;
  $('#quizResult').classList.remove('incorrect');
  $('#submitAnswer').hidden = false;
  $('#submitAnswer').disabled = true;
  $('#nextQuestion').hidden = true;
  $('#nextQuestion').innerHTML = currentQuiz.index === practice.questions.length - 1 ? 'Selesai <span>✓</span>' : 'Soal berikutnya <span>→</span>';
}
function closeQuiz() {
  $('#quizBackdrop').classList.remove('open');
  $('#quizBackdrop').setAttribute('aria-hidden', 'true');
  currentQuiz = null;
}
function submitQuiz() {
  if (!currentQuiz || selectedAnswer === null) return;
  const practice = currentQuiz.practice;
  const item = practice.questions[currentQuiz.index];
  const isTKP = practice.category === 'TKP' && Array.isArray(item.scores);
  const best = isTKP ? Math.max.apply(null, item.scores) : 5;
  const score = isTKP ? Number(item.scores[selectedAnswer]) : (selectedAnswer === Number(item.correct) ? 5 : 0);
  const bestIndex = isTKP ? item.scores.indexOf(best) : Number(item.correct);
  currentQuiz.score += score;
  if (score === best) currentQuiz.best += 1;
  $$('.quiz-option', $('#quizOptions')).forEach(function (option, index) {
    const radio = $('input', option);
    radio.disabled = true;
    if (index === bestIndex) option.classList.add('correct');
    else if (index === selectedAnswer) option.classList.add('wrong');
    if (isTKP) $('.option-score', option).textContent = 'nilai ' + item.scores[index];
  });
  const result = $('#quizResult');
  const isBest = selectedAnswer === bestIndex;
  result.classList.toggle('incorrect', !isBest);
  result.innerHTML = '<strong>' + (isTKP ? 'Nilai pilihanmu: ' + score + ' dari 5.' : (isBest ? 'Jawabanmu tepat. Bagus!' : 'Jawaban terbaik: ' + String.fromCharCode(65 + bestIndex) + '.')) + '</strong>' + escapeHtml(item.explanation || 'Terus berlatih dan pahami konsep di balik soal.');
  result.hidden = false;
  $('#submitAnswer').hidden = true;
  $('#nextQuestion').hidden = false;
}
function finishQuiz() {
  if (!currentQuiz) return;
  const pack = currentQuiz.practice;
  const max = pack.questions.length * 5;
  data.attempts[pack.id] = { score: currentQuiz.score, maxScore: max, best: currentQuiz.best, total: pack.questions.length, date: new Date().toISOString() };
  saveData();
  renderAll();
  closeQuiz();
  showToast('Latihan selesai. Progresmu sudah tersimpan.');
}
function nextQuestion() {
  if (!currentQuiz) return;
  if (currentQuiz.index === currentQuiz.practice.questions.length - 1) return finishQuiz();
  currentQuiz.index += 1;
  showQuestion();
}

document.addEventListener('click', function (event) {
  const pageButton = event.target.closest('[data-page]');
  if (pageButton) { event.preventDefault(); showPage(pageButton.dataset.page); }
  const gotoButton = event.target.closest('[data-goto]');
  if (gotoButton) showPage(gotoButton.dataset.goto);
  const categoryButton = event.target.closest('.filter-chip');
  if (categoryButton) { activeCategory = categoryButton.dataset.category; renderPractices(); }
  const startButton = event.target.closest('[data-start-practice]');
  if (startButton) openQuiz(startButton.dataset.startPractice);
  const checkButton = event.target.closest('[data-task-check]');
  if (checkButton) {
    const task = data.tasks.find(function (item) { return item.id === checkButton.dataset.taskCheck; });
    if (task) { task.done = !task.done; saveData(); renderAll(); }
  }
  if (event.target.closest('#addPracticePageButton')) openEditor('practice');
  if (event.target.closest('#addTaskInline, #addTaskPageButton')) openEditor('task');
  if (event.target.closest('#closeDialog, #cancelDialog') || event.target === $('#modalBackdrop')) closeEditor();
  if (event.target.closest('#closeQuiz') || event.target === $('#quizBackdrop')) closeQuiz();
  if (event.target.closest('#submitAnswer')) submitQuiz();
  if (event.target.closest('#nextQuestion')) nextQuestion();
  if (event.target.closest('#helpButton')) showToast('Coba 25 menit fokus, lalu istirahat 5 menit. Satu sesi pun sudah berarti.');
  if (event.target.closest('#menuToggle')) {
    const nav = $('.main-nav');
    const open = nav.classList.toggle('mobile-open');
    $('#menuToggle').setAttribute('aria-expanded', String(open));
  }
});
$('#contentForm').addEventListener('submit', saveContent);
$('#contentType').addEventListener('change', syncEditorFields);
$('#searchInput').addEventListener('input', renderAll);
$('#quizOptions').addEventListener('change', function (event) {
  if (event.target.name !== 'quizAnswer') return;
  selectedAnswer = Number(event.target.value);
  $$('.quiz-option', $('#quizOptions')).forEach(function (option) { option.classList.toggle('selected', $('input', option).checked); });
  $('#submitAnswer').disabled = false;
});
document.addEventListener('keydown', function (event) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); $('#searchInput').focus(); }
  if (event.key === 'Escape') {
    closeEditor();
    if (currentQuiz) closeQuiz();
    $('.main-nav').classList.remove('mobile-open');
    $('#menuToggle').setAttribute('aria-expanded', 'false');
  }
});
renderAll();
saveData();
