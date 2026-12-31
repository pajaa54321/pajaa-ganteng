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
  tiu.push(
    q('Perhatikan deret: 3, 7, 15, 31, ... Bilangan berikutnya adalah ...', ['47', '55', '63', '64'], 2, 'Setiap suku dikali 2 lalu ditambah 1. Jadi 31 × 2 + 1 = 63.'),
    q('Perhatikan deret: 64, 32, 16, 8, ... Bilangan berikutnya adalah ...', ['2', '4', '6', '7'], 1, 'Setiap suku dibagi 2; 8 ÷ 2 = 4.'),
    q('Perhatikan deret: 2, 5, 10, 17, 26, ... Bilangan berikutnya adalah ...', ['35', '36', '37', '38'], 2, 'Selisihnya 3, 5, 7, 9, lalu 11. Jadi 26 + 11 = 37.'),
    q('Sebuah barang seharga Rp240.000 mendapat diskon 15%. Harga setelah diskon adalah ...', ['Rp196.000', 'Rp204.000', 'Rp210.000', 'Rp216.000'], 1, 'Diskon 15% × Rp240.000 = Rp36.000. Harga akhir Rp204.000.'),
    q('Rata-rata lima bilangan adalah 18. Jika empat bilangan berjumlah 68, bilangan kelima adalah ...', ['18', '20', '22', '24'], 1, 'Jumlah lima bilangan = 5 × 18 = 90. Bilangan kelima = 90 − 68 = 22. (Koreksi: opsi C.)'),
    q('Perbandingan pegawai laki-laki dan perempuan 3 : 5. Jika jumlahnya 64 orang, pegawai perempuan berjumlah ...', ['24', '32', '40', '48'], 2, 'Jumlah bagian 8, tiap bagian 64 ÷ 8 = 8. Perempuan 5 × 8 = 40.'),
    q('Jika 6 mesin menghasilkan 180 unit dalam 5 jam, dengan laju sama 4 mesin menghasilkan berapa unit dalam 3 jam?', ['60', '72', '90', '108'], 1, 'Satu mesin menghasilkan 180 ÷ (6 × 5) = 6 unit per jam. Jadi 4 × 3 × 6 = 72.'),
    q('Semua analis memahami data. Sebagian pegawai adalah analis. Kesimpulan yang pasti adalah ...', ['Semua pegawai memahami data.', 'Sebagian pegawai memahami data.', 'Tidak ada analis yang menjadi pegawai.', 'Semua yang memahami data adalah analis.'], 1, 'Sebagian pegawai termasuk analis dan semua analis memahami data, sehingga sebagian pegawai memahami data.'),
    q('Jika berkas lengkap maka permohonan diproses. Permohonan R tidak diproses. Kesimpulan logisnya ...', ['Berkas R pasti lengkap.', 'Berkas R tidak lengkap.', 'Permohonan R pasti ditolak.', 'Semua permohonan tidak diproses.'], 1, 'Dengan kontraposisi: jika lengkap maka diproses; tidak diproses berarti syarat lengkap tidak terpenuhi.'),
    q('Pilih kata yang tidak sekelompok: kilogram, meter, liter, kilometer.', ['Kilogram', 'Meter', 'Liter', 'Kilometer'], 2, 'Kilogram, meter, dan kilometer mengukur massa atau panjang; liter mengukur volume.'),
    q('Kompas berhubungan dengan arah seperti jam berhubungan dengan ...', ['Jarak', 'Waktu', 'Suhu', 'Massa'], 1, 'Kompas menunjukkan arah; jam menunjukkan waktu.'),
    q('Pilih pasangan dengan hubungan yang sama seperti dokter : pasien.', ['Guru : murid', 'Petani : sawah', 'Pena : kertas', 'Buku : perpustakaan'], 0, 'Dokter memberi layanan kepada pasien, sebagaimana guru mengajar murid.'),
    q('Nilai 7/8 dari 240 adalah ...', ['180', '200', '210', '220'], 2, '240 ÷ 8 = 30, lalu 30 × 7 = 210.'),
    q('Sebuah kendaraan menempuh 150 km dalam 2,5 jam. Kecepatan rata-ratanya ...', ['50 km/jam', '55 km/jam', '60 km/jam', '65 km/jam'], 2, 'Kecepatan = jarak ÷ waktu = 150 ÷ 2,5 = 60 km/jam.'),
    q('Lima petugas menyelesaikan pekerjaan dalam 12 hari. Dengan produktivitas sama, 10 petugas memerlukan ...', ['4 hari', '6 hari', '10 hari', '24 hari'], 1, 'Beban kerja tetap: 5 × 12 = 60 hari-orang. 60 ÷ 10 = 6 hari.'),
    q('Perhatikan deret: 4, 9, 19, 39, ... Bilangan berikutnya adalah ...', ['59', '69', '79', '89'], 2, 'Setiap suku dikali 2 lalu ditambah 1: 39 × 2 + 1 = 79.'),
    q('Jika P lebih besar dari Q dan Q sama dengan R, hubungan P dan R adalah ...', ['P lebih kecil dari R', 'P sama dengan R', 'P lebih besar dari R', 'Tidak dapat ditentukan'], 2, 'Karena Q = R dan P > Q, maka P > R.'),
    q('Semua buku di rak A berlabel. Buku X berada di rak A. Kesimpulan yang benar ...', ['Buku X berlabel.', 'Semua buku berlabel ada di rak A.', 'Buku X tidak berlabel.', 'Rak A hanya berisi buku X.'], 0, 'Buku X termasuk semua buku di rak A, yang menurut premis semuanya berlabel.'),
    q('Lanjutkan pola huruf: A, C, F, J, O, ...', ['S', 'T', 'U', 'V'], 2, 'Posisi huruf bertambah 2, 3, 4, 5, lalu 6. O + 6 adalah U.'),
    q('Jika 12% dari suatu bilangan adalah 36, bilangan tersebut adalah ...', ['240', '280', '300', '360'], 2, 'Bilangan = 36 ÷ 0,12 = 300.'),
    q('Dua puluh persen dari 450 ditambah 15% dari 200 sama dengan ...', ['100', '110', '120', '130'], 2, '20% × 450 = 90 dan 15% × 200 = 30; jumlahnya 120.'),
    q('Semua peserta yang hadir mengisi daftar. Dita hadir. Maka ...', ['Dita mengisi daftar.', 'Dita tidak mengisi daftar.', 'Semua pengisi daftar hadir.', 'Dita menjadi panitia.'], 0, 'Dita termasuk peserta yang hadir; berdasarkan premis, peserta hadir mengisi daftar.'),
    q('Arsip : dokumen memiliki hubungan yang paling dekat dengan perpustakaan : ...', ['Peminjam', 'Buku', 'Rak', 'Katalog'], 1, 'Arsip merupakan tempat atau kumpulan dokumen; perpustakaan merupakan tempat atau kumpulan buku.'),
    q('Sebuah rapat mulai pukul 09.35 dan berlangsung 1 jam 50 menit. Rapat selesai pukul ...', ['11.15', '11.20', '11.25', '11.35'], 2, '09.35 + 1 jam = 10.35; tambah 50 menit menjadi 11.25.'),
    q('Dari 80 berkas, 12 belum lengkap. Persentase berkas yang lengkap adalah ...', ['80%', '82%', '85%', '88%'], 2, 'Berkas lengkap 80 − 12 = 68. Persentasenya 68 ÷ 80 × 100% = 85%.')
  );
  // Koreksi indeks jawaban untuk soal rata-rata; gunakan pilihan yang tepat (22 berada pada opsi C).
  tiu[14].correct = 2;
  twk.push(
    q('Pancasila sebagai dasar negara berarti Pancasila menjadi ...', ['Sumber nilai dan dasar penyelenggaraan negara.', 'Peraturan teknis setiap kementerian.', 'Pengganti seluruh peraturan perundang-undangan.', 'Semboyan resmi bangsa.'], 0, 'Pancasila menjadi dasar negara dan sumber nilai bagi penyelenggaraan kehidupan bernegara.'),
    q('Sila kedua Pancasila paling langsung menekankan ...', ['Keadilan sosial dalam pembagian hasil.', 'Pengakuan martabat manusia dan perlakuan beradab.', 'Kedaulatan rakyat melalui pemilu.', 'Persatuan wilayah negara.'], 1, 'Kemanusiaan yang adil dan beradab menekankan penghormatan terhadap martabat dan hak manusia.'),
    q('Warga berbeda agama sedang mengatur jadwal penggunaan balai bersama. Sikap yang mencerminkan toleransi adalah ...', ['Memberi kesempatan setara dan menyepakati jadwal bersama.', 'Mengutamakan kelompok sendiri tanpa musyawarah.', 'Melarang kelompok lain memakai fasilitas.', 'Membatalkan kegiatan semua pihak.'], 0, 'Toleransi diwujudkan dengan menghormati hak warga dan menyusun kesepakatan yang adil.'),
    q('Menurut UUD NRI Tahun 1945, kedaulatan berada di tangan rakyat dan dilaksanakan menurut ...', ['Keputusan kepala daerah.', 'Undang-Undang Dasar.', 'Kebiasaan kelompok.', 'Peraturan organisasi.'], 1, 'Pasal 1 ayat (2) UUD NRI Tahun 1945 menyatakan kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD.'),
    q('Lambang negara Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika menegaskan ...', ['Keseragaman seluruh budaya.', 'Persatuan dalam keberagaman.', 'Kewenangan pemerintah daerah.', 'Pemisahan masyarakat menurut asal.'], 1, 'Bhinneka Tunggal Ika berarti berbeda-beda tetapi tetap satu.'),
    q('Contoh penerapan sila keempat di lingkungan kerja adalah ...', ['Mengambil keputusan sendiri agar cepat.', 'Bermusyawarah dengan memberi kesempatan menyampaikan pendapat.', 'Mengikuti suara paling keras.', 'Menolak hasil rapat bila berbeda pilihan.'], 1, 'Kerakyatan yang dipimpin oleh hikmat kebijaksanaan mengutamakan musyawarah dan pertimbangan bersama.'),
    q('Ketika menerima informasi sensitif tentang kelompok tertentu, tindakan yang mendukung persatuan adalah ...', ['Memeriksa kebenaran dan tidak menyebarkannya bila belum terverifikasi.', 'Meneruskan agar orang lain menilai sendiri.', 'Menambahkan dugaan agar pesannya lebih jelas.', 'Mengunggah identitas pihak yang disebut.'], 0, 'Memeriksa fakta dan menahan informasi yang belum terverifikasi membantu mencegah prasangka dan konflik.'),
    q('Tujuan penggunaan Bahasa Indonesia sebagai bahasa negara dalam forum resmi adalah ...', ['Menghapus bahasa daerah.', 'Memudahkan komunikasi nasional dan urusan resmi.', 'Membatasi kebudayaan lokal.', 'Menggantikan semua bahasa asing di dunia.'], 1, 'Bahasa Indonesia mempersatukan komunikasi nasional dan digunakan dalam urusan kenegaraan.'),
    q('Bentuk negara Indonesia ditegaskan sebagai negara kesatuan. Sikap warga yang sejalan adalah ...', ['Mengutamakan persatuan sambil menghargai keragaman daerah.', 'Menolak seluruh kekhasan daerah.', 'Mendahulukan kepentingan wilayah dengan mengabaikan hukum nasional.', 'Menghindari kerja sama antardaerah.'], 0, 'Negara kesatuan berjalan bersama penghargaan pada keragaman daerah dan kepentingan nasional.'),
    q('Dalam pelayanan, aturan antrean diterapkan sama bagi semua warga. Nilai yang paling tampak adalah ...', ['Persamaan dan keadilan dalam pelayanan.', 'Keistimewaan bagi orang yang dikenal.', 'Kebebasan petugas menentukan penerima.', 'Persaingan antarpemohon.'], 0, 'Penerapan prosedur yang setara mencerminkan keadilan dan persamaan di hadapan layanan.'),
    q('Sikap yang tepat saat mengkritik kebijakan publik adalah ...', ['Menyampaikan pendapat secara bertanggung jawab dan sesuai hukum.', 'Mengancam pihak yang berbeda pandangan.', 'Menyebarkan data pribadi pejabat.', 'Mengajak merusak fasilitas umum.'], 0, 'Kebebasan berpendapat dijalankan dengan tanggung jawab dan menghormati hak serta hukum.'),
    q('Makna gotong royong bagi kehidupan kebangsaan adalah ...', ['Kerja bersama untuk kepentingan yang disepakati.', 'Menyerahkan semua urusan kepada pemerintah.', 'Mengutamakan kelompok sendiri.', 'Menghindari tanggung jawab pribadi.'], 0, 'Gotong royong menunjukkan kepedulian dan tanggung jawab bersama.'),
    q('Dalam menyusun aturan layanan, masukan kelompok rentan sebaiknya ...', ['Dilibatkan agar layanan mempertimbangkan kebutuhan yang beragam.', 'Diabaikan karena jumlahnya lebih sedikit.', 'Disampaikan hanya setelah aturan berlaku.', 'Diganti dengan asumsi petugas.'], 0, 'Pelibatan kelompok terdampak membantu menyusun layanan yang adil dan inklusif.'),
    q('Jika menemukan dugaan pungutan liar dalam pelayanan, langkah kewargaan yang tepat adalah ...', ['Mencatat informasi seperlunya dan melapor melalui saluran resmi.', 'Membayar agar urusan selesai.', 'Menyebarkan tuduhan tanpa bukti.', 'Mengancam petugas yang diduga terlibat.'], 0, 'Pelaporan melalui mekanisme resmi membantu penanganan yang bertanggung jawab dan dapat ditelusuri.'),
    q('Salah satu tujuan negara dalam Pembukaan UUD NRI Tahun 1945 adalah ...', ['Mencerdaskan kehidupan bangsa.', 'Menghapus seluruh perbedaan pendapat.', 'Membatasi pendidikan bagi sebagian warga.', 'Mengutamakan kepentingan golongan.'], 0, 'Pembukaan UUD NRI Tahun 1945 memuat tujuan mencerdaskan kehidupan bangsa.'),
    q('Pekerjaan kelompok berlangsung berbeda pendapat. Agar tetap menjaga persatuan, anggota sebaiknya ...', ['Mendengarkan alasan tiap pihak lalu mencari kesepakatan.', 'Menghentikan komunikasi.', 'Menyebarkan konflik ke luar kelompok.', 'Meminta satu pihak selalu mengalah.'], 0, 'Dialog dan pencarian kesepakatan menjaga kerja bersama tanpa menghapus perbedaan.'),
    q('Perilaku yang menunjukkan cinta tanah air dalam pekerjaan sehari-hari ialah ...', ['Bekerja jujur dan menjaga fasilitas publik.', 'Mengutamakan keuntungan pribadi dengan melanggar aturan.', 'Merusak fasilitas yang tidak digunakan.', 'Menolak membantu masyarakat yang berbeda asal.'], 0, 'Tanggung jawab, kejujuran, dan kepedulian pada fasilitas umum merupakan wujud nyata cinta tanah air.'),
    q('Dalam ruang digital, sikap yang mendukung ketahanan sosial adalah ...', ['Memeriksa sumber sebelum membagikan informasi.', 'Meneruskan semua pesan berantai.', 'Membagikan kabar yang memancing kebencian.', 'Menggunakan akun anonim untuk mengancam.'], 0, 'Literasi informasi membantu mencegah hoaks dan menjaga hubungan sosial.'),
    q('Keputusan musyawarah telah disepakati sesuai aturan. Sikap selanjutnya adalah ...', ['Melaksanakannya dengan tanggung jawab sambil tetap menyampaikan evaluasi lewat jalur yang tepat.', 'Menghambat pelaksanaan karena usulan pribadi tidak dipilih.', 'Mengubah keputusan sendiri.', 'Mengajak pihak lain mengabaikan kesepakatan.'], 0, 'Menghormati hasil musyawarah berarti menjalankan keputusan bersama dan mengevaluasinya secara bertanggung jawab.'),
    q('Prinsip keadilan sosial dalam pelayanan publik berarti ...', ['Memberi akses dan perlakuan yang layak tanpa diskriminasi.', 'Memberi layanan hanya kepada warga yang mampu.', 'Mendahulukan kerabat petugas.', 'Membuat prosedur berbeda tanpa alasan yang sah.'], 0, 'Keadilan sosial menuntut kesempatan dan perlakuan yang wajar bagi seluruh warga.')
  );
  const tkpExtra = [
    ['Kamu menerima kritik warga bahwa informasi di loket membingungkan.', ['Menyalahkan warga karena kurang teliti.', 'Mencatat masukan, memeriksa informasi, lalu memperjelas petunjuk layanan.', 'Menghapus semua pengumuman.', 'Meminta warga mencari tahu sendiri.', 'Menunda perubahan tanpa menindaklanjuti.'], 1, 'Tanggapi masukan dengan terbuka dan perbaiki informasi agar layanan lebih mudah dipahami.', [1, 5, 2, 1, 2]],
    ['Dua rekan berselisih tentang pembagian tugas sehingga pekerjaan tertunda.', ['Mendengarkan keduanya dan membantu menyepakati pembagian tugas yang jelas.', 'Memilih pihak yang paling dekat denganmu.', 'Membiarkan konflik sampai reda.', 'Menyebarkan cerita konflik ke tim lain.', 'Mengambil alih semua tugas.'], 0, 'Kolaborasi efektif membutuhkan dialog netral, peran jelas, dan kesepakatan kerja.', [5, 1, 2, 1, 3]],
    ['Kamu melihat antrean warga tidak bergerak karena sistem digital melambat.', ['Menjelaskan situasi, menjalankan prosedur cadangan, dan memberi pembaruan waktu kepada warga.', 'Membiarkan warga menunggu tanpa informasi.', 'Menyuruh semua warga pulang.', 'Menyalahkan operator di depan warga.', 'Meminta warga mengulang dari awal tanpa mengecek data.'], 0, 'Tetap responsif, informatif, dan mengikuti prosedur membantu layanan dalam gangguan.', [5, 1, 2, 1, 3]],
    ['Atasan meminta ringkasan data, tetapi sebagian angka belum terverifikasi.', ['Menandai data yang belum pasti dan menyampaikan batasannya sebelum meminta waktu verifikasi.', 'Mengisi angka perkiraan agar terlihat lengkap.', 'Menghilangkan bagian yang sulit tanpa catatan.', 'Mengirim data apa adanya tanpa penjelasan.', 'Menunggu sampai ditanya.'], 0, 'Akuntabilitas menuntut kejujuran tentang kualitas data dan tindak lanjut verifikasi.', [5, 1, 2, 2, 2]],
    ['Kamu mendapat aplikasi baru untuk mengelola antrean warga.', ['Mempelajari panduan, berlatih pada data uji, dan meminta bantuan resmi bila menemui kendala.', 'Memasukkan semua data tanpa memahami sistem.', 'Memakai akun rekan agar lebih cepat.', 'Mengabaikan aplikasi tersebut.', 'Mencoba fitur secara acak pada data warga.'], 0, 'Adaptasi digital dilakukan dengan belajar, menjaga akses, dan melindungi data.', [5, 1, 2, 1, 1]],
    ['Seorang warga lanjut usia kesulitan mengisi formulir layanan.', ['Mendampingi dengan sabar sesuai prosedur dan menjaga kerahasiaan datanya.', 'Mengambil alih tanpa menjelaskan apa pun.', 'Menyuruhnya meminta bantuan orang asing.', 'Melewati antrean warga lain tanpa aturan.', 'Menolak karena prosesnya memakan waktu.'], 0, 'Layanan inklusif membantu warga memahami proses sambil menjaga privasi dan aturan.', [5, 3, 2, 1, 1]],
    ['Rekan mengusulkan mengirim daftar berisi nomor identitas warga ke grup umum.', ['Mengingatkan risiko privasi dan menyarankan kanal resmi dengan akses terbatas.', 'Menyetujui agar koordinasi cepat.', 'Meneruskan daftar ke grup lain.', 'Mengunduh daftar ke perangkat pribadi.', 'Menghapusnya diam-diam tanpa memberi tahu.'], 0, 'Lindungi data pribadi dan arahkan koordinasi ke sarana yang memiliki kontrol akses.', [5, 1, 1, 1, 3]],
    ['Target tim berubah karena ada instruksi baru dengan waktu terbatas.', ['Memastikan prioritas dan pembagian kerja dipahami, lalu memantau kendala secara berkala.', 'Tetap bekerja dengan rencana lama.', 'Meminta rekan lain menebak prioritas.', 'Mengeluh di grup tanpa usulan.', 'Mengerjakan bagian yang paling mudah saja.'], 0, 'Kelincahan kerja memerlukan klarifikasi prioritas, koordinasi, dan pemantauan.', [5, 1, 2, 1, 2]],
    ['Kamu mengetahui ada rekan yang sering tidak dilibatkan dalam diskusi tim.', ['Mengundangnya menyampaikan pandangan dan menyepakati giliran bicara yang adil.', 'Menganggap ia tidak tertarik.', 'Mewakili pendapatnya tanpa bertanya.', 'Membiarkan pola tersebut.', 'Mengurangi rapat agar masalah hilang.'], 0, 'Inklusivitas dibangun dengan memberi ruang partisipasi yang setara.', [5, 2, 3, 1, 1]],
    ['Seorang warga mengeluhkan proses yang berbeda dari informasi di situs.', ['Memeriksa informasi dan kasusnya, menjelaskan dasar prosedur, lalu memperbaiki kanal bila ada ketidaksesuaian.', 'Menyatakan situs selalu benar.', 'Menyuruh warga membaca ulang.', 'Mengubah aturan untuk warga itu saja.', 'Mengabaikan keluhan.'], 0, 'Pelayanan responsif memeriksa kesenjangan informasi dan memberi penjelasan berbasis aturan.', [5, 1, 2, 2, 1]],
    ['Kamu menemukan kesalahan kecil dalam hasil kerja yang sudah diserahkan.', ['Segera memberi tahu pihak terkait, memperbaiki, dan mencatat dampaknya.', 'Berharap tidak ada yang menyadari.', 'Menghapus bukti versi sebelumnya.', 'Menyalahkan sumber data tanpa memeriksa.', 'Menunggu rapat berikutnya.'], 0, 'Integritas dan akuntabilitas tampak saat kesalahan diakui serta diperbaiki tepat waktu.', [5, 1, 1, 2, 2]],
    ['Tim memiliki tenggat dekat dan satu anggota sedang kewalahan.', ['Mendiskusikan beban, menawarkan bantuan yang realistis, dan memperbarui pembagian kerja.', 'Menambahkan tugas kepadanya agar terbiasa.', 'Membiarkannya gagal.', 'Mengambil semua pekerjaan tanpa koordinasi.', 'Melaporkannya sebagai tidak kompeten.'], 0, 'Dukungan tim perlu disertai koordinasi dan pembagian yang realistis.', [5, 1, 1, 3, 1]],
    ['Kamu diminta menyampaikan kebijakan yang mungkin tidak disukai sebagian warga.', ['Menjelaskan alasan dan prosedurnya dengan empati serta membuka kanal pertanyaan.', 'Menyampaikan singkat tanpa kesempatan bertanya.', 'Menghindari warga yang keberatan.', 'Berjanji kebijakan akan dibatalkan.', 'Menyalahkan pimpinan.'], 0, 'Komunikasi jelas dan empatik menjaga kepercayaan sambil tetap konsisten pada ketentuan.', [5, 2, 1, 2, 1]],
    ['Ada rekan baru yang belum paham alur kerja tim.', ['Membagikan panduan dan mengajaknya meninjau satu contoh pekerjaan bersama.', 'Menyuruhnya belajar sendiri.', 'Mengkritik kesalahannya di forum umum.', 'Menahan informasi agar ia bertanya.', 'Mengerjakan semua tugasnya.'], 0, 'Berbagi pengetahuan mempercepat adaptasi dan memperkuat hasil kerja tim.', [5, 1, 1, 1, 2]],
    ['Kamu memiliki dua pekerjaan penting dengan tenggat berdekatan.', ['Membandingkan urgensi dan dampak, menyusun urutan, serta mengomunikasikan risiko lebih awal.', 'Mengerjakan yang disukai terlebih dahulu.', 'Menunda keduanya sampai ada pengingat.', 'Meminta rekan mengambil alih tanpa kesepakatan.', 'Menyelesaikan cepat tanpa mengecek mutu.'], 0, 'Manajemen kerja yang akuntabel memakai prioritas berdasarkan urgensi dan dampak.', [5, 2, 1, 2, 1]],
    ['Warga menyampaikan keluhan dengan suara tinggi di loket.', ['Menjaga nada tenang, mendengarkan inti masalah, lalu menawarkan langkah sesuai kewenangan.', 'Membalas dengan suara lebih tinggi.', 'Mengabaikan sampai ia berhenti.', 'Langsung menyuruhnya keluar.', 'Menjanjikan apa pun agar suasana reda.'], 0, 'Empati dan pengendalian diri membantu menemukan solusi tanpa memberi janji di luar kewenangan.', [5, 1, 1, 2, 2]],
    ['Kamu mengetahui prosedur kerja lama tidak lagi sesuai panduan terbaru.', ['Memastikan perubahan pada sumber resmi, lalu menyampaikan pembaruan ke tim.', 'Tetap memakai kebiasaan lama.', 'Mengubah prosedur sendiri tanpa koordinasi.', 'Menyebarkan kabar yang belum dicek.', 'Menunggu sampai terjadi masalah.'], 0, 'Belajar berkelanjutan perlu bertumpu pada sumber resmi dan komunikasi tim.', [5, 1, 2, 1, 1]],
    ['Dalam rapat, ide rekan junior langsung ditolak tanpa dibahas.', ['Mengajak tim menilai ide berdasarkan kebutuhan dan bukti, bukan senioritas.', 'Menerima penolakan agar rapat cepat selesai.', 'Menyalahkan rekan junior.', 'Mengulang ide itu seolah milikmu.', 'Menghentikan diskusi.'], 0, 'Objektivitas dan inklusivitas memberi kesempatan gagasan dinilai secara adil.', [5, 2, 1, 1, 1]],
    ['Kamu diminta membantu layanan di luar bagianmu saat loket ramai.', ['Mengecek kewenangan singkat, berkoordinasi dengan petugas terkait, lalu membantu sesuai kapasitas.', 'Menolak karena bukan tugas rutin.', 'Langsung memberi keputusan di luar kewenangan.', 'Meninggalkan pekerjaan sendiri tanpa kabar.', 'Menyuruh warga kembali lain hari.'], 0, 'Kolaborasi harus tetap mengikuti kewenangan dan komunikasi lintas bagian.', [5, 1, 2, 2, 1]],
    ['Sebuah laporan rutin menunjukkan hasil yang berbeda dari perkiraan tim.', ['Memeriksa metode dan data, lalu menyampaikan hasil secara objektif.', 'Mengubah angka agar cocok dengan perkiraan.', 'Menyembunyikan laporan.', 'Mencari pihak untuk disalahkan.', 'Menunda laporan tanpa alasan.'], 0, 'Profesionalisme menempatkan akurasi dan keterbukaan di atas dugaan.', [5, 1, 1, 2, 1]],
    ['Kamu mendapat masukan bahwa jam layanan kurang ramah bagi pekerja.', ['Mengumpulkan masukan dan memeriksa kemungkinan penyesuaian melalui prosedur yang berlaku.', 'Menolak karena jadwal sudah biasa.', 'Menjanjikan perubahan langsung.', 'Mengabaikan masukan minoritas.', 'Menyuruh warga mengambil cuti.'], 0, 'Perbaikan layanan perlu berbasis kebutuhan pengguna dan tetap mengikuti aturan.', [5, 1, 2, 1, 1]],
    ['Ada gangguan listrik yang menghentikan layanan elektronik.', ['Mengaktifkan prosedur kesinambungan layanan dan memberi informasi berkala kepada warga.', 'Menutup loket tanpa penjelasan.', 'Meminta warga mengisi data lewat perangkat pribadi petugas.', 'Menerima dokumen tanpa pencatatan.', 'Menyalahkan penyedia listrik.'], 0, 'Kesiapan dan komunikasi menjaga layanan tetap terkendali serta aman.', [5, 1, 1, 2, 1]],
    ['Kamu melihat candaan di kantor yang merendahkan asal daerah seorang rekan.', ['Menyampaikan dengan sopan bahwa candaan itu tidak pantas dan mendukung rekan yang terdampak.', 'Ikut tertawa agar suasana cair.', 'Menyebarkan candaan ke grup.', 'Menyuruh rekan yang terdampak mengabaikan saja.', 'Diam walau perilaku berulang.'], 0, 'Menghormati keberagaman berarti mencegah perilaku merendahkan dan menjaga lingkungan aman.', [5, 1, 1, 2, 2]],
    ['Kamu belum memahami perubahan aturan yang diminta diterapkan hari ini.', ['Membaca sumber resmi dan segera meminta klarifikasi pada pihak berwenang sebelum menerapkan.', 'Menebak makna aturan.', 'Menunda seluruh layanan.', 'Memakai aturan lama tanpa memberi tahu.', 'Menyebarkan tafsir pribadi ke warga.'], 0, 'Klarifikasi dari sumber berwenang mencegah kesalahan penerapan dan menjaga mutu layanan.', [5, 1, 2, 1, 1]],
    ['Warga meminta kepastian waktu penyelesaian yang belum dapat dipastikan.', ['Menyampaikan estimasi yang tersedia, faktor yang memengaruhi, dan cara memantau status.', 'Memberi tanggal pasti agar warga tenang.', 'Menghindari pertanyaan.', 'Menyalahkan bagian lain.', 'Meminta warga menunggu tanpa batas.'], 0, 'Kejujuran dan informasi tindak lanjut membangun kepercayaan tanpa janji yang tidak pasti.', [5, 1, 1, 2, 1]],
    ['Kamu menerima undangan kegiatan yang berpotensi menimbulkan konflik kepentingan dengan tugas.', ['Memeriksa aturan integritas dan melaporkan kondisi tersebut kepada atasan sesuai prosedur.', 'Menerima tanpa memberi tahu siapa pun.', 'Meminta imbalan tambahan.', 'Menyembunyikan undangan.', 'Mengajak rekan ikut agar tanggung jawab terbagi.'], 0, 'Konflik kepentingan perlu dikenali, diungkap, dan ditangani sesuai aturan.', [5, 1, 1, 2, 1]],
    ['Warga tidak membawa satu dokumen persyaratan.', ['Menjelaskan dokumen yang kurang dan pilihan langkah berikutnya sesuai ketentuan.', 'Menolak tanpa penjelasan.', 'Menyarankan membuat dokumen palsu.', 'Memproses dengan mengabaikan aturan.', 'Meminta warga memberi imbalan.'], 0, 'Pelayanan ramah memberi penjelasan dan alternatif yang sah tanpa melanggar persyaratan.', [5, 1, 1, 2, 1]],
    ['Tim mendapat tugas lintas unit dengan tanggung jawab yang belum jelas.', ['Mengusulkan penanggung jawab, keluaran, dan tenggat disepakati bersama.', 'Menunggu unit lain mulai.', 'Mengerjakan bagian yang sama berulang kali.', 'Menganggap tugas bukan tanggung jawab tim.', 'Menyerahkan seluruh tugas kepada pimpinan.'], 0, 'Kejelasan peran dan tujuan bersama mendukung jejaring kerja yang produktif.', [5, 2, 1, 1, 2]],
    ['Kamu perlu menyampaikan kesalahan rekan yang berdampak pada layanan.', ['Berbicara secara pribadi dengan fakta dan fokus pada perbaikan, lalu mengikuti jalur eskalasi bila perlu.', 'Menegurnya di depan warga.', 'Menyebarkan kesalahan melalui grup umum.', 'Menyembunyikan dampaknya.', 'Membalas dengan kesalahan serupa.'], 0, 'Umpan balik yang hormat dan berbasis fakta menjaga akuntabilitas sekaligus hubungan kerja.', [5, 1, 1, 2, 1]],
    ['Warga kesulitan menggunakan kanal layanan daring.', ['Memandu langkahnya atau menawarkan kanal bantuan resmi yang mudah diakses.', 'Mengatakan layanan hanya untuk yang paham teknologi.', 'Mengisi data sensitif memakai akun pribadi.', 'Menyuruhnya mencari tutorial sendiri.', 'Mengabaikan karena kanal daring tersedia.'], 0, 'Pelayanan digital tetap perlu aksesibilitas dan pendampingan yang aman.', [5, 1, 1, 2, 1]],
    ['Kamu mengetahui ada informasi keliru di papan pengumuman.', ['Memverifikasi dengan pemilik informasi dan segera memperbarui atau memberi penanda koreksi.', 'Membiarkannya hingga jadwal penggantian rutin.', 'Mencoret tanpa memastikan pengganti.', 'Menyalahkan petugas sebelumnya.', 'Memotret dan menyebarkannya tanpa koreksi.'], 0, 'Informasi layanan harus akurat; koreksi terverifikasi mencegah warga dirugikan.', [5, 1, 2, 2, 1]],
    ['Anggota tim mengusulkan cara kerja baru yang menghemat waktu.', ['Menguji dampak dan risikonya dalam skala sesuai kewenangan sebelum diterapkan lebih luas.', 'Langsung menerapkan tanpa mengecek dampak.', 'Menolak semua perubahan.', 'Menyebarkan usulan tanpa konteks.', 'Menunggu unit lain melakukannya.'], 0, 'Inovasi yang bertanggung jawab diuji dan dievaluasi sesuai kewenangan serta risiko.', [5, 2, 1, 1, 1]],
    ['Kamu harus memilih antara menyelesaikan cepat dan memeriksa kembali data penting.', ['Mengatur waktu untuk memeriksa bagian berisiko dan mengomunikasikan tenggat realistis.', 'Mengirim tanpa pemeriksaan.', 'Mengubah data yang meragukan.', 'Menunda tanpa memberi kabar.', 'Meminta orang lain bertanggung jawab atas hasilmu.'], 0, 'Ketelitian dan komunikasi risiko menjaga akurasi tanpa mengabaikan tenggat.', [5, 1, 1, 2, 1]],
    ['Rekan meminta kata sandi akun kerja karena akunnya terkunci.', ['Menolak berbagi kata sandi dan membantunya menggunakan pemulihan akun resmi.', 'Mengirim kata sandi melalui pesan.', 'Meminjamkan akun tanpa batas.', 'Menuliskan kata sandi di meja.', 'Membiarkan ia memakai akun warga.'], 0, 'Akses pribadi harus dijaga; gunakan proses pemulihan resmi.', [5, 1, 2, 1, 1]]
  ];
  tkpExtra.forEach(function (item) { tkp.push(q(item[0], item[1], item[2], item[3], item[4])); });
  tkp.push(q('Kamu diminta mengirim data bulanan sementara beberapa entri masih ganda.', ['Mengirim angka tanpa catatan agar tenggat terpenuhi.', 'Menghapus entri yang tampak ganda tanpa memeriksa.', 'Memeriksa sumber, menandai keterbatasan, dan menyampaikan hasil beserta waktu pembaruan.', 'Menunda tanpa memberi kabar.', 'Meminta rekan memilih angka yang akan dipakai.'], 2, 'Ketelitian dan akuntabilitas berarti memeriksa data serta menjelaskan batasan dan tindak lanjutnya.', [1, 2, 5, 1, 2]));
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
    attempts: {},
    mockAttempts: []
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
      return { tasks: saved.tasks, practices: merged, attempts: saved.attempts || {}, mockAttempts: saved.mockAttempts || [] };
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
let quizTimerId = null;
let cloudClient = null;
let cloudUser = null;
let cloudIsAdmin = false;
let cloudPracticeIds = [];
let cloudSaveTimer = null;
let isSignupMode = false;
const FULL_MOCK_SECONDS = 100 * 60;
const $ = function (selector, parent) { return (parent || document).querySelector(selector); };
const $$ = function (selector, parent) { return Array.from((parent || document).querySelectorAll(selector)); };
function saveData() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); }
  catch (error) { showToast('Penyimpanan perangkat penuh.'); }
  scheduleCloudSave();
}
function cloudConfigured() {
  const config = window.SUPABASE_CONFIG || {};
  return Boolean(config.url && config.anonKey && window.supabase && window.supabase.createClient);
}
function updateAccountUI() {
  $('#accountButtonLabel').textContent = cloudUser ? 'Tersinkron' : 'Evania';
  $('#accountButton').classList.toggle('account-connected', Boolean(cloudUser));
  $('#accountHelp').textContent = !cloudConfigured()
    ? 'Integrasi backend siap. Isi Project URL dan publishable key Supabase di supabase-config.js setelah membuat proyek.'
    : cloudUser ? 'Akun ' + cloudUser.email + ' tersambung. Progres belajar disimpan lintas perangkat.' : 'Masuk agar tugas dan hasil tryout bisa dibuka dari perangkat lain.';
  $('#accountTitle').textContent = cloudUser ? 'Akun belajar tersambung' : (isSignupMode ? 'Buat akun sinkronisasi' : 'Masuk ke akun Evania');
  $('#accountForm').hidden = Boolean(cloudUser) || !cloudConfigured();
  $('#toggleAuthMode').hidden = Boolean(cloudUser) || !cloudConfigured();
  $('#signOutButton').hidden = !cloudUser;
  $('#authSubmit').innerHTML = isSignupMode ? 'Buat akun <span>↗</span>' : 'Masuk <span>↗</span>';
}
function scheduleCloudSave() {
  if (!cloudClient || !cloudUser) return;
  clearTimeout(cloudSaveTimer);
  cloudSaveTimer = setTimeout(syncDataToCloud, 450);
}
async function syncDataToCloud() {
  if (!cloudClient || !cloudUser) return;
  const payload = { tasks: data.tasks, attempts: data.attempts, mockAttempts: data.mockAttempts || [] };
  const result = await cloudClient.from('study_state').upsert({ user_id: cloudUser.id, payload: payload, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
  if (result.error) showToast('Sinkronisasi gagal. Periksa koneksi akun.');
}
async function loadCloudData(user) {
  if (!cloudClient || !user) return;
  cloudUser = user;
  updateAccountUI();
  const adminResult = await cloudClient.from('app_admins').select('user_id').eq('user_id', user.id).maybeSingle();
  cloudIsAdmin = Boolean(adminResult.data && !adminResult.error);
  const stateResult = await cloudClient.from('study_state').select('payload').eq('user_id', user.id).maybeSingle();
  if (stateResult.data && stateResult.data.payload) {
    const payload = stateResult.data.payload;
    if (Array.isArray(payload.tasks)) data.tasks = payload.tasks;
    if (payload.attempts && typeof payload.attempts === 'object') data.attempts = payload.attempts;
    if (Array.isArray(payload.mockAttempts)) data.mockAttempts = payload.mockAttempts;
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
  } else if (!stateResult.error) {
    await syncDataToCloud();
  }
  await refreshCloudQuestions();
  updateAccountUI();
  renderAll();
}
async function refreshCloudQuestions() {
  if (!cloudClient) return;
  const result = await cloudClient.from('question_packs').select('id,category,title,description,source_url,source_label,questions').order('updated_at', { ascending: false });
  if (result.error) return;
  data.practices = data.practices.filter(function (practice) { return cloudPracticeIds.indexOf(practice.id) < 0; });
  cloudPracticeIds = [];
  (result.data || []).forEach(function (row) {
    const questions = Array.isArray(row.questions) ? row.questions : [];
    if (!questions.length) return;
    const practice = { id: row.id, category: row.category, title: row.title, description: row.description || 'Soal mingguan dari Evania.', source: row.source_url || PANRB_SOURCE, sourceLabel: row.source_label || 'Rujukan materi', questions: questions };
    cloudPracticeIds.push(practice.id);
    data.practices.unshift(practice);
  });
}
function initializeCloud() {
  updateAccountUI();
  if (!cloudConfigured()) return;
  const config = window.SUPABASE_CONFIG;
  cloudClient = window.supabase.createClient(config.url, config.anonKey);
  cloudClient.auth.getSession().then(function (result) {
    if (result.data && result.data.session) loadCloudData(result.data.session.user);
    else { cloudUser = null; cloudIsAdmin = false; refreshCloudQuestions().then(function () { updateAccountUI(); renderAll(); }); }
  });
  cloudClient.auth.onAuthStateChange(function (_event, session) {
    if (session && session.user) loadCloudData(session.user);
    else { cloudUser = null; cloudIsAdmin = false; updateAccountUI(); renderAll(); }
  });
}
function openAccount() {
  updateAccountUI();
  $('#accountBackdrop').classList.add('open');
  $('#accountBackdrop').setAttribute('aria-hidden', 'false');
}
function closeAccount() {
  $('#accountBackdrop').classList.remove('open');
  $('#accountBackdrop').setAttribute('aria-hidden', 'true');
}
function openQuestionEditor() {
  if (!cloudClient || !cloudUser || !cloudIsAdmin) return showToast('Masuk dengan akun pemilik untuk mengelola soal.');
  $('#questionForm').reset();
  $('#tkpScores').hidden = true;
  $('#questionBackdrop').classList.add('open');
  $('#questionBackdrop').setAttribute('aria-hidden', 'false');
}
function closeQuestionEditor() {
  $('#questionBackdrop').classList.remove('open');
  $('#questionBackdrop').setAttribute('aria-hidden', 'true');
}
async function saveQuestion(event) {
  event.preventDefault();
  if (!cloudClient || !cloudUser || !cloudIsAdmin) return showToast('Akses pemilik diperlukan untuk menyimpan soal.');
  const values = new FormData(event.currentTarget);
  const category = String(values.get('category'));
  const options = ['A', 'B', 'C', 'D', 'E'].map(function (letter) { return String(values.get('option' + letter) || '').trim(); }).filter(Boolean);
  const correct = Number(values.get('correct'));
  if (correct >= options.length) return showToast('Isi pilihan jawaban yang ditandai sebagai benar.');
  const item = { question: String(values.get('question')).trim(), options: options, correct: correct, explanation: String(values.get('explanation')).trim() };
  if (category === 'TKP') {
    if (options.length !== 5) return showToast('Soal TKP harus memiliki lima pilihan.');
    item.scores = ['A', 'B', 'C', 'D', 'E'].map(function (letter) { return Number(values.get('score' + letter)); });
    item.correct = item.scores.indexOf(Math.max.apply(null, item.scores));
  }
  const row = { id: makeId('evania-' + category.toLowerCase()), category: category, title: String(values.get('title')).trim(), description: 'Latihan mingguan yang ditambahkan Evania.', source_url: String(values.get('source')).trim(), source_label: String(values.get('sourceLabel')).trim(), questions: [item], published: true, created_by: cloudUser.id };
  const result = await cloudClient.from('question_packs').insert(row);
  if (result.error) return showToast('Soal belum tersimpan. Periksa akses pemilik dan sumbernya.');
  closeQuestionEditor();
  await refreshCloudQuestions();
  renderAll();
  showToast('Soal baru sudah masuk ke bank latihan.');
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
  $('#questionAccessNote').textContent = cloudIsAdmin ? 'Kamu masuk sebagai pemilik. Soal yang disimpan akan tersedia untuk semua peserta.' : (cloudClient ? 'Penambahan soal hanya tersedia untuk akun pemilik.' : 'Soal dikelola pemilik; aktifkan sinkronisasi akun untuk mengelola bank soal.');
  $('#addQuestionButton').hidden = !(cloudClient && cloudUser && cloudIsAdmin);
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
  $('#progressStorageText').textContent = cloudUser ? 'Tersinkron ke akun ' + cloudUser.email + ' di perangkat lain.' : 'Progres tersimpan di perangkat ini. Masuk akun untuk sinkronisasi lintas perangkat.';
  renderAttemptHistory();
}
function renderAttemptHistory() {
  const attempts = [];
  (data.mockAttempts || []).forEach(function (attempt) { attempts.push(attempt); });
  Object.keys(data.attempts || {}).forEach(function (id) {
    const attempt = data.attempts[id];
    if (attempt && Array.isArray(attempt.answers)) attempts.push(Object.assign({ id: id, fullMock: false }, attempt));
  });
  attempts.sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); });
  if (!attempts.length) {
    $('#attemptHistory').innerHTML = '<p class="report-empty">Belum ada hasil tersimpan. Selesaikan latihan atau tryout untuk melihat skor dan pembahasan.</p>';
    return;
  }
  $('#attemptHistory').innerHTML = attempts.slice(0, 8).map(function (attempt) {
    const date = attempt.date ? formatDate(new Date(attempt.date), { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Tanggal tidak tersedia';
    const label = attempt.fullMock ? 'Tryout SKD · ' + (attempt.total || 110) + ' soal' : (data.practices.find(function (p) { return p.id === attempt.id; }) || {}).title || 'Latihan';
    const breakdown = attempt.breakdown ? ['TWK', 'TIU', 'TKP'].map(function (category) { const part = attempt.breakdown[category] || { score: 0 }; return category + ' ' + part.score; }).join(' · ') : '';
    const mistakes = (attempt.answers || []).filter(function (answer) { return !answer.isBest; });
    const cards = mistakes.length ? '<details class="mistake-review"><summary>Lihat ' + mistakes.length + ' pembahasan yang perlu diulang</summary>' + mistakes.map(function (answer, index) {
      const chosen = answer.chosen === null || answer.chosen === undefined ? 'Belum dijawab' : String.fromCharCode(65 + answer.chosen) + '. ' + answer.options[answer.chosen];
      const best = String.fromCharCode(65 + answer.bestIndex) + '. ' + answer.options[answer.bestIndex];
      return '<article class="mistake-card"><span class="mistake-kicker">' + escapeHtml(answer.category || '') + ' · SOAL ' + (answer.questionNo || index + 1) + '</span><strong>' + escapeHtml(answer.question) + '</strong><p><b>Jawabanmu:</b> ' + escapeHtml(chosen) + '</p><p><b>Jawaban terbaik:</b> ' + escapeHtml(best) + '</p><small>' + escapeHtml(answer.explanation || '') + '</small></article>';
    }).join('') + '</details>' : '<p class="all-correct-note">Semua jawaban mendapat nilai terbaik. Mantap!</p>';
    return '<article class="attempt-card"><div class="attempt-card-head"><div><span class="attempt-kind">' + (attempt.fullMock ? 'SIMULASI PENUH' : 'LATIHAN') + '</span><h3>' + escapeHtml(label) + '</h3><small>' + escapeHtml(date) + '</small></div><strong>' + attempt.score + '<span> / ' + attempt.maxScore + '</span></strong></div>' + (breakdown ? '<p class="attempt-breakdown">' + escapeHtml(breakdown) + '</p>' : '') + cards + '</article>';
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
function openTaskEditor() {
  const form = $('#contentForm');
  form.reset();
  $('#modalBackdrop').classList.add('open');
  $('#modalBackdrop').setAttribute('aria-hidden', 'false');
  setTimeout(function () { $('input[name="title"]', form).focus(); }, 30);
}
function closeEditor() {
  $('#modalBackdrop').classList.remove('open');
  $('#modalBackdrop').setAttribute('aria-hidden', 'true');
}
function makeId(prefix) {
  return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
}
function saveContent(event) {
  event.preventDefault();
  const values = new FormData(event.currentTarget);
  const title = String(values.get('title') || '').trim();
  const description = String(values.get('description') || '').trim();
  data.tasks.unshift({ id: makeId('task'), title: title, description: description || 'Tugas belajar', due: String(values.get('due') || ''), done: false });
  showPage('tugas');
  showToast('Langkah kecilmu berhasil disimpan.');
  saveData();
  renderAll();
  closeEditor();
}
function openQuiz(id) {
  const practice = data.practices.find(function (item) { return item.id === id; });
  if (!practice || !practice.questions.length) return showToast('Paket ini belum memiliki soal.');
  currentQuiz = { practice: practice, index: 0, score: 0, best: 0, answers: [], fullMock: false };
  selectedAnswer = null;
  $('#quizTitle').textContent = practice.title;
  $('#quizKicker').textContent = 'LATIHAN ' + practice.category + ' · ' + practice.questions.length + ' SOAL';
  $('#quizTimer').hidden = true;
  $('#quizSource').href = practice.source || PANRB_SOURCE;
  $('#quizSource').textContent = 'Rujukan: ' + (practice.sourceLabel || 'kompetensi SKD') + ' ↗';
  showQuestion();
  $('#quizBackdrop').classList.add('open');
  $('#quizBackdrop').setAttribute('aria-hidden', 'false');
}
function openFullMock() {
  const byCategory = {};
  ['TWK', 'TIU', 'TKP'].forEach(function (category) {
    byCategory[category] = data.practices.filter(function (practice) { return practice.category === category && practice.id.indexOf('practice-') === 0; }).reduce(function (all, practice) { return all.concat(practice.questions); }, []);
  });
  if (byCategory.TWK.length < 30 || byCategory.TIU.length < 35 || byCategory.TKP.length < 45) return showToast('Bank belum lengkap untuk tryout penuh.');
  const questions = byCategory.TWK.slice(0, 30).map(function (item) { return Object.assign({ category: 'TWK' }, item); })
    .concat(byCategory.TIU.slice(0, 35).map(function (item) { return Object.assign({ category: 'TIU' }, item); }))
    .concat(byCategory.TKP.slice(0, 45).map(function (item) { return Object.assign({ category: 'TKP' }, item); }));
  const practice = { id: 'full-mock', category: 'SKD', title: 'Tryout penuh SKD', description: 'Simulasi 110 soal sesuai komposisi resmi.', source: PANRB_SOURCE, sourceLabel: 'KepmenPANRB 674/2026', questions: questions };
  currentQuiz = { practice: practice, index: 0, score: 0, best: 0, answers: [], fullMock: true, remainingSeconds: FULL_MOCK_SECONDS, deadline: Date.now() + FULL_MOCK_SECONDS * 1000, startedAt: new Date().toISOString() };
  selectedAnswer = null;
  $('#quizTitle').textContent = practice.title;
  $('#quizTimer').hidden = false;
  updateQuizTimer();
  if (quizTimerId) clearInterval(quizTimerId);
  quizTimerId = setInterval(function () {
    if (!currentQuiz || !currentQuiz.fullMock) return clearInterval(quizTimerId);
    currentQuiz.remainingSeconds = Math.max(0, Math.ceil((currentQuiz.deadline - Date.now()) / 1000));
    updateQuizTimer();
    if (currentQuiz.remainingSeconds <= 0) finishQuiz(true);
  }, 1000);
  $('#quizSource').href = practice.source;
  $('#quizSource').textContent = 'Rujukan resmi: ' + practice.sourceLabel + ' ↗';
  showQuestion();
  $('#quizBackdrop').classList.add('open');
  $('#quizBackdrop').setAttribute('aria-hidden', 'false');
}
function updateQuizTimer() {
  if (!currentQuiz || !currentQuiz.fullMock) return;
  currentQuiz.remainingSeconds = Math.max(0, Math.ceil((currentQuiz.deadline - Date.now()) / 1000));
  const seconds = currentQuiz.remainingSeconds;
  $('#quizTimer').textContent = String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
  $('#quizTimer').classList.toggle('timer-low', seconds <= 300);
}
function showQuestion() {
  if (!currentQuiz) return;
  const practice = currentQuiz.practice;
  const item = practice.questions[currentQuiz.index];
  const category = item.category || practice.category;
  selectedAnswer = null;
  const number = currentQuiz.index + 1;
  const percent = Math.round((number - 1) / practice.questions.length * 100);
  $('#quizProgressText').textContent = 'Soal ' + number + ' dari ' + practice.questions.length;
  $('#quizProgressPercent').textContent = percent + '%';
  $('#quizProgressBar').style.width = percent + '%';
  $('#quizKicker').textContent = currentQuiz.fullMock ? 'TRYOUT PENUH · BAGIAN ' + category : 'LATIHAN ' + category + ' · ' + practice.questions.length + ' SOAL';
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
  if (quizTimerId) clearInterval(quizTimerId);
  quizTimerId = null;
  $('#quizBackdrop').classList.remove('open');
  $('#quizBackdrop').setAttribute('aria-hidden', 'true');
  currentQuiz = null;
}
function submitQuiz() {
  if (!currentQuiz || selectedAnswer === null) return;
  const practice = currentQuiz.practice;
  const item = practice.questions[currentQuiz.index];
  const category = item.category || practice.category;
  const isTKP = category === 'TKP' && Array.isArray(item.scores);
  const best = isTKP ? Math.max.apply(null, item.scores) : 5;
  const score = isTKP ? Number(item.scores[selectedAnswer]) : (selectedAnswer === Number(item.correct) ? 5 : 0);
  const bestIndex = isTKP ? item.scores.indexOf(best) : Number(item.correct);
  currentQuiz.score += score;
  if (score === best) currentQuiz.best += 1;
  currentQuiz.answers.push({ category: category, questionNo: currentQuiz.index + 1, question: item.question, options: item.options.slice(), chosen: selectedAnswer, bestIndex: bestIndex, score: score, maxScore: best, isBest: selectedAnswer === bestIndex, explanation: item.explanation || '' });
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
function finishQuiz(timedOut) {
  if (!currentQuiz) return;
  const pack = currentQuiz.practice;
  const max = pack.questions.length * 5;
  if (currentQuiz.fullMock && timedOut) {
    pack.questions.forEach(function (unanswered, questionIndex) {
      const category = unanswered.category;
      if (currentQuiz.answers.some(function (answer) { return answer.question === unanswered.question && answer.category === category; })) return;
      const bestIndex = Array.isArray(unanswered.scores) ? unanswered.scores.indexOf(Math.max.apply(null, unanswered.scores)) : Number(unanswered.correct);
      currentQuiz.answers.push({ category: category, questionNo: questionIndex + 1, question: unanswered.question, options: unanswered.options.slice(), chosen: null, bestIndex: bestIndex, score: 0, maxScore: 5, isBest: false, explanation: unanswered.explanation || '' });
    });
  }
  const breakdown = { TWK: { score: 0, maxScore: 150 }, TIU: { score: 0, maxScore: 175 }, TKP: { score: 0, maxScore: 225 } };
  currentQuiz.answers.forEach(function (answer) { if (breakdown[answer.category]) breakdown[answer.category].score += answer.score; });
  const attempt = { score: currentQuiz.score, maxScore: max, best: currentQuiz.best, total: pack.questions.length, date: new Date().toISOString(), answers: currentQuiz.answers.slice(), fullMock: currentQuiz.fullMock, breakdown: currentQuiz.fullMock ? breakdown : undefined, elapsedSeconds: currentQuiz.fullMock ? FULL_MOCK_SECONDS - Math.max(0, currentQuiz.remainingSeconds) : undefined };
  const wasFullMock = currentQuiz.fullMock;
  if (wasFullMock) data.mockAttempts = (data.mockAttempts || []).concat([attempt]).slice(-12);
  else data.attempts[pack.id] = attempt;
  saveData();
  renderAll();
  closeQuiz();
  if (wasFullMock) showPage('progres');
  showToast(wasFullMock ? 'Tryout selesai. Hasil dan pembahasan tersimpan.' : 'Latihan selesai. Progresmu sudah tersimpan.');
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
  if (event.target.closest('#startFullMock')) openFullMock();
  if (event.target.closest('#accountButton')) openAccount();
  if (event.target.closest('#closeAccount') || event.target === $('#accountBackdrop')) closeAccount();
  if (event.target.closest('#toggleAuthMode')) {
    isSignupMode = !isSignupMode;
    updateAccountUI();
    $('#toggleAuthMode').textContent = isSignupMode ? 'Sudah punya akun? Masuk' : 'Buat akun';
  }
  if (event.target.closest('#signOutButton') && cloudClient) cloudClient.auth.signOut().then(function () { closeAccount(); showToast('Akun sudah keluar.'); });
  if (event.target.closest('#addQuestionButton')) openQuestionEditor();
  if (event.target.closest('#closeQuestion, #cancelQuestion') || event.target === $('#questionBackdrop')) closeQuestionEditor();
  const checkButton = event.target.closest('[data-task-check]');
  if (checkButton) {
    const task = data.tasks.find(function (item) { return item.id === checkButton.dataset.taskCheck; });
    if (task) { task.done = !task.done; saveData(); renderAll(); }
  }
  if (event.target.closest('#addTaskInline, #addTaskPageButton')) openTaskEditor();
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
$('#accountForm').addEventListener('submit', async function (event) {
  event.preventDefault();
  if (!cloudClient) return showToast('Isi konfigurasi Supabase terlebih dahulu.');
  const values = new FormData(event.currentTarget);
  const email = String(values.get('email') || '').trim();
  const password = String(values.get('password') || '');
  const result = isSignupMode
    ? await cloudClient.auth.signUp({ email: email, password: password })
    : await cloudClient.auth.signInWithPassword({ email: email, password: password });
  if (result.error) return showToast(isSignupMode ? 'Akun belum berhasil dibuat. Periksa email dan kata sandi.' : 'Email atau kata sandi belum cocok.');
  if (isSignupMode && !(result.data && result.data.session)) {
    showToast('Cek email untuk konfirmasi akun, lalu masuk kembali.');
    isSignupMode = false;
    updateAccountUI();
    return;
  }
  if (result.data && result.data.user) await loadCloudData(result.data.user);
  closeAccount();
  showToast('Akun tersambung. Progres mulai disinkronkan.');
});
$('#questionForm').addEventListener('submit', saveQuestion);
$('#questionForm select[name="category"]').addEventListener('change', function (event) { $('#tkpScores').hidden = event.target.value !== 'TKP'; });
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
    closeAccount();
    closeQuestionEditor();
    if (currentQuiz) closeQuiz();
    $('.main-nav').classList.remove('mobile-open');
    $('#menuToggle').setAttribute('aria-expanded', 'false');
  }
});
renderAll();
saveData();
initializeCloud();
