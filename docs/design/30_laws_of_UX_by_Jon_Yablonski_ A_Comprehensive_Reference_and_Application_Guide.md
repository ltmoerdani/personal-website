# Referensi Komprehensif: 30 Laws of UX (Jon Yablonski)

Dokumen ini membedah 30 "Laws of UX" yang dikurasi Jon Yablonski (lawsofux.com; buku *Laws of UX*, O'Reilly, edisi 1 2020, edisi 2 2024). Yablonski tidak menciptakan hukum-hukum ini; ia menyarikannya dari psikologi kognitif, ekonomi perilaku, dan teori Gestalt. Setiap hukum disajikan dengan lima komponen: definisi/fungsi, masalah yang dipecahkan, contoh penerapan benar, anti-pattern, dan tips aplikasi praktis.

## 1. Aesthetic-Usability Effect
**Definisi/fungsi:** Pengguna cenderung mempersepsikan desain yang estetis sebagai lebih mudah digunakan. Efek ini pertama diteliti dalam bidang HCI pada 1995 oleh Masaaki Kurosu dan Kaori Kashimura dari Hitachi Design Center, yang menguji 26 variasi UI ATM pada 252 partisipan dan menemukan korelasi lebih kuat antara daya tarik estetis dan persepsi kemudahan pakai (dilaporkan r = .589 dalam makalah CHI '95 "Apparent Usability vs. Inherent Usability") dibanding korelasi dengan kemudahan pakai aktual. Temuan ini direplikasi lintas budaya oleh Noam Tractinsky (Ben-Gurion University, 1997) pada partisipan Israel. Relevan karena desain yang indah menciptakan respons emosional positif dan membuat pengguna lebih toleran terhadap masalah usability minor.

**Masalah yang dipecahkan:** Membangun kesan pertama positif, meningkatkan kepercayaan merek, meningkatkan toleransi pengguna terhadap kekurangan minor, dan mendorong konversi/loyalitas.

**Contoh penerapan BENAR:**
- **Apple** secara konsisten memadukan estetika dan fungsi; desain produk dan antarmuka yang halus meningkatkan persepsi kualitas dan loyalitas pengguna.
- **Aplikasi konsumen dengan micro-interaction halus** (tombol dengan elevasi, animasi minimalis) meningkatkan willingness pengguna untuk berinteraksi.

**Contoh penerapan SALAH (anti-pattern):**
- **Antarmuka fungsional tetapi jelek** (misalnya form dengan tata letak berantakan) sering ditinggalkan meski secara teknis bekerja, karena kesan pertama negatif.
- **Estetika berlebihan yang menutupi masalah usability serius** — dalam studi NN/g, partisipan menilai situs FitBit mudah digunakan ("warnanya seperti laut, menenangkan") meski mengalami masalah navigasi serius; ini menyesatkan tim produk saat usability testing.

**Tips aplikasi:** Investasikan pada visual berkualitas untuk kesan pertama; tetapi saat riset, gali di luar lapisan visual dengan pertanyaan netral agar efek estetika tidak menyembunyikan masalah nyata; jangan jadikan estetika alasan mengabaikan usability.

## 2. Choice Overload
**Definisi/fungsi:** Kecenderungan orang menjadi kewalahan ketika dihadapkan pada banyak pilihan; sering disamakan dengan paradox of choice, terkait erat dengan Hick's Law.\[1\] Bukti fondasi: studi selai Iyengar & Lepper (2000) — display 24 selai menarik 60% pengunjung tetapi hanya 3% membeli, sedangkan display 6 selai menarik 40% pengunjung tetapi 30% membeli.\[2\]

**Masalah yang dipecahkan:** Mengurangi kelumpuhan keputusan, meningkatkan konversi, dan meningkatkan kepuasan pasca-pilihan.

**Contoh penerapan BENAR:**
- **McDonald's menyederhanakan menu** untuk mengurangi kelelahan keputusan, memperbaiki kecepatan pemesanan.\[3\]
- **Pricing tier** dengan perbandingan berdampingan yang dibatasi (3–4 paket) memudahkan pengambilan keputusan.

**Contoh penerapan SALAH (anti-pattern):**
- **Netflix dengan ribuan judul** kerap menyebabkan pengguna terus scroll tanpa menonton ("choice paralysis").\[3\]
- **Menu navigasi e-commerce dengan ratusan kategori sejajar** membuat pengguna frustrasi dan meninggalkan situs.

**Tips aplikasi:** Prioritaskan konten (misal featured product); sediakan filter/pencarian untuk mempersempit pilihan; aktifkan perbandingan berdampingan bila keputusan kompleks.\[1\] Catatan: meta-analisis Scheibehenne (2010) menunjukkan efek ini bergantung konteks, bukan universal.\[3\]

## 3. Chunking
**Definisi/fungsi:** Proses memecah kumpulan informasi lalu mengelompokkannya menjadi kesatuan bermakna.\[4\] Berasal dari makalah George A. Miller (1956). Membantu pengguna memindai konten dan mengidentifikasi informasi yang relevan dengan tujuan mereka lebih cepat.\[4\]

**Masalah yang dipecahkan:** Meningkatkan keterbacaan (scannability), retensi memori, dan akurasi input; mengurangi cognitive load.

**Contoh penerapan BENAR:**
- **Nomor telepon dan kartu kredit** dipecah menjadi kelompok (misal "(123) 456-7890"; 16 digit menjadi empat grup) meningkatkan pemahaman dan akurasi entri.
- **Layout modular situs berita** (contoh Bloomberg dalam tulisan Yablonski) mengelompokkan informasi ke modul dengan hierarki jelas sehingga halaman padat tetap mudah dipindai.

**Contoh penerapan SALAH (anti-pattern):**
- **"Wall of text"** — paragraf panjang tanpa heading/whitespace membuat pengguna tidak bisa memindai dan meninggalkan halaman.
- **Membatasi menu/fitur secara sembarang ke 7 item** dengan alasan "magical number seven" — menyembunyikan opsi penting dan menambah klik.

**Tips aplikasi:** Susun konten ke chunk visual berbeda dengan hierarki jelas; gunakan modul, whitespace, dan heading; jangan perlakukan "7±2" sebagai aturan kaku.

## 4. Cognitive Bias
**Definisi/fungsi:** Kesalahan sistematis dalam berpikir/rasionalitas yang memengaruhi persepsi dan pengambilan keputusan. Diperkenalkan Amos Tversky dan Daniel Kahneman (1972). Bias adalah jalan pintas mental yang meningkatkan efisiensi tetapi dapat mendistorsi penilaian.

**Masalah yang dipecahkan:** Membantu desainer membangun antarmuka yang selaras dengan cara kerja pikiran, serta menyadari dimensi etis (menghindari dark pattern).

**Contoh penerapan BENAR:**
- **Smart defaults** — memilih opsi bermanfaat bagi pengguna secara default (misal setelan privasi protektif) mengurangi usaha sambil menghormati kepentingan pengguna.
- **Anchoring transparan pada pricing** — menandai paket "recommended" sebagai titik acuan yang benar-benar melayani mayoritas pengguna.

**Contoh penerapan SALAH (anti-pattern):**
- **Manipulasi kelangkaan/loss aversion** — "Hanya 1 tersisa!" atau timer palsu yang me-reset; merusak kepercayaan saat ketahuan.
- **Default effect disalahgunakan** — kotak add-on/newsletter tercentang otomatis atau langganan sulit dibatalkan ("roach motel").

**Tips aplikasi:** Pelajari bias umum (anchoring, framing, default effect, loss aversion, confirmation bias); gunakan untuk mengurangi usaha, bukan memanipulasi; desain untuk perilaku manusia nyata yang tidak selalu rasional.

## 5. Cognitive Load
**Definisi/fungsi:** Jumlah sumber daya mental yang dibutuhkan untuk memahami dan berinteraksi dengan antarmuka.\[5\] Cognitive Load Theory dikembangkan John Sweller (akhir 1980-an; publikasi 1988).\[5\] Tiga jenis: intrinsik (melekat pada tugas), ekstraneous (pemrosesan tak berguna dari cara penyajian — inilah yang harus diminimalkan), dan germane (membangun skema pengetahuan permanen). Riset terkini memandang ketiganya saling memengaruhi, bukan sekadar aditif.

**Masalah yang dipecahkan:** Mencegah kewalahan mental, kesalahan tugas, dan penurunan penyelesaian tugas.

**Contoh penerapan BENAR:**
- **Homepage Google** meminimalkan konten selain kotak pencarian sehingga keputusan pengguna minimal (mengurangi extraneous load).
- **Remote Apple TV** memindahkan kompleksitas ke antarmuka layar TV, sehingga remote itu sendiri menuntut sedikit working memory.\[6\]

**Contoh penerapan SALAH (anti-pattern):**
- **Dashboard berantakan/terlalu banyak pilihan sekaligus** menyebabkan decision paralysis.\[7\]
- **Antarmuka hanya ikon tanpa label** — riset menunjukkan ikonografi sulit dihafal dan justru menambah cognitive load.\[7\]

**Tips aplikasi:** Alihkan pekerjaan dari pengguna (default yang bisa diedit, gunakan kembali data lama, anticipatory design);\[7\] hilangkan elemen ekstraneous; dukung recognition over recall; pecah tugas kompleks dengan progressive disclosure.\[6\]

## 6. Doherty Threshold
**Definisi/fungsi:** Produktivitas melonjak ketika komputer dan pengguna berinteraksi pada kecepatan (<400 milidetik) sehingga tidak ada yang menunggu.\[8\] Ditetapkan Walter J. Doherty dan Ahrvind J. Thadani dalam makalah IBM Systems Journal 1982\[8\] ("The Economic Value of Rapid Response Time"), menggantikan standar sebelumnya 2 detik.\[8\]

**Masalah yang dipecahkan:** Menjaga fokus/flow pengguna, mengurangi friksi, meningkatkan konversi dan kepuasan.

**Contoh penerapan BENAR:**
- **Google** menampilkan hasil pencarian dalam milidetik, memberi feedback langsung.
- **Deliveroo** menampilkan loading state menghibur dalam 400ms saat mengambil hasil pencarian, memberi tahu bahwa aksi berhasil meski hasil butuh lebih lama.

**Contoh penerapan SALAH (anti-pattern):**
- **Tombol "Pay"/submit tanpa feedback** — tidak ada animasi/perubahan state saat ditekan, membuat pengguna ragu dan menekan berulang.\[9\]
- **Proses berat tanpa progress indicator** — pengguna merasa aplikasi macet dan meninggalkannya.

**Tips aplikasi:** Beri feedback sistem dalam 400ms; gunakan perceived performance\[8\] (skeleton screen, animasi, progress bar); target modern Google INP ≤200ms; delay yang disengaja kadang menambah persepsi nilai/kepercayaan.\[8\]

## 7. Fitts's Law
**Definisi/fungsi:** Waktu untuk mencapai target adalah fungsi dari jarak ke target dan ukurannya; dirumuskan Paul Fitts (1954). Target yang lebih besar dan lebih dekat lebih cepat dicapai dan lebih sedikit error.\[10\]

**Masalah yang dipecahkan:** Kecepatan dan akurasi interaksi; ergonomi mobile (thumb zone); pengurangan mis-tap.

**Contoh penerapan BENAR:**
- **Menu/aksi utama di bagian bawah layar iPhone** (thumb zone) sehingga mudah dijangkau ibu jari; bottom navigation bar & FAB adalah pola standar.
- **Tombol CTA besar dengan area klik penuh** dan label+ikon untuk memperbesar target.\[11\]

**Contoh penerapan SALAH (anti-pattern):**
- **Tombol "Save" dan "Delete" berdempetan tanpa buffer** — pengguna overshoot dan menekan aksi destruktif.
- **Menu kontekstual di kanan atas yang membuka opsi di kiri bawah** — memaksa kursor/jari menempuh jarak jauh.

**Tips aplikasi:** Perbesar target — Apple Human Interface Guidelines merekomendasikan minimal 44×44 pt, NN/g (Aurora Harley, "Touch Targets on Touchscreens", berdasar studi Parhi, Karlson & Bederson) merekomendasikan ukuran fisik minimal 1cm × 1cm untuk mencegah "fat-finger errors", dan Material Design merekomendasikan 48×48 dp dengan jarak 8dp; posisikan aksi penting di thumb zone; beri jarak antar tombol;\[12\] tempatkan aksi destruktif di luar jangkauan alami; letakkan tombol dekat dengan konten/aksi terkait.

## 8. Flow
**Definisi/fungsi:** Keadaan mental ketika seseorang sepenuhnya tenggelam dalam fokus energik dan menikmati proses aktivitas.\[13\] Dikemukakan Mihály Csíkszentmihályi (1975). Terjadi saat ada keseimbangan antara tingkat kesulitan tugas dan keterampilan pengguna — terlalu sulit menimbulkan frustrasi, terlalu mudah menimbulkan bosan.\[14\]

**Masalah yang dipecahkan:** Menjaga keterlibatan (engagement) mendalam dan mencegah disengagement.

**Contoh penerapan BENAR:**
- **Game dengan difficulty ramping/adaptif** menjaga pemain di "flow channel" antara bosan dan cemas.
- **Duolingo** — tujuan jelas, feedback langsung (benar/salah, streak), dan kesulitan bertahap menjaga pembelajar tetap tenggelam.

**Contoh penerapan SALAH (anti-pattern):**
- **Modal/pop-up interruptif di tengah tugas** (overlay newsletter, survei mendadak) memutus imersi dan menyebabkan abandonment.
- **Responsivitas lambat/friksi tak perlu** (spinner, langkah konfirmasi berlebih) menyebabkan disengagement.

**Tips aplikasi:** Beri feedback yang dibutuhkan; optimalkan efisiensi dan responsivitas; hilangkan friksi; buat konten/fitur mudah ditemukan; sesuaikan tantangan dengan keterampilan\[14\] dan tingkatkan kompleksitas bertahap.

## 9. Goal-Gradient Effect
**Definisi/fungsi:** Kecenderungan mendekati tujuan meningkat seiring kedekatan dengan tujuan. Hipotesis awal oleh Clark Hull (1932); dalam studi 1934 ("The rat's speed-of-locomotion gradient in the approach to food", Journal of Comparative Psychology) Hull menemukan tikus dalam maze berlari progresif lebih cepat pada segmen mendekati kotak makanan.

**Masalah yang dipecahkan:** Motivasi penyelesaian tugas, pengurangan abandonment, peningkatan retensi/konversi.

**Contoh penerapan BENAR:**
- **LinkedIn Profile Strength** — progress bar kelengkapan profil ("Intermediate", persentase) mendorong penyelesaian; sering dikombinasi dengan endowed progress effect (bar tidak mulai dari 0).\[15\]
- **Duolingo** menggabungkan goal-gradient dengan chunking (topik kecil "Family", "Time") plus progress bar dan badge.\[16\]

**Contoh penerapan SALAH (anti-pattern):**
- **Checkout/onboarding panjang tanpa indikator progres** membuat proses terasa tak berujung dan pengguna berhenti.
- **Progress bar menyesatkan/melompat** yang tidak mencerminkan langkah nyata menimbulkan frustrasi dan hilangnya kepercayaan.

**Tips aplikasi:** Tampilkan progres secara visual (bar, langkah, checkmark); beri artificial head-start; berikan reward kecil per milestone; pastikan tujuan bermakna bagi pengguna.

## 10. Hick's Law
**Definisi/fungsi:** Waktu pengambilan keputusan meningkat secara logaritmik seiring jumlah dan kompleksitas pilihan.\[17\] Diusulkan William Edmund Hick (1952)\[18\] dan Ray Hyman (Hick-Hyman law).\[17\]

**Masalah yang dipecahkan:** Overload keputusan pada navigasi, form, dan onboarding.

**Contoh penerapan BENAR:**
- **Homepage The Hustle** membatasi pilihan pembaca menjadi sedikit aksi (subscribe, scroll testimoni, terms).\[19\]
- **Kontrol game klasik sederhana** (Super Mario: kiri, kanan, lompat) memudahkan pembelajaran.\[20\]

**Contoh penerapan SALAH (anti-pattern):**
- **Onboarding memaksa memilih di antara 5 paket dan 10 add-on** membuat pengguna macet dan menyerah.
- **Menu navigasi dengan puluhan opsi sejajar** (mis. dropdown 195 negara tanpa pengelompokan) memperlambat pengguna.

**Tips aplikasi:** Sederhanakan menu; paginasi/kategorikan daftar besar; gunakan progressive disclosure; sorot opsi yang direkomendasikan;\[6\] jangan menyederhanakan berlebihan sampai kehilangan konteks.

## 11. Jakob's Law
**Definisi/fungsi:** Pengguna menghabiskan sebagian besar waktu di situs lain, jadi mereka lebih menyukai situs Anda bekerja seperti yang sudah mereka kenal. Dikemukakan Jakob Nielsen (2000). Memanfaatkan mental model yang sudah ada.

**Masalah yang dipecahkan:** Mengurangi kurva belajar dan friksi; meningkatkan usability dan kepercayaan.

**Contoh penerapan BENAR:**
- **Ikon hamburger menu** dan tata letak e-commerce standar (logo kiri atas, ikon keranjang kanan atas, tombol add-to-cart) — contoh Nike mengikuti pola yang dikenal.
- **YouTube (2017)** membiarkan pengguna desktop pratinjau Material Design baru, memberi feedback, dan kembali ke versi lama — menghindari mental model discordance.

**Contoh penerapan SALAH (anti-pattern):**
- **Redesign Snapchat 2018** yang tiba-tiba mengubah produk familiar memicu backlash besar, petisi, dan churn.
- **Logo di tengah alih-alih kiri atas** — studi NN/g menemukan kembali ke home 6 kali lebih sulit ketika logo tidak di kiri.

**Tips aplikasi:** Ikuti konvensi umum (search di kanan atas, logo kiri atas); adopsi pola platform (iOS HIG, Material Design); saat berubah, beri jembatan ke versi lama; uji ekspektasi pengguna.

## 12. Law of Common Region
**Definisi/fungsi:** Elemen cenderung dipersepsikan sebagai kelompok jika berbagi area dengan batas yang jelas.\[21\] Bagian dari Gestalt grouping. Eksperimen Stephen Palmer (1992) menunjukkan batas dapat mengalahkan proximity dan similarity.\[22\]

**Masalah yang dipecahkan:** Mengorganisasi konten campuran, menciptakan hierarki visual, mengurangi cognitive load.\[23\]

**Contoh penerapan BENAR:**
- **Pola kartu (card UI)** — semua info dalam satu kartu (mis. restoran "Saku Japanese Cuisine") dianggap terkait.\[24\]
- **Sidebar gelap Slack** — latar kontras memisahkan navigasi dari sisa antarmuka.\[23\]

**Contoh penerapan SALAH (anti-pattern):**
- **Batas/kotak yang salah menyatukan elemen tak terkait** menyesatkan pengguna tentang hubungan konten.
- **Terlalu banyak border/box bersaing** memecah tata letak dan menambah beban visual.

**Tips aplikasi:** Gunakan border, latar, atau shadow untuk mengelompokkan elemen terkait (kartu, panel, modal);\[23\] manfaatkan common region untuk memisahkan kategori bila ruang terbatas.\[21\]

## 13. Law of Proximity
**Definisi/fungsi:** Objek yang berdekatan cenderung dipersepsikan sebagai kelompok.\[25\] Bagian dari Gestalt grouping. Proximity sering mengalahkan kesamaan bentuk/warna.\[24\]

**Masalah yang dipecahkan:** Membantu pengguna mengorganisasi dan memindai informasi dengan cepat;\[26\] membentuk hubungan visual.

**Contoh penerapan BENAR:**
- **Halaman hasil pencarian Google** — spasi antar hasil mengelompokkan tiap hasil sebagai klaster informasi terkait.\[26\]
- **Form dengan label dekat field-nya** dan grup field terkait dipisah whitespace.

**Contoh penerapan SALAH (anti-pattern):**
- **Label jauh dari field terkait** menimbulkan kebingungan pasangan input.
- **Spasi seragam antara elemen terkait dan tak terkait** menghapus petunjuk pengelompokan.

**Tips aplikasi:** Dekatkan item terkait, jauhkan yang tak terkait; gunakan whitespace untuk mengkomunikasikan hubungan;\[24\] kelompokkan field form berdasarkan makna.

## 14. Law of Prägnanz
**Definisi/fungsi:** Orang mempersepsikan gambar kompleks dalam bentuk paling sederhana yang mungkin (law of good figure/simplicity). Bagian dari Gestalt. Contoh: lima cincin Olimpiade terlihat sebagai cincin terkait, bukan kumpulan bentuk C dan oval.\[27\]

**Masalah yang dipecahkan:** Mengurangi beban kognitif interpretasi visual; membuat ikon/logo mudah dikenali dan diingat.

**Contoh penerapan BENAR:**
- **Logo sederhana (mis. IBM, cincin Olimpiade)** — bentuk yang direduksi mudah diproses dan diingat.
- **Ikon UI minimalis** yang menyampaikan makna dengan bentuk paling sederhana.

**Contoh penerapan SALAH (anti-pattern):**
- **Ilustrasi/ikon terlalu rumit dan detail** memaksa otak bekerja keras dan memperlambat pengenalan.
- **Grafik/infografik dengan bentuk ambigu** yang tidak dapat direduksi ke pola sederhana menimbulkan kebingungan.

**Tips aplikasi:** Sederhanakan bentuk visual; hilangkan detail berlebih pada ikon/logo; pastikan bentuk mudah diinterpretasi sekilas.

## 15. Law of Similarity
**Definisi/fungsi:** Elemen yang tampak serupa (warna, bentuk, ukuran, orientasi) dipersepsikan lebih terkait dibanding yang tidak serupa.\[28\] Bagian dari Gestalt grouping.

**Masalah yang dipecahkan:** Mengomunikasikan hubungan fungsional dan membentuk hierarki tanpa border eksplisit.

**Contoh penerapan BENAR:**
- **Link berwarna/underline konsisten** dikenali sebagai elemen yang dapat diklik.
- **Ikon satu kategori dengan gaya visual seragam** (mis. ikon media sosial dengan bentuk & warna serupa) memudahkan pengenalan.\[29\]

**Contoh penerapan SALAH (anti-pattern):**
- **Teks non-link diberi gaya seperti link** (warna/underline) menyesatkan pengguna untuk mengkliknya.
- **Elemen dengan fungsi sama tapi gaya berbeda-beda** membuat pengguna tidak menyadari keterkaitannya.

**Tips aplikasi:** Gunakan gaya konsisten untuk fungsi serupa; bedakan gaya elemen yang tidak dapat diklik dari yang dapat diklik; manfaatkan kesamaan untuk mengelompokkan tanpa menambah container.

## 16. Law of Uniform Connectedness
**Definisi/fungsi:** Elemen yang terhubung secara visual (garis, frame, warna, area bersama) dipersepsikan lebih terkait dibanding yang tanpa koneksi.\[30\] Salah satu Gestalt law paling kuat; dapat diterapkan saat law Gestalt lain sulit dipenuhi.\[31\]

**Masalah yang dipecahkan:** Menciptakan tata letak terorganisasi dan intuitif; menghubungkan fungsi terkait.\[32\]

**Contoh penerapan BENAR:**
- **Search results Airbnb** mengelompokkan listing serupa dengan cue visual konsisten (warna, tipografi, layout).\[33\]
- **Ikon terhubung dengan label** (mis. ikon cuaca + label kondisi) meningkatkan kejelasan.\[34\]

**Contoh penerapan SALAH (anti-pattern):**
- **Elemen terkait tanpa koneksi visual apa pun** membuat pengguna tidak melihat hubungannya.
- **Garis/koneksi yang menghubungkan elemen tak terkait** menciptakan asosiasi keliru.

**Tips aplikasi:** Hubungkan fungsi sejenis via warna/garis/frame;\[30\] tempatkan tombol/link terkait dalam satu menu/area;\[35\] gunakan saat proximity/similarity tidak cukup.

## 17. Mental Model
**Definisi/fungsi:** Model terkompresi tentang apa yang kita pikir kita ketahui mengenai suatu sistem dan cara kerjanya, lalu kita terapkan ke situasi baru yang serupa. Terkait erat dengan Jakob's Law. Pengalaman baik terjadi saat desain selaras dengan mental model pengguna.

**Masalah yang dipecahkan:** Mengurangi kebingungan dan kurva belajar; mencegah mental model discordance.

**Contoh penerapan BENAR:**
- **Konvensi e-commerce** (kartu produk, keranjang, checkout) selaras dengan ekspektasi pengguna.
- **YouTube 2017** membiarkan pengguna beralih ke UI baru saat siap, menghindari discordance.

**Contoh penerapan SALAH (anti-pattern):**
- **Redesign Snapchat 2018** mematahkan mental model familiar → kebingungan dan penolakan.
- **Ikon "upload" yang justru mengunduh** melanggar ekspektasi dan menimbulkan kesalahan.

**Tips aplikasi:** Selaraskan desain dengan mental model yang ada; ikuti konvensi; saat berubah, biarkan pengguna pratinjau/opt-in dan pertahankan versi lama sementara; lakukan riset (card sorting, wawancara) untuk memahami model pengguna.

## 18. Miller's Law
**Definisi/fungsi:** Rata-rata orang hanya dapat menyimpan sekitar 7 (±2) item dalam working memory. Dari makalah George Miller (1956) "The Magical Number Seven". Pelajaran utamanya: working memory terbatas dan chunking membantu — bukan bahwa "7" adalah batas desain.\[36\]

**Masalah yang dipecahkan:** Mencegah overload memori; meningkatkan pemahaman dan retensi.

**Contoh penerapan BENAR:**
- **Chunking nomor telepon/kartu kredit** menjadi grup kecil.
- **Form checkout dikelompokkan per kategori** (alamat pengiriman, info pembayaran) sesuai mental model pengguna.\[37\]

**Contoh penerapan SALAH (anti-pattern):**
- **Membatasi navigasi tepat 7 item** meski konten butuh lebih — menyembunyikan opsi penting (Miller sendiri tidak nyaman dengan interpretasi ini).
- **Menampilkan semua di step 1 onboarding** ("agar user lihat gambaran penuh") = cognitive load maksimum di momen terburuk.

**Tips aplikasi:** Jangan gunakan "magical number seven" untuk membatasi desain secara sembarang; organisasi konten ke chunk bermakna; ingat kapasitas bergantung pengetahuan & konteks;\[38\] Miller's Law berlaku untuk recall, bukan recognition.

## 19. Occam's Razor
**Definisi/fungsi:** Di antara hipotesis yang memprediksi sama baiknya, pilih yang paling sedikit asumsi\[39\] (law of parsimony). Dikaitkan dengan William of Ockham (c.1287–1347); rumusan Latin populer "entities must not be multiplied beyond necessity" sebenarnya formulasi penulis kemudian (mis. John Punch), bukan tulisan Ockham sendiri. Dalam desain: hindari kompleksitas sejak awal; analisis dan hapus elemen sebanyak mungkin tanpa mengorbankan fungsi.\[30\]

**Masalah yang dipecahkan:** Mengurangi kompleksitas dan clutter; memfokuskan pengguna pada tugas inti.

**Contoh penerapan BENAR:**
- **Homepage Google** — kotak pencarian tunggal, halaman nyaris kosong.
- **Reduksi progresif field form/langkah checkout** hingga hanya yang esensial tersisa.

**Contoh penerapan SALAH (anti-pattern):**
- **Feature bloat/UI berantakan** — menumpuk opsi, banner, widget melampaui kebutuhan.
- **Over-simplifikasi hingga abstraksi** — mis. ikon tanpa label yang kehilangan makna.

**Tips aplikasi:** Evaluasi tiap elemen berdasarkan kebutuhan; hindari kompleksitas sejak awal; anggap desain selesai hanya bila tak ada lagi yang bisa dihapus tanpa mengganggu fungsi;\[30\] validasi reduksi dengan testing.

## 20. Paradox of the Active User
**Definisi/fungsi:** Pengguna tidak pernah membaca manual dan langsung menggunakan perangkat lunak.\[40\] Didefinisikan Mary Beth Rosson dan John M. Carroll (1987) berdasarkan studi di IBM User Interface Institute. Paradoks karena pengguna sebenarnya akan hemat waktu jangka panjang jika belajar dulu — tetapi mereka tidak begitu.

**Masalah yang dipecahkan:** Merancang onboarding/bantuan yang efektif untuk pengguna yang langsung bertindak.

**Contoh penerapan BENAR:**
- **Monday.com** memakai onboarding untuk mengatur/personalisasi akun sebelum pengguna masuk, dengan bagian bantuan yang bisa ditutup.
- **Tooltip/hint kontekstual & empty-state guidance** — bantuan just-in-time di tempat aksi terjadi.

**Contoh penerapan SALAH (anti-pattern):**
- **Tutorial wajib panjang/multi-layar** yang dilewati pengguna tanpa retensi, lalu menemui error.
- **Info kritis hanya di help center/dokumentasi** yang tidak dibaca pengguna.

**Tips aplikasi:** Sediakan bantuan yang dapat diakses sepanjang produk dan dalam konteks penggunaan; buat bantuan dapat dilewati/ditutup; rancang antarmuka intuitif dengan label jelas dan pola familiar; jangan desain untuk pengguna rasional ideal.

## 21. Pareto Principle
**Definisi/fungsi:** Sekitar 80% efek berasal dari 20% penyebab.\[41\] Berasal dari pengamatan Vilfredo Pareto (~1896–1906); dinamai/diformalkan Joseph M. Juran (1941). Fokuskan upaya pada area yang memberi manfaat terbesar bagi pengguna terbanyak.\[41\]

**Masalah yang dipecahkan:** Prioritasi fitur dan perbaikan usability; alokasi sumber daya.

**Contoh penerapan BENAR:**
- **Prioritasi fitur** — identifikasi ~20% fitur yang memberi ~80% nilai/penggunaan (mis. dashboard menonjolkan metrik kunci, sisanya di progressive disclosure).
- **Triase usability** — memperbaiki 20% masalah usability berdampak tertinggi menyelesaikan ~80% keluhan pengguna.

**Contoh penerapan SALAH (anti-pattern):**
- **Menyebar usaha merata ke semua fitur** — menunda perbaikan jalur yang paling sering dipakai dan menambah clutter.
- **Over-index pada edge case/permintaan minoritas vokal** sementara alur inti 80% terabaikan.

**Tips aplikasi:** Gunakan analitik untuk menemukan 20% berdampak tinggi (fitur/tugas/masalah teratas); fokuskan upaya di sana; perlakukan 80/20 sebagai heuristik prioritas, bukan hukum presisi.

## 22. Parkinson's Law
**Definisi/fungsi:** Pekerjaan mengembang untuk mengisi waktu yang tersedia untuk penyelesaiannya. Dikemukakan Cyril Northcote Parkinson (artikel The Economist, 1955).\[42\] Dalam UX: tugas tanpa batas waktu/struktur cenderung berlarut.\[43\]

**Masalah yang dipecahkan:** Mempercepat penyelesaian tugas pengguna; efisiensi manajemen proyek desain.

**Contoh penerapan BENAR:**
- **Autofill data saat checkout** mengurangi waktu aktual penyelesaian tugas.\[44\]
- **Countdown/timer pada OTP dan penawaran terbatas** (mis. countdown diskon 15 menit Amazon) menciptakan urgensi yang mempercepat aksi.\[45\]

**Contoh penerapan SALAH (anti-pattern):**
- **Proses signup panjang tanpa batas/estimasi waktu** terasa tak berujung dan ditinggalkan.\[43\]
- **Timeline proyek open-ended** memicu overdesign dan penambahan fitur tak perlu.\[46\]

**Tips aplikasi:** Kurangi waktu aktual penyelesaian tugas (autofill, langkah lebih sedikit);\[47\] beri estimasi waktu ("hanya 2 menit");\[43\] timebox fase desain;\[48\] tetapkan prioritas jelas. Catatan etis: hindari timer palsu yang manipulatif.

## 23. Peak-End Rule
**Definisi/fungsi:** Orang menilai suatu pengalaman terutama berdasarkan momen puncak (peak) dan momen akhir (end), bukan rata-rata keseluruhan.\[49\] Berasal dari riset Daniel Kahneman dkk. ("When More Pain Is Preferred to Less: Adding a Better End"). Orang juga mengingat pengalaman negatif lebih kuat.

**Masalah yang dipecahkan:** Menciptakan kesan/memori positif yang bertahan; meningkatkan retensi dan loyalitas.

**Contoh penerapan BENAR:**
- **Mailchimp** — animasi high-five monyet dan konfirmasi berkarakter saat mengirim kampanye mengubah momen menegangkan menjadi menyenangkan (peak positif + end yang baik).
- **Uber** memperbaiki persepsi waktu tunggu dengan animasi mobil di peta, mengurangi cancellation dan menghindari peak emosional negatif.

**Contoh penerapan SALAH (anti-pattern):**
- **Peak berupa bug frustrasi saat registrasi** merusak kesan seluruh aplikasi.
- **Submit form tanpa konfirmasi/thank-you** — akhir yang hambar menurunkan pengalaman keseluruhan.

**Tips aplikasi:** Petakan user journey, identifikasi peak (tinggi/rendah) dan end;\[50\] perkuat momen paling bermanfaat;\[51\] pastikan akhir (konfirmasi order, registrasi) positif; perbaiki peak negatif karena diingat lebih kuat.

## 24. Postel's Law
**Definisi/fungsi:** "Be conservative in what you do, be liberal in what you accept from others" (Robustness Principle), dirumuskan Jon Postel\[52\] (RFC 793, 1981).\[53\] Dalam UX: bersikap fleksibel/toleran terhadap input pengguna, tetapi konsisten dan andal dalam output.\[52\]\[54\]

**Masalah yang dipecahkan:** Mengurangi error dan frustrasi input; meningkatkan aksesibilitas dan tingkat penyelesaian.

**Contoh penerapan BENAR:**
- **Field yang menerima variasi format** (nomor telepon dengan/atau tanpa tanda hubung, email case-insensitive, toleransi spasi) lalu menormalkannya; studi menunjukkan peningkatan penyelesaian form.\[53\]
- **Google** — menerima input beragam (typo, voice) tetapi menyajikan antarmuka & hasil konsisten lintas perangkat.\[55\]

**Contoh penerapan SALAH (anti-pattern):**
- **Validasi kaku menolak format sedikit berbeda** (mis. spasi pada nomor kartu) menyebabkan frustrasi dan abandonment.\[56\]
- **Pesan error kriptik tanpa panduan** membuat pengguna tidak tahu cara memperbaiki.\[56\]

**Tips aplikasi:** Terima input variabel dan terjemahkan ke kebutuhan sistem;\[52\] beri feedback real-time yang jelas;\[57\] antisipasi beragam aksi pengguna;\[52\] pastikan output konsisten & andal lintas perangkat.\[58\]

## 25. Selective Attention
**Definisi/fungsi:** Proses memfokuskan perhatian hanya pada subset stimulus — biasanya yang terkait tujuan. Terkait Von Restorff Effect. Akar teoretis: Filter Theory Broadbent (1958), cocktail party effect Cherry (1953). Manifestasi utama: banner blindness (istilah oleh Jan Panero Benway, 1998) dan change blindness.

**Masalah yang dipecahkan:** Mengarahkan perhatian pengguna ke elemen relevan; mencegah informasi penting terlewat.

**Contoh penerapan BENAR:**
- **Native advertising/konten sponsor** yang menyerupai komponen situs mendapat lebih banyak perhatian (temuan NN/g).
- **CTA/konten penting ditempatkan jauh dari zona iklan** (bukan right rail/banner atas) dengan cue visual kuat.

**Contoh penerapan SALAH (anti-pattern):**
- **CTA penting bergaya banner atau di right rail** — pengguna melewatkannya karena banner blindness (NN/g: pengguna hampir tidak pernah melihat yang tampak seperti iklan).
- **Banner berkedip/animasi mencolok** yang justru dihindari pengguna; mencampur konten dan iklan dalam satu area membuat konten ikut diabaikan.

**Tips aplikasi:** Jangan buat konten tampak seperti iklan atau menempatkannya di zona iklan; arahkan perhatian dengan cue visual jelas; beri cue kuat saat ada perubahan penting; validasi dengan eye-tracking/usability testing.

## 26. Serial Position Effect
**Definisi/fungsi:** Item di awal (primacy) dan akhir (recency) suatu urutan lebih mudah diingat dibanding item di tengah.\[49\] Istilah dikemukakan Hermann Ebbinghaus.\[59\]

**Masalah yang dipecahkan:** Penempatan strategis informasi/aksi penting agar mudah diingat.

**Contoh penerapan BENAR:**
- **Navigasi utama/kategori terpenting di awal dan akhir menu** (mis. YouTube menempatkan halaman penting di posisi menonjol).\[60\]
- **Landing page** menempatkan CTA/benefit utama di awal (primacy) dan bukti sosial/FAQ di akhir (recency).\[61\]

**Contoh penerapan SALAH (anti-pattern):**
- **Aksi/informasi penting terkubur di tengah daftar panjang** sehingga terlewat/terlupa.\[62\]
- **Survei dengan daftar panjang tak diacak** menimbulkan bias primacy/recency pada hasil riset.\[62\]

**Tips aplikasi:** Tempatkan item terpenting di awal atau akhir; letakkan yang kurang penting di tengah; jaga info yang sering dipakai tetap terlihat; acak daftar panjang dalam survei untuk menetralkan bias.\[62\]

## 27. Tesler's Law (Law of Conservation of Complexity)
**Definisi/fungsi:** Setiap sistem memiliki kompleksitas inheren yang tidak dapat dihilangkan — hanya dapat dipindahkan. Dirumuskan Larry Tesler di Xerox PARC (pertengahan 1980-an). Pertanyaan intinya: siapa yang menanggung kompleksitas — pengguna, pengembang aplikasi, atau pengembang platform?

**Masalah yang dipecahkan:** Menyeimbangkan kesederhanaan dan fungsionalitas; memindahkan beban kompleksitas dari pengguna ke sistem/desainer.

**Contoh penerapan BENAR:**
- **Apple Pay** menyembunyikan kompleksitas (keamanan, verifikasi, komunikasi data) di balik gestur sederhana (Face/Touch ID).
- **Klien email mengisi otomatis** apa yang bisa (mis. field "From") sementara field esensial (To) tetap wajib — memindahkan beban ke sistem.

**Contoh penerapan SALAH (anti-pattern):**
- **Menyederhanakan berlebihan hingga abstraksi** membuang fungsi yang dibutuhkan dan membebani pengguna lain.\[63\]
- **Melempar kompleksitas ke pengguna** (mis. meminta pengguna memformat data manual yang bisa ditangani sistem).

**Tips aplikasi:** Tangani kompleksitas inheren selama desain & pengembangan; jangan menyederhanakan hingga kehilangan makna;\[63\] sebagai desainer, pikul beban agar pengalaman pengguna optimal (Tesler: lebih baik engineer habiskan seminggu ekstra daripada jutaan pengguna kehilangan satu menit).

## 28. Von Restorff Effect (Isolation Effect)
**Definisi/fungsi:** Ketika ada beberapa objek serupa, yang paling berbeda paling mungkin diingat. Dikemukakan Hedwig von Restorff (1933).\[64\]

**Masalah yang dipecahkan:** Menonjolkan informasi/aksi kunci; mengarahkan perhatian dan memori.

**Contoh penerapan BENAR:**
- **Pricing table dengan satu tier disorot** ("Most Popular", warna/badge berbeda)\[65\] — mis. Canva menonjolkan paket Pro dengan enclosure biru.\[66\]
- **CTA utama dengan warna/ukuran kontras** dibanding aksi sekunder.

**Contoh penerapan SALAH (anti-pattern):**
- **Terlalu banyak elemen "menonjol" bersaing** sehingga tidak ada yang benar-benar menonjol.\[67\]
- **Mengandalkan warna saja** untuk kontras — mengecualikan pengguna buta warna/low vision; elemen menonjol bisa disalahartikan sebagai iklan.\[64\]

**Tips aplikasi:** Buat info/aksi kunci berbeda secara visual; gunakan penekanan secara hemat; jangan hanya andalkan warna (tambahkan bentuk/label/ukuran); pertimbangkan pengguna sensitif gerakan bila memakai animasi.\[64\] Catatan: studi MeasuringU (2019) menunjukkan distinctiveness dapat memengaruhi preferensi, bukan hanya memori.\[68\]

## 29. Working Memory
**Definisi/fungsi:** Sistem kognitif yang menyimpan dan memanipulasi informasi sementara untuk menyelesaikan tugas. Terbatas ~4–7 chunk, tiap chunk memudar dalam 20–30 detik.\[69\] Berbeda dari long-term memory (penyimpanan permanen/skema). Karena itu recognition mengalahkan recall.\[69\]

**Masalah yang dipecahkan:** Mencegah pengguna lupa informasi lintas langkah; mengurangi error dan cognitive load.

**Contoh penerapan BENAR:**
- **Recognition over recall** — dropdown, autocomplete, daftar recently-used alih-alih memaksa mengingat perintah.
- **Mempertahankan konteks lintas langkah** — membawa data ke seluruh checkout dan menampilkan ringkasan pesanan.

**Contoh penerapan SALAH (anti-pattern):**
- **Kode OTP/2FA ditampilkan lalu hilang** sebelum field entri, memaksa mengingat dalam memori yang memudar ~20–30 detik → error/retry.
- **Memaksa recall lintas layar** (setelan/filter dari halaman sebelumnya tak ditampilkan; spesifikasi produk tak berdampingan saat membandingkan).

**Tips aplikasi:** Hormati batas 4–7 chunk / 20–30 detik; tampilkan hanya info relevan;\[69\] dukung recognition over recall; alihkan pekerjaan memori ke sistem (persist data, ringkasan, autofill); ingat kapasitas bervariasi antar individu.\[38\]

## 30. Zeigarnik Effect
**Definisi/fungsi:** Orang mengingat tugas yang belum selesai/terinterupsi lebih baik daripada yang selesai. Ditemukan Bluma Zeigarnik (1920-an);\[70\] studinya menemukan tugas tak selesai diingat ~1,9x lebih baik.\[71\]

**Masalah yang dipecahkan:** Mendorong penyelesaian tugas dan keterlibatan berulang.

**Contoh penerapan BENAR:**
- **Progress bar kelengkapan profil** ("Profil Anda 64% lengkap") dan checklist onboarding mendorong penyelesaian.\[72\]
- **"Continue Watching" Netflix** dan tracker langkah MyFitnessPal (mis. 4.964 dari 10.000) menciptakan ketegangan yang mendorong kembali;\[73\] Ghost menemukan pengguna yang menambah tema kustom konversi ke akun berbayar lebih dari 10% — lebih dari 10x tingkat pengguna yang tetap dengan tema default (yang hanya ~0,9%), lalu membangun onboarding untuk mendorong langkah tersebut (Ghost.org, "How We Increased Conversion by Over 1,000%").

**Contoh penerapan SALAH (anti-pattern):**
- **Terlalu banyak tugas terbuka sekaligus** membuat pengguna kewalahan dan pergi.\[74\]
- **Notifikasi/tugas belum selesai yang manipulatif** yang tidak bermakna bagi pengguna menimbulkan iritasi.\[71\]

**Tips aplikasi:** Gunakan indikator progres/milestone;\[75\] simpan checkpoint agar pengguna bisa melanjutkan; beri reminder yang tidak mengganggu;\[73\] mulai kecil dan pastikan tugas bermakna.\[74\] Catatan: meta-analisis Ghibellini & Meier (Universitas Bern), *Humanities and Social Sciences Communications* vol. 12, art. 962 (Juli 2025), tidak menemukan keunggulan memori untuk tugas belum selesai (rasio recall gabungan 0,99; dz = 0,15) tetapi menemukan kecenderungan umum untuk melanjutkan tugas — tingkat resumption (Ovsiankina) ~67% vs baseline 50%. Jadi efek memori Zeigarnik tidak universal, sedangkan dorongan untuk melanjutkan lebih andal.

---

## Catatan Metodologis & Prinsip Penerapan

**Hukum-hukum ini adalah heuristik, bukan aturan mutlak.** Beberapa efek yang sering dikutip memiliki keterbatasan bukti empiris yang penting dipahami sebelum diterapkan sebagai justifikasi keputusan desain:

- **Choice Overload / studi selai:** Meta-analisis Scheibehenne dkk. (2010) kesulitan mereplikasi efek dan menemukan rata-rata nol; efek sangat bergantung konteks (misalnya hilang saat pengguna menguasai domain atau saat pilihan disajikan dengan baik).
- **Zeigarnik Effect:** Meta-analisis 2025 membedakan efek memori (tidak terbukti) dari kecenderungan melanjutkan tugas/Ovsiankina (terbukti). Andalkan yang kedua, bukan yang pertama.
- **Miller's Law ("7±2"):** Estimasi modern (Cowan) lebih dekat ke ~4 chunk; jangan gunakan "7" sebagai batas desain kaku.
- **Aesthetic-Usability Effect:** Bekerja pada kesan pertama dan masalah usability minor; masalah serius tetap terasa saat penggunaan berulang, dan efek ini dapat membiaskan hasil usability testing.

**Rekomendasi penerapan bertahap:**
1. **Fondasi (terapkan selalu):** Jakob's Law, Fitts's Law, Hick's Law, Miller's Law/Chunking, Cognitive Load, dan prinsip Gestalt (Proximity, Similarity, Common Region, Uniform Connectedness, Prägnanz) — ini paling kokoh secara bukti dan berdampak luas pada usability dasar.
2. **Optimasi keterlibatan:** Goal-Gradient, Peak-End Rule, Doherty Threshold, Zeigarnik (versi resumption), Von Restorff, Serial Position — terapkan setelah fondasi kuat, ukur dengan A/B test.
3. **Etika sebagai batas:** Cognitive Bias, Parkinson's Law, dan Zeigarnik dapat disalahgunakan menjadi dark pattern (timer palsu, scarcity palsu, langganan sulit dibatalkan). Batasannya jelas — jika sebuah taktik menaikkan konversi jangka pendek tetapi mengorbankan kepercayaan jangka panjang, jangan gunakan.

**Ambang yang mengubah keputusan:** Validasi setiap penerapan dengan data pengguna nyata (analitik, usability testing, eye-tracking). Jika sebuah "hukum" tidak menghasilkan perbaikan terukur pada metrik tugas (task completion, error rate, waktu penyelesaian, konversi) dalam konteks produk Anda, perlakukan sebagai hipotesis yang gagal — bukan kebenaran yang harus dipaksakan.

## Sources

1. [Choice Overload | Laws of UX](https://lawsofux.com/choice-overload/)
2. [Designing Choice: Hick's Law. Whether ...](https://medium.com/@craigzdanowicz/designing-choice-hick-s-law-138e581f2120)
3. [Guide to The Paradox of Choice in Marketing: Description, Psychology, and Examples - Quality Lead Generation From The Lead Alchemists Agency](https://www.leadalchemists.com/marketing-psychology/paradox-of-choice/)
4. [Chunking | Laws of UX](https://lawsofux.com/chunking/)
5. [Cognitive Load | Laws of UX](https://lawsofux.com/cognitive-load/)
6. [Hick’s Law | Laws of UX](https://lawsofux.com/hicks-law/)
7. [Design Principles for Reducing Cognitive Load | Laws of UX](https://lawsofux.com/articles/2015/design-principles-for-reducing-cognitive-load/)
8. [Doherty Threshold | Laws of UX](https://lawsofux.com/doherty-threshold/)
9. [Doherty Threshold of \~400 ms. Respond fast enough that the user keeps… | by Nishkarsh Gupta | Bootcamp | Jan, 2026 | Medium](https://nishkarsh-ux.medium.com/doherty-threshold-of-400-ms-fe6bf5af077e)
10. [What is Fitts' law? UI examples and best practices - LogRocket Blog](https://blog.logrocket.com/ux-design/fitts-law-ui-examples-best-practices/)
11. [What Is Fitts’s Law? 2026 UX Guide, Formula & UI Examples](https://www.parallelhq.com/blog/what-fitts-s-law)
12. [Fitt's Law in UI/UX design - Arpit Batri - Medium](https://arpit-batri.medium.com/fitts-law-in-ui-ux-design-41fe6e71aa23)
13. [Home | Laws of UX](https://lawsofux.com/)
14. [Flow | Laws of UX](https://lawsofux.com/flow/)
15. [The goal gradient effect — How the psychological hack motivates us towards our goal | by Urvi Bhatia | UX Planet](https://uxplanet.org/the-goal-gradient-effect-5f29bb5b7e0d?gi=b3c5b7d72bd0)
16. [What is the Goal Gradient Effect?](https://www.choicehacking.com/2020/06/21/goal-gradient-effect/)
17. [Understanding Hick's Law and Its Application in UX Design](https://think.design/blog/understanding-hicks-law-ux-design/)
18. [Hick's Law – Keep it simple and straightforward](https://www.mindtheproduct.com/hicks-law-keep-it-simple-and-straightforward/)
19. [What Is Hick’s Law & Why Does It Matter for UX?](https://blog.hubspot.com/website/information-overload)
20. [Design principle: Hick’s Law — quick decision making | by Anton Nikolov | UX Planet](https://uxplanet.org/design-principles-hicks-law-quick-decision-making-3dcc1b1a0632?gi=a8dd827867f6)
21. [The Laws of Proximity and Common Region in UX Design | Software Country](https://softwarecountry.com/company/our-blog/laws-of-proximity-in-ui/)
22. [Gestalt Principles for Visual UI Design](https://www.uxtigers.com/post/gestalt-principles)
23. [Law of Common Region: Gestalt Principle & UX Design Examples | Uxcel](https://uxcel.com/blog/law-of-the-common-region-in-ux)
24. [Gestalt Principles: Proximity and Common Region in UX](https://katecodonnell.medium.com/gestalt-principles-proximity-and-common-region-in-ux-1349ac4b91f4)
25. [Law of Common Region | Laws of UX](https://lawsofux.com/law-of-common-region/)
26. [Law of Proximity | Laws of UX](https://lawsofux.com/law-of-proximity/)
27. [10 Gestalt Principles You Should Know: The Psychology of Design | Maze](https://maze.co/blog/gestalt-principles/)
28. [Gestalt Principles: Strategic Framework for UI/UX Leaders | Toptal®](https://www.toptal.com/designers/ui/gestalt-principles-of-design)
29. [Law of Uniform Connectedness in UX Design - GeeksforGeeks](https://www.geeksforgeeks.org/techtips/law-of-uniform-connectedness-in-ux-design/)
30. [Laws of UX. The Laws of UX are a collection of… | by Maryam | Bootcamp | Medium](https://medium.com/design-bootcamp/laws-of-ux-ee777cb8cbdd)
31. [Law of Uniform Connectedness - Think360 Studio](https://think360studio.com/blog/law-of-uniform-connectedness)
32. [“The Importance of Uniform Connectedness in UX Design” | by partnerwithash.com | Bootcamp | Medium](https://bootcamp.uxdesign.cc/the-importance-of-uniform-connectedness-in-ux-design-4fed8794ac43)
33. [What is the Law of Uniform Connectedness? — updated 2026 | IxDF](https://ixdf.org/literature/topics/law-of-uniform-connectedness)
34. [Law of Uniform Connectedness in UX Design - Yarsa DevBlog](https://blog.yarsalabs.com/law-of-uniform-connectedness-in-ux-design-real-life-examples-and-applications/)
35. [What Is the Law of Uniform Connectedness?? | FlowMapp design blog](https://www.flowmapp.com/blog/qa/law-of-uniform-connectedness)
36. [10 laws of UX. Using psychology to design better… | by Andra Cimpan | Medium](https://andra-cimpan.medium.com/10-laws-of-ux-87ee1c48368c)
37. [Miller's Law and Form Design | Atticus Li](https://atticusli.com/blog/posts/millers-law-form-design-working-memory-checkout/)
38. [Miller’s Law | Laws of UX](https://lawsofux.com/millers-law/)
39. [Occam’s Razor | Laws of UX](https://lawsofux.com/occams-razor/)
40. [Paradox of the Active User | Laws of UX](https://lawsofux.com/paradox-of-the-active-user/)
41. [Pareto Principle | Laws of UX](https://lawsofux.com/pareto-principle/)
42. [Parkinson’s Law in UX Design - GeeksforGeeks](https://www.geeksforgeeks.org/parkinsons-law-in-ux-design/)
43. [The laws of UX: 28 simple rules for better design | Nulab](https://nulab.com/learn/design-and-ux/laws-of-ux/)
44. [5 Essential Laws for UX Designers | by uxplanet.org | UX Planet](https://uxplanet.org/5-essential-laws-for-ux-designers-5ca70466faa1?gi=b73e6e705e67)
45. [Parkinson's Law. Here's a quick overview of one… - Arpit Batri](https://arpit-batri.medium.com/parkinsons-law-a7adafe599d6)
46. [Laws of UX: 23 UX Laws and Principles (With Examples) You Need to Know in 2025 | UXtweak](https://blog.uxtweak.com/ux-laws-and-principles/)
47. [Laws of UX: 6 Essential UX Laws With Practical Examples](https://codetheorem.co/blogs/laws-of-ux/)
48. [The UX Designer’s Dilemma: Parkinson’s Law in Action](https://designzig.com/parkinsons-law-in-ux-design/)
49. [Laws | Laws of UX](https://lawsofux.com/laws/page/3/)
50. [Incorporating the Peak-End Rule in Digital Product Design | by Tochi Louis | Bootcamp | Medium](https://bootcamp.uxdesign.cc/incorporating-the-peak-end-rule-in-digital-product-design-8566e24382f6)
51. [Peak-End Rule | Laws of UX](https://lawsofux.com/peak-end-rule/)
52. [Book Summary: Laws of UX by Jon Yablonski | by Wartelski. | Medium](https://medium.com/@wartelski/book-summary-laws-of-ux-by-jon-yablonski-cc7e33c7163f)
53. [Postel's Law: The Robustness Principle | UX/UI Principles](https://uxuiprinciples.com/en/principles/postels-law)
54. [Postel's Law - userfy - UX/UI Design Studio](https://userfy.net/glossary/postels-law/)
55. [Postel’s Law or The Robustness Principle in UX | Menta](https://www.grupomenta.com/blog/the-robustness-principle-how-postels-law-applies-to-ux-ui-design-and-development)
56. [UX Design Principle #005: Postel's Law | Perpetual Blog](https://www.perpetualny.com/blog/ux-design-principle-005-postels-law)
57. [Postel’s Law | Laws of UX](https://lawsofux.com/postels-law/)
58. [Postel’s Law — Robustness Principle in UX Design](https://www.cerridan.com/postels-law/)
59. [Serial Position Effect | Laws of UX](https://lawsofux.com/serial-position-effect/)
60. [Using the serial position effect in UX design - LogRocket Blog](https://blog.logrocket.com/ux-design/serial-position-effect-ux-design/)
61. [Using Serial Position Effect in UX Design - abtasty](https://www.abtasty.com/blog/using-serial-position-effect-ux-design/)
62. [What Is the Serial Position Effect? \[With Examples\]](https://careerfoundry.com/en/blog/ux-design/serial-position-effect/)
63. [9\. Tesler’s Law - Laws of UX \[Book\]](https://www.oreilly.com/library/view/laws-of-ux/9781492055303/ch09.html)
64. [Von Restorff Effect | Laws of UX](https://lawsofux.com/von-restorff-effect/)
65. [What is the Von Restorff Effect aka Isolation Effect - UX Laws](https://uxbrain.design/what-is-the-von-restorff-effect-aka-isolation-effect/)
66. [The Von Restorff Effect in UX design | by Charity Mbaka | Medium](https://charitymbaka.medium.com/the-von-restorff-effect-in-ux-design-ac03bb3fd28b)
67. [The Designer’s Guide to Von Restorff Effect | by Erkan Kerti | Prototypr](https://blog.prototypr.io/the-designers-guide-to-von-restorff-effect-4a0ef9a30443?gi=f555f1821f8e)
68. [Does the Von Restorff Effect Influence User Preference? – MeasuringU](https://measuringu.com/von-restorff/)
69. [Working Memory | Laws of UX](https://lawsofux.com/working-memory/)
70. [Zeigarnik Effect | Laws of UX](https://lawsofux.com/zeigarnik-effect/)
71. [The effects of Zeigarnik and Ovsyankina - UX-REPUBLIC](https://www.ux-republic.com/en/the-effects-of-zeigarnik-and-dovsyankina/)
72. [Zeigarnik effect](https://en.wikipedia.org/wiki/Zeigarnik_effect)
73. [Why Incomplete Tasks Keep Users Hooked: The Zeigarnik Effect in UX Design. | by Naveen Mathew K | Medium](https://medium.com/@naveen19mathew/why-incomplete-tasks-keep-users-hooked-the-zeigarnik-effect-in-ux-design-f40eba48f7f6)
74. [Understanding and applying the Zeigarnik effect - LogRocket Blog](https://blog.logrocket.com/ux-design/zeigarnik-effect/)
75. [UX laws and principles based on cognitive bias | by Sharvari | Bootcamp | Medium](https://bootcamp.uxdesign.cc/ux-laws-and-principles-based-on-cognitive-bias-6582822154b0)
