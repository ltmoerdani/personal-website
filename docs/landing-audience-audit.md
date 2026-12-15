# Evaluasi Landing Page: Pemahaman Audiens & Value Proposition

Tanggal: 15 Desember 2026 · Branch: `feat/landing-redline` (sudah di-merge ke `main`, commit `6bf09b6`)

Dokumen ini mencatat evaluasi copy landing page dari sudut pandang pengunjung awam, perubahan yang sudah diterapkan, dan pertanyaan untuk menguji hasilnya ke orang sungguhan.

> **Catatan metode.** Skor dan simulasi persona di sini adalah **evaluasi heuristik**, bukan hasil uji pengguna. Simulasi dilakukan oleh reviewer "mata segar" (subagent tanpa konteks sebelumnya) dan oleh saya. Setiap klaim di copy baru sudah dicek terhadap sumber di repo oleh subagent terpisah. Klaim yang tidak punya sumber dilunakkan atau ditandai di bagian 7.

---

## 1. Diagnosis utama

Halaman lama ditulis untuk sesama praktisi produk. README mencatat ini sebagai keputusan yang disengaja: hero dibuat untuk *"makes the wrong reader leave"*. Hasilnya:

| Pertanyaan pengunjung | Halaman lama | Halaman baru |
|---|---|---|
| Siapa dia? | Nama ada di nav dan caption foto. "Fractional CPO" tidak dijelaskan. | Lead hero: "Saya Oci Moerdani, kepala produk paruh waktu (Fractional CPO) di Jakarta." |
| Apa yang dia kerjakan? | Tersirat ("keputusan produk"). | Judul hero: membangun aplikasi yang **dibutuhkan** bisnis, bukan sekadar yang diinginkan. |
| Apa yang ditawarkan? | "Tiga cara masuk", berupa *peran*: Fractional CPO, Builder, Konsultan founder. | "Tiga cara bekerja sama", masing-masing dengan "Untuk siapa" dan "apa yang saya lakukan". |
| Masalah apa yang bisa dibantu? | **Tidak ada.** Halaman membahas kegagalan produk secara abstrak. | Section baru: "Ada yang terdengar seperti bisnis Anda?" berisi 5 masalah dalam kalimat klien. |
| Kenapa dia? | Angka dan rekam jejak kuat, tapi tidak dihubungkan ke masalah pembaca. | Setiap masalah punya baris "Pernah dikerjakan" dengan bukti dan tautan studi kasus. |
| Langkah berikutnya? | Email, tanpa penjelasan apa yang terjadi setelahnya. | Penutup: 3 langkah (kirim email, saya balas lalu atur panggilan singkat, saya sampaikan langkah pertama). |

Kesimpulan: halaman lama lolos uji "orang ini pintar", tapi gagal uji "orang ini bisa membantu saya". Masalahnya bukan kurang konten. Bukti sudah ada, tapi tidak pernah dijembatani ke masalah calon klien.

---

## 2. Simulasi persona (heuristik)

| Persona | Sebelum | Sesudah | Yang masih kurang |
|---|---|---|---|
| Orang awam | Menangkap "orang digital, 20 tahun". Tidak tahu jasanya apa. | Paham: membantu bisnis membuat aplikasi yang benar-benar dibutuhkan. | — |
| Lansia, literasi digital rendah (membaca ID) | "Fractional CPO", "engineering", "revenue", "SaaS", "roadmap" menghentikan bacaan. | Bisa mengenali masalah "data stok berantakan" dan "masih pakai kertas". | Hanya ada email, tidak ada WhatsApp atau telepon. Harga tidak disebut. |
| Pemilik bisnis non-teknis | Tidak bisa memetakan masalahnya ke penawaran. | Menemukan masalahnya di section Help, lalu langsung melihat contoh nyata. | Biaya dan durasi kerja sama tidak ada. |
| Pengambil keputusan non-teknis | "Words a CFO would sign off on" menarik tapi abstrak. | "Tujuan yang disetujui pemegang anggaran" dan "menyepakati secara tertulis seperti apa hasil yang disebut selesai". | Bentuk keterlibatan CPO (hari per minggu) tidak disebut. |
| Calon klien yang belum tahu solusinya | Tidak ada pintu masuk. | Catatan pinggir: "Anda tidak perlu tahu istilah teknis… mulai saja dari apa yang sedang bermasalah." CTA "Ceritakan saja". | — |
| Profesional sejenis | Paham dan terkesan. | Tetap paham. Istilah "Fractional CPO" masih muncul di lead, Practice, dan footer. Prinsip kerja dan studi kasus tetap ada. | Definisi metrik Plaza (40%, +35%) tidak ada. |

---

## 3. Temuan per section dan perubahannya

Format: **Lama** → **Masalah** → **Baru** → **Alasan dan dampak**.

### 3.1 Hero
- **Lama (EN):** "Most product failures aren't ~~engineering~~ clarity problems." Lead: "Fractional CPO and co-founder of Reka Cipta Digital… learning the hard way which product decisions actually hold up."
- **Masalah:** Ini sebuah *opini*, bukan tawaran. Orang awam tidak tahu apa itu "product", "engineering", atau "Fractional CPO". Lead berbicara tentang perjalanan saya, bukan tentang pembaca.
- **Salah paham yang mungkin terjadi:** "Dia penulis atau pembicara soal kegagalan startup?"
- **Baru (EN):** "I help businesses / build the software / they ~~want~~ ‸need." Lead: "I'm Oci Moerdani, a part-time head of product (Fractional CPO) in Jakarta. Bring me a business problem; no technical words needed. I work out what has to be built, plan it in the right order, and lead the team until it runs."
- **Baru (ID):** "Saya bantu bisnis / membangun aplikasi / yang ~~keren~~ ‸berguna." (Iterasi 2. Versi pertama, "Aplikasi yang / bisnis Anda / ~~inginkan~~ ‸butuhkan.", dinilai ambigu karena tidak punya subjek dan kata kerja. Pasangan "diinginkan → dibutuhkan" butuh 9,98em, sedangkan batas kolom 9,07em, sehingga melipat ke baris keempat.) Lead: "Saya Oci Moerdani, kepala produk paruh waktu (Fractional CPO) di Jakarta. Ceritakan masalah bisnisnya, tidak perlu bahasa teknis. Saya tentukan apa yang perlu dibangun, susun urutannya dengan benar, dan pimpin timnya sampai berjalan."
- **CTA:** "Start a conversation" → "Tell me about your problem" / "Ceritakan masalah Anda". "See the work" → "See what I can help with" / "Lihat yang bisa saya bantu" (menuju section masalah).
- **Alasan:** Efek pensil biru, ciri visual situs ini, tetap dipakai. Coretannya sekarang menyampaikan inti layanan dengan satu kata yang dipahami semua orang (ingin → butuh). Gagasan "kejelasan sebelum membangun" tetap ada. Judul ID diukur di browser: versi panjang melipat jadi 5 baris dan mendorong CTA keluar layar pertama, versi baru muat 3 baris.

### 3.2 Ledger (angka)
- **Masalah:** Label berasumsi pembaca kenal produknya, misalnya "installs of OpenCode for Copilot Chat" dan "live catalogue".
- **Baru:** "products in the PRO Archery system I lead", "active users on MyArchery.id, the archery event app", "installs of my free tool for programmers, rated 5.0", "continents where my clients are".
- **Dampak:** Angka yang sama, tapi sekarang setiap angka menjelaskan dirinya sendiri.

### 3.3 Section baru: "Ada yang terdengar seperti bisnis Anda?" (`#help`)
Ini perubahan struktural terbesar. Formatnya **Masalah (kalimat klien) → Yang saya lakukan → Pernah dikerjakan (bukti dan tautan)**.

| Masalah pelanggan | Solusi | Manfaat dan hasil | Bukti |
|---|---|---|---|
| Data stok tercatat di banyak tempat, tidak ada yang yakin angkanya benar | Satu sistem: stok dulu, lalu penjualan di toko-toko, lalu toko online | Semua orang bekerja dengan angka yang sama | PRO Archery: 700+ produk dalam satu data stok yang dipakai kasir; toko online sedang uji coba |
| Acara masih pakai kertas, spreadsheet, dan pengecekan manual | Langkah manual dijadikan satu aplikasi untuk hari-H | Pekerjaan berhari-hari jadi hitungan menit | MyArchery.id: dulu mencocokkan 200 nama dengan screenshot transfer; kini sertifikat, ID card, dan laporan selesai dalam 15 menit |
| Tim menghabiskan berjam-jam untuk pekerjaan berulang | Langkah berulang diserahkan ke software | Waktu tim untuk pekerjaan yang butuh manusia | CampaignForge: satu paket kampanye dari ±5 jam jadi 2,5 jam |
| Punya ide aplikasi, tidak tahu mulai dari mana atau apakah sepadan | Masalah ditulis dalam satu kalimat, uji versi terkecil dulu | Tahu idenya jalan sebelum membayar pembangunan penuh | Buku validasi ide bisnis 7 hari |
| Sudah bayar developer, hasilnya bukan yang dibutuhkan | Masuk sebagai kepala produk paruh waktu: prioritas, definisi "selesai" tertulis, memimpin developer | Arah yang jelas | Plaza Digital Solusi: pemakai +40%, versi baru dalam separuh waktu |

### 3.4 Work (karya)
- **Masalah:** Judul menjanjikan "semuanya berangkat dari masalah bisnis", tapi masalahnya tidak pernah disebut. Deskripsi penuh jargon: "self-hostable landing pages", "frontier AI models… Agent Mode", "Revenue Navigation… Vertex AI on Cloud Run", "WhatsApp-native SaaS", "Multi-store transactions", "Warehouse-to-storefront UX".
- **Baru:** Setiap entri dibuka dengan *untuk siapa* dan *masalah apa*. Contoh:
  - PRO Archery: "PRO Archery menjual perlengkapan panahan di toko-tokonya… Saat saya masuk, belum ada yang memimpin sisi produk dan data stoknya berantakan. Kami membenahinya dalam empat tahap…"
  - Tahapan: Data stok di satu tempat → Penjualan di semua toko → Gudang tersambung ke toko online → Toko online untuk pembeli.
  - OpenCode: "Add-on gratis untuk programmer…"
  - Novaliners: "Membantu pemilik usaha memutuskan langkah berikutnya untuk menaikkan penjualan…"
- **Teknologi tetap ada**, tapi pindah ke baris meta kecil, misalnya Meta/Vercel/Brevo, Gemini, GitHub Copilot Chat. Ini *progressive disclosure*: pembaca awam membaca manfaat, pembaca teknis tetap menemukan bukti kompetensi.

### 3.5 Practice → "Tiga cara bekerja sama dengan saya" (dipindah ke setelah Work)
- **Lama:** "Tiga cara masuk." Ketiganya berupa peran (Fractional CPO / Builder / Konsultan founder). Deskripsinya dibuka dengan penyangkalan ("bukan sekadar ngasih saran dari slide deck") atau daftar nama produk.
- **Baru:** Kepala produk paruh waktu *(Fractional CPO)* · Dirancang dan dibangun · Sesi untuk founder. Setiap baris dibuka dengan "Untuk …" (siapa yang cocok), lalu apa yang saya lakukan, lalu bukti.
- **Urutan baru:** Masalah → Bukti karya → Penawaran. Pembaca baru melihat cara bekerja sama setelah percaya pada buktinya.

### 3.6 Method (cara kerja)
- "Forcing clarity before the money and the building start" → "Agree on what the business needs before any money goes into building" / "Sepakati dulu apa yang dibutuhkan bisnis, sebelum uang keluar untuk membangun."
- "Words a CFO would sign off on" → "Goals the person paying would approve" / "Tujuan yang disetujui pemegang anggaran".
- "Consumer platform first → Inventory first" → "Online shop first → Stock records first" / "Toko online dulu → Data stok dulu".
- Prinsip pertama ditutup dengan manfaatnya bagi klien: "Inilah yang menjaga Anda dari membayar untuk hal yang salah."

### 3.7 Journey, Proof, Record
- **Journey:** "RCD" ditulis lengkap. Jargon diganti: "product-market fit" → "apa yang mau dibayar pelanggan"; "build cycles halved" → "versi baru selesai dalam separuh waktu"; "small bets" → "percobaan kecil".
- **Proof:** Intro lama ("Yang belum bisa saya janjikan: apakah pendekatan ini bisa diskalakan…") jujur, tapi membingungkan pembaca awam dan melemahkan kepercayaan tepat di section bukti. Diganti dengan konteks yang jelas: siapa yang memberi ulasan, untuk jasa apa, dan apa yang mereka sebut.
- **Record:** "roster", "submission", "pre-accelerator", "Wakabid", dan "shortlist finale" diterjemahkan ke bahasa biasa.

### 3.8 Closing (kontak)
- **Lama:** "Kalau keputusan produk dan hasil bisnis Anda sudah mulai meleset, dan belum ada yang berani bilang terus terang, saya terbuka untuk obrolan itu." Kalimat ini panjang dan abstrak. Pembaca harus mendiagnosis dirinya sendiri dengan istilah produk.
- **Baru:** "Ceritakan apa yang belum berjalan. Saya akan bilang *terus terang* apakah saya bisa membantu, dan dari mana saya akan mulai." Ditambah 3 langkah bernomor tentang apa yang terjadi setelah mengirim email.
- **Dampak:** Mengurangi rasa takut "harus tahu harus bilang apa" sebelum menghubungi.

### 3.9 Navigasi dan meta
- Nav: Karya · Cara kerja · Perjalanan · Kontak → **Yang saya bantu** · Karya · **Layanan** · Cara kerja · Tulisan · Kontak. "Perjalanan" dikeluarkan dari nav (tetap ada di halaman) agar nav tidak terlalu padat. (Status iterasi 1. Iterasi 2 mengganti "Layanan" dengan "Kerja sama", dan iterasi 3 memindahkannya ke tombol di ujung kanan; lihat bagian 9.)
- Title: "Fractional CPO & co-founder…" → "Oci Moerdani · Kepala produk paruh waktu (Fractional CPO), Jakarta". Deskripsi meta berfokus pada manfaat.

---

## 4. Skor heuristik (0–100)

| Kriteria | Sebelum | Sesudah | Catatan |
|---|---|---|---|
| Audience comprehension | 38 | 78 | Hero dan section masalah bisa dibaca orang awam |
| Message clarity | 50 | 82 | Satu pesan inti: aplikasi yang dibutuhkan, bukan diinginkan |
| Value proposition clarity | 30 | 80 | Siapa, untuk siapa, dan hasil apa sekarang tertulis eksplisit |
| Problem–solution relevance | 25 | 82 | 5 masalah, masing-masing dengan solusi dan bukti |
| Benefit clarity | 30 | 76 | Manfaat ditulis per masalah. Hasil kuantitatif hanya tersedia untuk sebagian |
| Offer clarity | 35 | 78 | 3 penawaran dengan "Untuk siapa". Harga dan durasi belum ada |
| Cognitive load | 55 | 72 | Jargon turun drastis. Halaman bertambah satu section |
| Trust & credibility | 72 | 80 | Bukti dihubungkan ke masalah. Klaim dilunakkan sesuai sumber |
| CTA clarity | 55 | 82 | CTA menyebut tindakan, dan ada 3 langkah setelah klik |
| Conversion readiness | 35 | 70 | Iterasi 2: WhatsApp ditambahkan; halaman /work-with-me menjelaskan 4 cara kerja sama (tanpa harga, sesuai keputusan pemilik) |

---

## 5. Uji lima detik (simulasi)

| Pertanyaan | Sebelum | Sesudah |
|---|---|---|
| Siapa orang ini? | Seseorang soal "produk" | Oci Moerdani, kepala produk paruh waktu di Jakarta |
| Apa yang dia tawarkan? | Tidak jelas | Membantu bisnis membuat aplikasi yang benar-benar dibutuhkan |
| Bagaimana dia bisa membantu saya? | Tidak terjawab | "Ceritakan masalah bisnisnya, tidak perlu bahasa teknis" ditambah tombol "Ceritakan masalah Anda" |

---

## 6. Pertanyaan untuk menguji ke orang sungguhan

Tunjukkan halaman ke 5 orang non-teknis, misalnya orang tua, pemilik warung atau toko, dan teman dari bidang lain. Jangan menjelaskan apa pun sebelumnya.

**Uji 5 detik** (tunjukkan hero 5 detik, lalu tutup):
1. Orang ini kerjanya apa?
2. Kalau Anda punya usaha, kira-kira dia bisa bantu apa?
3. Kalau mau menghubungi dia, apa yang akan Anda klik?

**Setelah membaca bebas 2 menit:**
4. Ceritakan dengan kata-kata Anda sendiri apa yang dia tawarkan.
5. Ada masalah di halaman ini yang mirip dengan masalah Anda atau orang yang Anda kenal? Yang mana?
6. Ada kata atau kalimat yang tidak Anda mengerti? Tolong tunjuk.
7. Apa yang membuat Anda percaya, atau tidak percaya, pada orang ini?
8. Apa yang menahan Anda untuk menghubunginya sekarang?
9. Menurut Anda, apa yang terjadi setelah Anda mengirim email?

**Tanda lulus:** minimal 4 dari 5 orang bisa menjawab no. 1, 2, 4, dan 9 dengan benar tanpa bantuan.

---

## 7. Perlu keputusan pemilik

Saya tidak mengarang data untuk mengisi celah ini. Semua perlu konfirmasi atau data dari Anda:

1. ~~**Janji di penutup**~~. **Diputuskan (15 Des 2026):** pemilik akan membalas secara personal. Copy: "Saya balas sendiri, lalu kita atur panggilan singkat."
2. ~~**Kanal kontak**~~. **Diputuskan (15 Des 2026):** WhatsApp +62 816 108 641 ditambahkan di penutup dengan pesan pembuka yang sudah terisi (`lib/contact.ts`).
3. **Harga dan durasi:** belum ada kisaran apa pun. Bahkan "mulai dari …" atau "biasanya 2–4 sesi" akan membantu pembaca memutuskan.
4. **Klaim lama tanpa sumber di repo** (tidak saya tambahkan, tapi masih tampil):
   - "mayoritas klub panahan Indonesia" (sumber hanya menyebut 550 klub, tanpa total nasional);
   - angka Plaza (+40% pemakai, separuh waktu, +35% pengguna aktif);
   - "klien di tiga benua".
   Sebaiknya siapkan sumbernya atau lunakkan kalimatnya.
5. **Keputusan positioning lama:** README masih menyebut hero bertugas "menyaring pembaca yang salah". Evaluasi ini mengubah arahnya menjadi "bisa dipahami semua orang, lalu menyaring lewat section masalah dan penawaran". Mohon konfirmasi, lalu README perlu diperbarui.

---

## 8. Iterasi 2 (15 Desember 2026)

- **Hero ID:** "Saya bantu bisnis / membangun aplikasi / yang ~~keren~~ ‸berguna." Kalimatnya sekarang lengkap dengan subjek dan kata kerja, dan tetap muat 3 baris.
- **WhatsApp:** +62 816 108 641 ditambahkan di penutup, dengan pesan pembuka yang sudah terisi.
- **Halaman baru `/work-with-me`:** atas keputusan pemilik, empat cara kerja sama ditampilkan tanpa harga dan durasi:
  - sesi diagnosis (titik awal);
  - sesi untuk founder;
  - kepala produk paruh waktu (Fractional CPO);
  - dirancang dan dibangun.

  Pembaca memilih lewat situasinya ("Mana yang cocok?"). Setiap cara berisi untuk siapa, yang saya lakukan, yang Anda dapat, bentuk, contoh pekerjaan, serta tombol WhatsApp dan email. Halaman juga memuat 4 langkah memulai dan FAQ.
- **Navigasi:** "Layanan" diganti tautan ke halaman "Kerja sama". Tautan section sekarang tetap berfungsi dari halaman lain, dan tombol bahasa tidak lagi kembali ke beranda.
- **Cek fakta halaman baru:** CampaignForge dihapus dari bukti pekerjaan klien karena hanya prototipe untuk *build challenge*. Kalimat "sebelum membangun apa pun" dikoreksi menjadi "sebelum membangun toko online".
- **Janji proses yang perlu dikonfirmasi pemilik:** "Kita sepakati cakupan dan harganya sebelum pekerjaan dimulai."

## 9. Iterasi 3 (visual, 15 Desember 2026)

- **Cakupan.** Evaluasi ini menilai copy, struktur, dan navigasi. Lapisan visual tidak dinilai di sini: atmosfer (grid, lampu kursor, aurora, grain), panggung gelap dan terang, section blueprint di "Cara kerja", dan scene 3D di hero. Lihat `docs/design/landing-redesign.md`.
- **Navigasi.** "Kerja sama" sekarang tombol terisi di ujung kanan bar, bukan tautan teks di antara menu. Bar berubah gelap saat berada di atas section gelap.
- **Scene 3D hero.** Adegan dari kertas berantakan ke satu sistem (toko, stok, chat, dashboard, dan satu ikon aplikasi di tengah) menambah gambaran tentang apa yang dikerjakan Oci. Pertanyaan yang belum dijawab: apakah pembaca awam membaca toko dan dashboard itu sebagai bisnis mereka, atau sebagai hiasan. Ini perlu diuji.
- **Lapisan penunjuk.** Grid, lampu kursor, dan kanvas garis konstruksi di hero sempat hilang pada commit `df50e5b` dan dikembalikan (FIX-11). Sudah ada di `main` dan terpasang di produksi.
- **Simulasi pembaca awam (hero).** Simulasi dengan model Haiku memberi hero skor 2 dari 5 pada putaran kedua. Alasannya, ikon biru di tengah dibaca sebagai tanda setuju sebelum ada bilah judul. Bilah judul dan titik-titik sudah ditambahkan, tetapi simulasi belum diulang.
- **Belum dilakukan.** Uji 5 detik (bagian 5) belum diulang setelah perubahan visual. Uji dengan orang non-teknis (bagian 6) juga belum dilakukan. Skor di bagian 4 tidak diubah.
