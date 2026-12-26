import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import '@/components/home/styles/doc-myarchery.css';
import { DocShell } from '@/components/doc/DocShell';
import { DocHero } from '@/components/doc/DocHero';
import {
  CaseBand,
  CaseFigure,
  CaseFigureGrid,
  CaseQuote,
  CaseSection,
  CaseStat,
  CaseStatGrid,
} from '@/components/CasePrimitives';
import { CaseFooter } from '@/components/CaseFooter';
import { T } from '@/components/T';
import {
  defaultLocale,
  locales,
  siteBaseUrl,
  type Locale,
} from '@/i18n/config';

/**
 * MyArchery case study on the Redline document system. Server component:
 * the bilingual copy is picked by <T> on the client; metadata is generated
 * per locale below.
 */

const ledeEn =
  'First digital archery platform in Indonesia. 8,000+ users, 550 clubs, 160 partners, 27 provinces. Scoring to certificates, everything inside one platform.';
const ledeId =
  'Platform digital panahan pertama di Indonesia. 8.000+ pengguna, 550 klub, 160 mitra, 27 provinsi. Dari skoring sampai sertifikat, semua dalam satu platform.';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const active = (hasLocale(locales, locale) ? locale : defaultLocale) as Locale;

  const title =
    active === 'id'
      ? 'MyArchery.id · Studi kasus · Oci Moerdani'
      : 'MyArchery.id · Case study · Oci Moerdani';
  const description = active === 'id' ? ledeId : ledeEn;

  const path = '/case/myarchery';
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [l, `${siteBaseUrl}/${l}${path}`]),
  );
  languages['x-default'] = `${siteBaseUrl}/${defaultLocale}${path}`;

  return {
    title,
    description,
    metadataBase: new URL(siteBaseUrl),
    alternates: { canonical: `${siteBaseUrl}/${active}${path}`, languages },
    openGraph: { title, description, type: 'website', siteName: 'ltmoerdani.com' },
  };
}

const releases = [
  {
    period: 'Oct 2021',
    en: 'Alpha release. The HUB Cibubur, "The HUB Scoring Games 2021"',
    id: 'Rilis alpha. The HUB Cibubur, "The HUB Scoring Games 2021"',
  },
  {
    period: 'Mar 2022',
    en: 'Public 1.0. Pengprov Perpani Jakarta, 4-series "Jakarta Series"',
    id: 'Rilis publik 1.0. Pengprov Perpani Jakarta, 4 seri "Jakarta Series"',
  },
  {
    period: 'Jul 2022',
    en: 'Public 2.0. Full end-to-end system for Jakarta Series #2',
    id: 'Rilis publik 2.0. Sistem end-to-end penuh untuk Jakarta Series #2',
  },
  {
    period: 'Sep 2022',
    en: 'Public 2.1. Jakarta Series #3',
    id: 'Rilis publik 2.1. Jakarta Series #3',
  },
  {
    period: 'Nov 2022',
    en: 'Public 2.2. Jakarta Series 2022 finale',
    id: 'Rilis publik 2.2. Penutup Jakarta Series 2022',
  },
  {
    period: 'Dec 2022',
    en: 'Public 2.3 and 2.4. Sumbawa Barat and Purwakarta championships',
    id: 'Rilis publik 2.3 dan 2.4. Kejuaraan Sumbawa Barat dan Purwakarta',
  },
  {
    period: 'Early 2024',
    en: 'Booking core focus. Seamless registration integrated with IANSEO scoring',
    id: 'Fokus pada booking. Registrasi seamless terintegrasi dengan skoring IANSEO',
  },
  {
    period: 'Aug 2024',
    en: 'First international event. 161 teams, 8 countries. MyArchery handles registration and payment, IANSEO handles scoring',
    id: 'Event internasional pertama. 161 tim, 8 negara. MyArchery urus registrasi dan pembayaran, IANSEO urus skoring',
  },
];

const bowCategories = [
  { label: 'National / Standard Bow', value: '2,170' },
  { label: 'Barebow', value: '1,232' },
  { label: 'Compound', value: '480' },
  { label: 'Recurve', value: '378' },
  { label: 'Horsebow / Traditional', value: '107' },
];

const divisions = [
  { label: 'U-17', value: '2,717' },
  { label: 'Open', value: '2,086' },
  { label: 'Military', value: '112' },
  { label: 'Master', value: '19' },
];

type Feature = {
  num: string;
  titleEn: string;
  titleId: string;
  bodyEn: string;
  bodyId: string;
  mediaSrc?: string;
  mediaAltEn?: string;
  mediaAltId?: string;
  mediaCaptionEn?: string;
  mediaCaptionId?: string;
  mediaWidth?: number;
  mediaHeight?: number;
};

const features: Feature[] = [
  {
    num: '01',
    titleEn: 'Live Scoring',
    titleId: 'Skoring Langsung',
    bodyEn:
      'Real-time scores on TV screens configurable per category and session. Officials input via mobile. Scan QR, verify archer, enter per-arrow score, submit. The scoreboard updates while the next archer is still shooting.',
    bodyId:
      'Skor real-time di layar TV, bisa diatur per kategori dan per sesi. Official input via mobile. Scan QR, verifikasi atlet, input skor per rambahan, submit. Papan skor update saat pemanah berikutnya masih membidik.',
    mediaSrc: '/myarchery-live-score-operations.png',
    mediaAltEn: 'Live score control room and on-site operations',
    mediaAltId: 'Ruang kontrol skor live dan operasi di lokasi',
    mediaCaptionEn: 'Live score control plus venue-side operations',
    mediaCaptionId: 'Kontrol live score plus operasi di venue',
    mediaWidth: 2656,
    mediaHeight: 1154,
  },
  {
    num: '02',
    titleEn: 'Target Butt Seeding',
    titleId: 'Seating Bantalan',
    bodyEn:
      'Automatic participant distribution across target butts. If two archers from the same club land on the same butt, the system warns you. This single feature eliminated the most common fairness complaint in archery events.',
    bodyId:
      'Distribusi peserta otomatis ke bantalan. Kalau dua atlet dari klub yang sama dapat bantalan yang sama, sistem memperingatkan. Satu fitur ini menghilangkan keluhan fairness paling umum di event panahan.',
  },
  {
    num: '03',
    titleEn: 'IRAT Scoring System',
    titleId: 'Sistem Skoring IRAT',
    bodyEn:
      'Index Rata-Rata. Two qualification sessions, three elimination sessions. The algorithm measures ability, not just luck. Results appear in a live leaderboard that updates after every end.',
    bodyId:
      'Index Rata-Rata. Dua sesi kualifikasi, tiga sesi eliminasi. Algoritma mengukur kemampuan, bukan sekadar keberuntungan. Hasil muncul di leaderboard live yang update setelah setiap babak.',
  },
  {
    num: '04',
    titleEn: 'E-Certificates & ID Cards',
    titleId: 'Sertifikat & ID Card Digital',
    bodyEn:
      'Auto-generated digital certificates with customizable templates. Participant ID cards with QR codes for check-in. Bulk download per club or category. The certificate generator alone saves organizers three days of work per event.',
    bodyId:
      'Sertifikat digital otomatis dengan template yang bisa diatur. ID Card peserta dengan QR code untuk check-in. Download massal per klub atau kategori. Generator sertifikat saja menghemat tiga hari kerja penyelenggara per event.',
  },
  {
    num: '05',
    titleEn: 'Elimination Brackets',
    titleId: 'Bagan Eliminasi',
    bodyEn:
      'Visual elimination bracket that auto-populates from qualification results. Supports individual and team categories. Printable scoresheets included. What used to take an hour with marker on paper now takes zero minutes.',
    bodyId:
      'Bagan eliminasi visual yang terisi otomatis dari hasil kualifikasi. Mendukung kategori individu dan beregu. Scoresheet siap cetak. Yang dulu makan waktu sejam dengan spidol di kertas, sekarang nol menit.',
  },
  {
    num: '06',
    titleEn: 'Jakarta Series Ranking',
    titleId: 'Pemeringkatan Jakarta Series',
    bodyEn:
      'Multi-event series leaderboard across 4-series Jakarta 2022 competition. Accessible via web and mobile. Athletes track their standing across the season without asking the organizer for updates.',
    bodyId:
      'Leaderboard multi-event lintas 4 seri kompetisi Jakarta 2022. Bisa diakses via web dan mobile. Atlet melacak peringkat mereka sepanjang musim tanpa harus nanya penyelenggara.',
    mediaSrc: '/myarchery-series-leaderboard.png',
    mediaAltEn:
      'Jakarta Series ranking and leaderboard experience across laptop and mobile',
    mediaAltId:
      'Tampilan peringkat dan leaderboard Jakarta Series di laptop dan ponsel',
    mediaCaptionEn: 'Leaderboard layer that made multi-series competition traceable',
    mediaCaptionId: 'Lapisan leaderboard yang membuat kompetisi multi-series bisa dilacak',
    mediaWidth: 2864,
    mediaHeight: 1100,
  },
  {
    num: '07',
    titleEn: 'Financial Reports',
    titleId: 'Laporan Keuangan',
    bodyEn:
      'Integrated payment gateway (Midtrans). Auto-generated financial reports per event. Revenue breakdown by registration fees, early bird, WNA and official fees. The reports come out as PDF, ready for audit.',
    bodyId:
      'Payment gateway terintegrasi (Midtrans). Laporan keuangan auto-generate per event. Rincian revenue per biaya registrasi, early bird, biaya WNA dan official. Laporan keluar sebagai PDF, siap diaudit.',
  },
  {
    num: '08',
    titleEn: 'DOS Dashboard',
    titleId: 'Dashboard DOS',
    bodyEn:
      'Director of Shooting dashboard accessible from anywhere. Category winners, elimination results, club medal standings. Real-time. No paper. No phone calls asking who won what.',
    bodyId:
      'Dashboard Director of Shooting bisa diakses dari mana saja. Pemenang per kategori, hasil eliminasi, perolehan medali klub. Real-time. Tanpa kertas. Tanpa telepon nanya siapa juara.',
  },
];

const achievements = [
  {
    num: '01',
    titleEn: 'First platform in its category',
    titleId: 'Platform pertama di kategorinya',
    bodyEn:
      '1st to market for digital archery event management in Indonesia. 100 percent made in Indonesia. No foreign competitor existed in this niche.',
    bodyId:
      'Pertama di pasar untuk manajemen event panahan digital di Indonesia. 100 persen made in Indonesia. Tidak ada kompetitor asing di niche ini.',
  },
  {
    num: '02',
    titleEn: 'Exclusive government collaborations',
    titleId: 'Kolaborasi pemerintah eksklusif',
    bodyEn:
      'Exclusive partnerships with Pemprov DKI Jakarta (2022) and Pengprov Jawa Barat (2023). Two of the most active archery provinces run their events exclusively on MyArchery.',
    bodyId:
      'Kemitraan eksklusif dengan Pemprov DKI Jakarta (2022) dan Pengprov Jawa Barat (2023). Dua provinsi panahan paling aktif menjalankan event mereka eksklusif di MyArchery.',
  },
  {
    num: '03',
    titleEn: 'International scale proven',
    titleId: 'Terbukti skala internasional',
    bodyEn:
      'Grand Triumph 2024: 1,000+ participants, 161 teams, 8 countries. MyArchery handled registration and payment for an event of global caliber.',
    bodyId:
      'Grand Triumph 2024: 1.000+ peserta, 161 tim, 8 negara. MyArchery menangani registrasi dan pembayaran untuk event berkaliber global.',
  },
  {
    num: '04',
    titleEn: 'Operational impact that organizers feel',
    titleId: 'Dampak operasional yang dirasakan penyelenggara',
    bodyEn:
      '99 percent score accuracy. Event documents generated in under 15 minutes. 200 registration slots filled in 24 hours. Paperless, real-time, accessible from anywhere.',
    bodyId:
      '99 persen akurasi skor. Dokumen event selesai dalam 15 menit. 200 slot registrasi terisi dalam 24 jam. Paperless, real-time, bisa diakses dari mana saja.',
  },
  {
    num: '05',
    titleEn: 'National athlete database built from scratch',
    titleId: 'Database atlet nasional dibangun dari nol',
    bodyEn:
      '4,205 active athletes, 234 officials, across 27 provinces. Five bow categories, four divisions. The largest digital archery database in Indonesia, built event by event.',
    bodyId:
      '4.205 atlet aktif, 234 official, di 27 provinsi. Lima kategori busur, empat divisi. Database panahan digital terbesar di Indonesia, dibangun event demi event.',
  },
];

const futureModules = [
  {
    num: '01',
    titleEn: 'Club Management',
    titleId: 'Manajemen Klub',
    bodyEn:
      'Digital membership cards, training schedules, Perpani integration, achievement tracking, and reward badges.',
    bodyId:
      'Kartu anggota digital, jadwal latihan, integrasi Perpani, pelacakan prestasi, dan lencana penghargaan.',
  },
  {
    num: '02',
    titleEn: 'Ranking Management',
    titleId: 'Manajemen Peringkat',
    bodyEn:
      'National selection & championship management, multi-level points and ranking system for athletes, clubs, and regions.',
    bodyId:
      'Manajemen seleksi nasional & kejuaraan, sistem poin dan peringkat multi-level untuk atlet, klub, dan daerah.',
  },
  {
    num: '03',
    titleEn: 'Venue Management',
    titleId: 'Manajemen Venue',
    bodyEn:
      'Online venue booking, member management, training schedules, equipment inventory, venue analytics.',
    bodyId:
      'Pemesanan venue online, manajemen anggota, jadwal latihan, inventaris peralatan, analitik venue.',
  },
  {
    num: '04',
    titleEn: 'Archery Virtual Assistant',
    titleId: 'Asisten Virtual Panahan',
    bodyEn:
      'AI-powered real-time feedback on posture and technique, interactive tutorials, community forums, progress analytics.',
    bodyId:
      'Umpan balik real-time berbasis AI untuk postur dan teknik, tutorial interaktif, forum komunitas, analitik progres.',
  },
];

export default async function MyArcheryCase({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <DocShell
      footer={
        <CaseFooter
          prev={{
            href: '/case/pro-archery',
            en: 'Prev: PRO Archery',
            id: 'Sebelumnya: PRO Archery',
          }}
          next={{
            href: '/case/opencode',
            en: 'Next: OpenCode for Copilot Chat',
            id: 'Berikutnya: OpenCode for Copilot Chat',
          }}
        />
      }
    >
      <DocHero
        noteEn="Case study · Co-founder and builder · Side project, now market standard"
        noteId="Studi kasus · Co-founder dan builder · Proyek sampingan, kini standar pasar"
        titleEn="MyArchery.id"
        titleId="MyArchery.id"
        ledeEn={ledeEn}
        ledeId={ledeId}
        logo={
          <img
            src="/myarchery-logo.svg"
            alt=""
            aria-hidden="true"
            width={181}
            height={35}
          />
        }
      >
        <CaseStatGrid>
          <CaseStat value="8,000+" labelEn="Active users" labelId="Pengguna aktif" />
          <CaseStat value="550+" labelEn="Archery clubs" labelId="Klub panahan" />
          <CaseStat value="Rp 1.7B+" labelEn="GMV processed" labelId="GMV diproses" />
          <CaseStat value="27" labelEn="Provinces" labelId="Provinsi" />
        </CaseStatGrid>
      </DocHero>

      <CaseSection
        titleEn="Built from inside the sport"
        titleId="Dibangun dari dalam olahraganya"
      >
        <T
          en={
            <>
              I started as an archery enthusiast. Showed up at events, watched
              how clubs ran things, saw the chaos first-hand. That was enough
              to start building. But the deeper I got into product development,
              the more I realized I needed to understand the sport from the
              inside out. So I got serious: obtained a{" "}
              <strong>Grade C archery judge license</strong> in 2025, took on
              the role of <strong>Wakabid Media &amp; Database at Perpani Jakarta Timur</strong>,
              the city-level federation. Not because I wanted to be a judge.
              Because product-market fit demands that you go all the way in. My
              co-founder Aditya Priyantoro was already deep in it: ranked #1
              Barebow Jakarta in the 2022 Jakarta Series. He shoots. I study the
              system that scores him. Between the two of us, the product gets
              the sport from every angle.
            </>
          }
          id={
            <>
              Saya mulai sebagai penggiat panahan. Datang ke event, lihat
              bagaimana klub menjalankan semuanya, menyaksikan kekacauan
              langsung. Itu cukup untuk mulai membangun. Tapi semakin dalam saya
              di development produk, semakin saya sadar perlu memahami olahraga
              ini dari dalam. Maka saya serius: ambil{" "}
              <strong>lisensi juri panahan Grade C</strong> di tahun 2025,
              menjabat sebagai{" "}
              <strong>Wakabid Media &amp; Database di Perpani Jakarta Timur</strong>,
              federasi tingkat kota. Bukan karena saya ingin jadi juri. Tapi
              karena product-market fit menuntut Anda untuk masuk sepenuhnya.
              Co-founder saya Aditya Priyantoro sudah lebih dulu di dalam:
              Peringkat #1 Barebow Jakarta di Jakarta Series 2022. Dia memanah.
              Saya mempelajari sistem yang menskornya. Antara kami berdua,
              produk ini mencakup olahraga dari semua sudut.
            </>
          }
        />
      </CaseSection>

      <CaseFigureGrid cols={3}>
        <CaseFigure
          src="/myarchery-inside-sport-judge-portrait.png"
          altEn="Portrait during on-site judging duty at an archery event"
          altId="Potret saat bertugas sebagai juri di lokasi event panahan"
          width={1454}
          height={1464}
          captionEn="On-site judge perspective, close to daily event operations"
          captionId="Perspektif juri di lapangan, dekat dengan operasi event harian"
        />
        <CaseFigure
          src="/myarchery-inside-sport-field-operations-view.png"
          altEn="Field operations view from judge and organizer desk during competition day"
          altId="Sudut pandang operasi lapangan dari meja juri dan organizer saat hari kompetisi"
          width={1354}
          height={1446}
          captionEn="Judge and organizer desk view when competition is running"
          captionId="Sudut pandang meja juri dan organizer saat kompetisi berjalan"
        />
        <CaseFigure
          src="/myarchery-inside-sport-target-line-judging.png"
          altEn="Judge at the target line validating arrows and recording results"
          altId="Juri di garis target memvalidasi anak panah dan mencatat hasil"
          width={1392}
          height={1374}
          captionEn="Target-line judging: validation and score integrity"
          captionId="Penjurian di garis target: validasi dan integritas skor"
        />
        <CaseFigure
          src="/myarchery-inside-sport-judge-lane-19.png"
          altEn="Judge lane assignment during live competition session"
          altId="Penugasan lane juri saat sesi kompetisi berlangsung"
          width={1454}
          height={1464}
          captionEn="Live lane assignment and scoring supervision on the field"
          captionId="Pengawasan lane dan skoring langsung di lapangan"
        />
        <CaseFigure
          src="/myarchery-inside-sport-laptop-ops-desk.png"
          altEn="Operating laptop desk during live event execution"
          altId="Meja kerja laptop saat event berjalan langsung"
          width={1204}
          height={1200}
          captionEn="Live operations desk: monitoring and updating event flow"
          captionId="Meja operasi live: monitoring dan update alur event"
        />
        <CaseFigure
          src="/myarchery-inside-sport-laptop-printer-station.png"
          altEn="Laptop and printer station used to support field logistics"
          altId="Stasiun laptop dan printer untuk mendukung logistik lapangan"
          width={1220}
          height={1302}
          captionEn="Field logistics station for documents and technical support"
          captionId="Pos logistik lapangan untuk dokumen dan dukungan teknis"
        />
      </CaseFigureGrid>

      <CaseSection
        titleEn="The problem was everywhere"
        titleId="Masalahnya ada di mana-mana"
      >
        <T
          en="A club wants to run a tournament. They open WhatsApp, create a group. Participants send name, class, distance in one long thread. Someone volunteers to type everything into Google Forms. Another person handles bank transfers by checking screenshots. Ianseo handles the scoring, except Ianseo was built for a different country's federation and nothing connects. The bracket seeding? A whiteboard marker that keeps drying out. By the end, the organizer spends more time reconciling spreadsheets than watching archers shoot. This is how every event ran, not five years ago, last year."
          id="Ada klub mau bikin turnamen. Buka WhatsApp, bikin grup. Peserta kirim nama, kelas, jarak dalam satu thread panjang. Ada yang rela ngetik semua ke Google Form. Orang lain urus transfer bank dengan cek screenshot. Ianseo untuk skoring, tapi Ianseo dibuat untuk federasi negara lain dan tidak ada yang nyambung. Seeding bantalan? Spidol whiteboard yang tintanya habis. Di akhir, penyelenggara lebih sibuk mencocokkan spreadsheet daripada nonton atlet memanah. Beginilah cara setiap event berjalan, bukan lima tahun lalu, tahun kemarin."
        />
      </CaseSection>

      <CaseSection
        titleEn="Alpha to market standard"
        titleId="Dari alpha jadi standar pasar"
      >
        <T
          en={
            <>
              October 2021: The HUB Cibubur. One event, one club. Scoring tool,
              that was it. By December 2022 the platform had run 39 events,
              processed 21,000 transactions worth Rp 1.7 billion. A database
              of 4,205 active athletes across 27 provinces.{" "}
              <strong>I didn&apos;t plan for any of this.</strong> I built a
              scoring tool. What grew out of it is something else: the operating
              system for archery events in Indonesia. I say "operating
              system" carefully. Not a metaphor. Clubs literally cannot
              run their events without it now. That both terrifies and
              vindicates me.
            </>
          }
          id={
            <>
              Oktober 2021: The HUB Cibubur. Satu event, satu klub. Alat skoring,
              itu saja. Pada Desember 2022 platform sudah menjalankan 39 event,
              memproses 21.000 transaksi senilai Rp 1,7 miliar. Database 4.205
              atlet aktif di 27 provinsi.{" "}
              <strong>Saya tidak merencanakan semua ini.</strong> Saya bikin
              alat skoring. Yang tumbuh dari situ adalah sesuatu yang lain:
              sistem operasi event panahan di Indonesia. Saya bilang
              "sistem operasi" dengan hati-hati. Bukan metafora.
              Klub benar-benar tidak bisa menjalankan event tanpa ini sekarang.
              Itu menakutkan sekaligus memuaskan.
            </>
          }
        />
      </CaseSection>

      <CaseSection
        titleEn="CPO perspective: the build order"
        titleId="Perspektif CPO: urutan membangun"
      >
        <T
          en={
            <>
              Everyone asked for the marketplace. Browse events, register, pay.
              That is what people imagine an archery platform should be. I said
              no. Took two months to explain why. The operational core was
              broken. Clubs could not score reliably. Registration meant
              manually checking 200 names against bank screenshots. Certificates
              took days, sometimes weeks. A consumer marketplace would have made
              the same chaos visible to more people. So I rebuilt from the
              inside out. Scoring engine first: the hardest technical problem,
              the one Ianseo solved for other countries but not ours. Then
              registration and payment. Then certificates and reports. Only
              then, the marketplace on top. Each layer enabled the next.{" "}
              <strong>The consumer marketplace shipped last, not first.</strong>{" "}
              That decision still gets questioned. But the people who run events
              understand. They are the ones who told me, finally, someone built
              the thing we actually needed.
            </>
          }
          id={
            <>
              Semua orang minta marketplace. Cari event, daftar, bayar. Itu yang
              orang bayangkan dari platform panahan. Saya bilang tidak. Butuh
              dua bulan untuk menjelaskan kenapa. Inti operasionalnya rusak.
              Klub tidak bisa menskor dengan andal. Registrasi artinya
              mencocokkan 200 nama dengan screenshot transfer manual.
              Sertifikat butuh berhari-hari, kadang berminggu-minggu. Marketplace
              konsumen hanya akan menampilkan kekacauan yang sama ke lebih
              banyak orang. Jadi saya bangun dari dalam ke luar. Mesin skoring
              dulu: masalah teknis terberat, yang Ianseo selesaikan untuk negara
              lain tapi tidak untuk kita. Lalu registrasi dan pembayaran. Lalu
              sertifikat dan laporan. Baru setelah itu marketplace di atasnya.
              Setiap lapisan memungkinkan lapisan berikutnya.{" "}
              <strong>Marketplace konsumen dirilis paling akhir, bukan paling awal.</strong>{" "}
              Keputusan itu masih dipertanyakan. Tapi orang yang menjalankan
              event paham. Merekalah yang bilang, akhirnya, ada yang membangun
              yang benar-benar kami butuhkan.
            </>
          }
        />
      </CaseSection>

      <CaseSection
        titleEn="What running an event looks like"
        titleId="Seperti apa menjalankan event"
      >
        <T
          en={
            <>
              An organizer logs in and creates an event in five steps. General
              info: banner, date, venue. Registration fees: including early
              bird tiers. Competition categories: class, distance, individual
              or team. Match rules: club ranking calculations, medal criteria.
              Schedule. The system generates everything from that
              configuration. Registration page, payment integration, bracket
              seeding. If athletes from the same club end up on the same target
              butt, the system warns you. On event day, officials scan QR codes
              from ID cards. Enter scores per arrow through a mobile app. The
              live score appears on TV screens in real time. No paper, no
              whiteboard marker. After the event, e-certificates, ID cards, and
              financial reports generate in under 15 minutes. The entire
              lifecycle, from announcement to medal standing, runs inside one
              platform. This is the part that sounds like a pitch. It is not a
              pitch. It is literally what happens.
            </>
          }
          id={
            <>
              Penyelenggara login dan buat event dalam lima langkah. Info umum:
              banner, tanggal, venue. Biaya registrasi: termasuk early bird.
              Kategori lomba: kelas, jarak, individu atau beregu. Aturan
              bertanding: kalkulasi peringkat klub, kriteria medali. Jadwal.
              Sistem generate semuanya dari konfigurasi itu. Halaman
              pendaftaran, integrasi pembayaran, seeding bantalan. Kalau atlet
              dari klub yang sama dapat bantalan yang sama, sistem
              memperingatkan. Hari-H, official scan QR code dari ID Card. Input
              skor per rambahan lewat aplikasi mobile. Skor live muncul di layar
              TV real-time. Tanpa kertas, tanpa spidol whiteboard. Setelah
              event, e-certificate, ID Card, dan laporan keuangan selesai dalam
              15 menit. Seluruh siklus, dari pengumuman hingga medal standing,
              berjalan dalam satu platform. Ini bagian yang terdengar seperti
              promosi. Bukan promosi. Ini yang benar-benar terjadi.
            </>
          }
        />
      </CaseSection>

      <CaseBand>
        <CaseFigure
          src="/myarchery-dashboard-scoring-suite-v2.png"
          altEn="MyArchery organizer dashboard and scoring suite used in live competitions"
          altId="Dashboard organizer dan rangkaian skoring MyArchery yang dipakai dalam kompetisi langsung"
          width={1298}
          height={920}
          captionEn="Organizer dashboard and scoring surfaces used on event day"
          captionId="Dashboard organizer dan permukaan skoring yang dipakai saat hari-H"
        />
      </CaseBand>

      {/* Release timeline */}
      <CaseSection titleEn="Release timeline" titleId="Linimasa rilis">
        <ol className="ma-ledger">
          {releases.map((release) => (
            <li className="ma-row" key={release.period}>
              <span className="ma-row__num num">{release.period}</span>
              <p className="ma-row__body">
                <T en={release.en} id={release.id} />
              </p>
            </li>
          ))}
        </ol>
        <p className="ma-note">
          <T
            en="6 major releases in 14 months. Alpha to multi-province adoption."
            id="6 rilis besar dalam 14 bulan. Dari alpha ke adopsi multi-provinsi."
          />
        </p>
      </CaseSection>

      <CaseFigureGrid cols={2}>
        <CaseFigure
          src="/myarchery-poster-jakarta-series-2022.png"
          altEn="Jakarta Series 2022 competition campaign poster"
          altId="Poster kampanye kompetisi Jakarta Series 2022"
          width={610}
          height={854}
        />
        <CaseFigure
          src="/myarchery-poster-west-java-league-2023.png"
          altEn="West Java Archery League 2023 campaign poster"
          altId="Poster kampanye West Java Archery League 2023"
          width={626}
          height={854}
        />
      </CaseFigureGrid>

      {/* Athlete demographics */}
      <CaseSection
        titleEn="Who uses MyArchery"
        titleId="Siapa yang pakai MyArchery"
      >
        <div className="ma-cols">
          <div>
            <h3>
              <T en="By bow category" id="Per kategori busur" />
            </h3>
            <dl className="ma-kv">
              {bowCategories.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd className="num">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3>
              <T en="By division" id="Per divisi" />
            </h3>
            <dl className="ma-kv">
              {divisions.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd className="num">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </CaseSection>

      {/* Live features, ruled as one ledger instead of cards */}
      <CaseSection titleEn="Live features" titleId="Fitur yang sudah aktif">
        <p className="ma-secondary">
          <T
            en="44 features shipped across event management and marketplace. Each one solving a specific operational pain point, not a hypothetical one."
            id="44 fitur dirilis di event management dan marketplace. Masing-masing menyelesaikan pain point operasional spesifik, bukan yang hipotetis."
          />
        </p>
        <ol className="ma-ledger">
          {features.map((feature) => (
            <li
              className={`ma-row${feature.mediaSrc ? ' ma-row--media' : ''}`}
              key={feature.num}
            >
              <span className="ma-row__num num">{feature.num}</span>
              <div>
                <h3>
                  <T en={feature.titleEn} id={feature.titleId} />
                </h3>
                <p className="ma-row__body">
                  <T en={feature.bodyEn} id={feature.bodyId} />
                </p>
                {feature.mediaSrc && feature.mediaAltEn && feature.mediaAltId && (
                  <CaseFigure
                    src={feature.mediaSrc}
                    altEn={feature.mediaAltEn}
                    altId={feature.mediaAltId}
                    captionEn={feature.mediaCaptionEn}
                    captionId={feature.mediaCaptionId}
                    width={feature.mediaWidth}
                    height={feature.mediaHeight}
                  />
                )}
              </div>
            </li>
          ))}
        </ol>
      </CaseSection>

      <CaseBand>
        <CaseFigure
          src="/myarchery-mobile-scoring-flow.png"
          altEn="Mobile workflow from login, QR check-in, to score submission"
          altId="Alur kerja mobile dari login, check-in QR, sampai pengiriman skor"
          width={3024}
          height={1086}
          captionEn="Mobile scoring flow from check-in to submit"
          captionId="Alur skoring mobile dari check-in sampai submit"
        />
        <div className="ma-badges">
          <a
            className="ma-badge"
            href="https://play.google.com/store/apps/details?id=com.adminmyarchery&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              locale === 'id'
                ? 'Unduh MyArchery Organizer di Google Play'
                : 'Download MyArchery Organizer on Google Play'
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/google-play-badge-v2.png"
              alt=""
              width={2000}
              height={593}
              loading="lazy"
            />
          </a>
          <a
            className="ma-badge"
            href="https://apps.apple.com/my/app/myarchery-organizer/id1637413642?l=ms"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              locale === 'id'
                ? 'Unduh MyArchery Organizer di App Store'
                : 'Download MyArchery Organizer on the App Store'
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/app-store-badge.svg"
              alt=""
              width={120}
              height={40}
              loading="lazy"
            />
          </a>
        </div>
      </CaseBand>

      <CaseSection
        titleEn="Trusted by clubs, associations, and vendors"
        titleId="Dipercaya klub, asosiasi, dan vendor"
      >
        <T
          en="Perpani Jaya DKI Jakarta. Perpani Kab. Kebumen. PRO Archery Shop. The HUB (Equestrian-Archery-Coffee). FAST Archery Sport Team. Barebow Karawang. BXP Archery Range. TAC Indonesia. Kujang Archery. Victory Archery Club. San Archery Club Sunnah Sport. Monster Wing Vanes. Queen Archery Proshop. Exclusive collaboration with Pemprov DKI Jakarta in 2022. Pengprov Jawa Barat in 2023. I list them because each name paid real money to use the platform. Not a pilot. Not a partnership MoU. Actual event registrations."
          id="Perpani Jaya DKI Jakarta. Perpani Kab. Kebumen. PRO Archery Shop. The HUB (Equestrian-Archery-Coffee). FAST Archery Sport Team. Barebow Karawang. BXP Archery Range. TAC Indonesia. Kujang Archery. Victory Archery Club. San Archery Club Sunnah Sport. Monster Wing Vanes. Queen Archery Proshop. Kolaborasi eksklusif dengan Pemprov DKI Jakarta tahun 2022. Pengprov Jawa Barat tahun 2023. Saya sebut satu per satu karena masing-masing bayar betulan untuk pakai platform. Bukan pilot. Bukan MoU kemitraan. Registrasi event beneran."
        />
      </CaseSection>

      <CaseBand>
        <CaseFigure
          src="/myarchery-partner-campaign.png"
          altEn="MyArchery partner campaign with club and vendor brands"
          altId="Kampanye mitra MyArchery bersama merek klub dan vendor"
          width={2393}
          height={1184}
          captionEn="Partnership campaign used for clubs and vendor onboarding"
          captionId="Kampanye partnership untuk onboarding klub dan vendor"
        />
        <div className="ma-logos">
          <CaseFigure
            src="/grand-triumph-logo.svg"
            altEn="Grand Triumph event logo"
            altId="Logo event Grand Triumph"
            width={764}
            height={660}
          />
          <CaseFigure
            src="/perpani-jawa-barat-logo.png"
            altEn="Perpani Jawa Barat emblem"
            altId="Lambang Perpani Jawa Barat"
            width={600}
            height={600}
          />
          <CaseFigure
            src="/perpani-jakarta-timur-logo.png"
            altEn="Perpani Jakarta Timur emblem"
            altId="Lambang Perpani Jakarta Timur"
            width={9141}
            height={8145}
          />
          <CaseFigure
            src="/perpani-kebumen-logo.png"
            altEn="Perpani Kebumen emblem"
            altId="Lambang Perpani Kebumen"
            width={1080}
            height={1080}
          />
          <CaseFigure
            src="/perpani-dki-jakarta-logo.jpg"
            altEn="Perpani DKI Jakarta emblem"
            altId="Lambang Perpani DKI Jakarta"
            width={225}
            height={224}
          />
        </div>
      </CaseBand>

      {/* Data snapshot */}
      <CaseSection titleEn="What the data says" titleId="Angkanya seperti ini">
        <dl className="ma-metrics">
          <div className="ma-metric">
            <dt>
              <T
                en="Active users buy 2× more events"
                id="Pengguna aktif beli 2× lebih banyak event"
              />
            </dt>
            <dd className="num">70%</dd>
          </div>
          <div className="ma-metric">
            <dt>
              <T
                en="Score calculation accuracy"
                id="Akurasi perhitungan skor"
              />
            </dt>
            <dd className="num">99%</dd>
          </div>
          <div className="ma-metric">
            <dt>
              <T
                en="200 slots filled in one day"
                id="200 slot terisi dalam sehari"
              />
            </dt>
            <dd className="num">24h</dd>
          </div>
          <div className="ma-metric">
            <dt>
              <T
                en="Generate all event documents"
                id="Generate semua berkas event"
              />
            </dt>
            <dd className="num">15 min</dd>
          </div>
        </dl>
      </CaseSection>

      <CaseSection
        titleEn="Going international: the IANSEO integration"
        titleId="Melangkah internasional: integrasi IANSEO"
      >
        <T
          en={
            <>
              Early 2024, we made a call: booking is the core. Not scoring, not
              marketplace. Booking. The registration flow from start to finish,
              seamless. That decision led to the first real test: Grand Triumph
              2024, an international indoor archery championship in Yogyakarta.
              Over 1,000 participants. 161 teams from 8 countries: Indonesia,
              Thailand, Malaysia, Philippines, Singapore, India, South Korea,
              Canada. MyArchery handled registration and payment. IANSEO handled
              scoring. Two systems, one event, zero friction. The organizers
              didn&apos;t have to reconcile anything. Athletes registered, paid,
              got their target assignments. IANSEO picked up the data and ran
              the scoring. This was the proof: the platform can be the
              registration layer for any scoring system. Not just ours. The
              world uses IANSEO. Now we plug into it.
            </>
          }
          id={
            <>
              Awal 2024, kami putuskan: booking adalah inti. Bukan skoring, bukan
              marketplace. Booking. Alur registrasi dari awal sampai akhir,
              seamless. Keputusan itu langsung diuji: Grand Triumph 2024,
              kejuaraan panahan indoor internasional di Yogyakarta. Lebih dari
              1.000 peserta. 161 tim dari 8 negara: Indonesia, Thailand,
              Malaysia, Filipina, Singapura, India, Korea Selatan, Kanada.
              MyArchery urus registrasi dan pembayaran. IANSEO urus skoring. Dua
              sistem, satu event, nol gesekan. Penyelenggara tidak perlu
              merekonsiliasi apa pun. Atlet daftar, bayar, dapat bantalan.
              IANSEO ambil data dan jalankan skoring. Ini buktinya: platform
              bisa jadi lapisan registrasi untuk sistem skoring apa pun. Bukan
              cuma milik kita. Dunia pakai IANSEO. Sekarang kami colok ke sana.
            </>
          }
        />
      </CaseSection>

      <CaseBand>
        <div className="ma-cta">
          <a
            className="h-btn h-btn--primary"
            href="https://grandtriumph.id/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <T en="Grand Triumph 2024 event site" id="Situs event Grand Triumph 2024" />{' '}
            <span aria-hidden="true">↗</span>
          </a>
          <a
            className="h-btn"
            href="https://ianseo.net/Details.php?toId=19090"
            target="_blank"
            rel="noopener noreferrer"
          >
            <T en="Results on IANSEO" id="Hasil di IANSEO" />{' '}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </CaseBand>

      {/* Achievements */}
      <CaseSection titleEn="Achievements" titleId="Pencapaian">
        <p className="ma-secondary">
          <T
            en="The numbers that validated the thesis. Not projections. Actual results from real events."
            id="Angka yang memvalidasi tesisnya. Bukan proyeksi. Hasil nyata dari event nyata."
          />
        </p>
        <dl className="ma-metrics">
          <div className="ma-metric">
            <dt>
              <T en="Platform valuation" id="Valuasi platform" />
            </dt>
            <dd className="num">$267K</dd>
          </div>
          <div className="ma-metric">
            <dt>
              <T
                en="Active athletes in database"
                id="Atlet aktif di database"
              />
            </dt>
            <dd className="num">4,205</dd>
          </div>
          <div className="ma-metric">
            <dt>
              <T en="Transactions processed" id="Transaksi diproses" />
            </dt>
            <dd className="num">21,000+</dd>
          </div>
          <div className="ma-metric">
            <dt>
              <T en="Events run end-to-end" id="Event dijalankan end-to-end" />
            </dt>
            <dd className="num">39</dd>
          </div>
        </dl>
        <ol className="ma-ledger">
          {achievements.map((item) => (
            <li className="ma-row" key={item.num}>
              <span className="ma-row__num num">{item.num}</span>
              <div>
                <h3>
                  <T en={item.titleEn} id={item.titleId} />
                </h3>
                <p className="ma-row__body">
                  <T en={item.bodyEn} id={item.bodyId} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </CaseSection>

      <CaseSection titleEn="Business model" titleId="Model bisnis">
        <T
          en={
            <>
              Four revenue pillars. <strong>Commissions</strong>: 5 to 10
              percent per transaction. <strong>Subscriptions</strong>: five to
              twenty dollars monthly for premium features.{" "}
              <strong>Sponsorship</strong>: brand and equipment vendor
              partnerships. <strong>Advertising</strong>: paid listings for
              users. The split is 90 percent to event organizers, 10 percent to
              MyArchery. GMV has crossed Rp 1.7 billion. The platform works, the
              users pay, and the growth is organic. No ads, no sales team.
            </>
          }
          id={
            <>
              Empat pilar revenue. <strong>Komisi</strong>: 5 sampai 10 persen
              per transaksi. <strong>Subscription</strong>: lima sampai dua
              puluh dolar bulanan untuk fitur premium.{" "}
              <strong>Sponsorship</strong>: kemitraan merek dan vendor
              peralatan. <strong>Iklan</strong>: listing berbayar untuk
              pengguna. Pembagiannya 90 persen ke penyelenggara event, 10 persen
              ke MyArchery. GMV sudah tembus Rp 1,7 miliar. Platformnya
              berfungsi, usernya bayar, dan pertumbuhannya organik. Tanpa iklan,
              tanpa tim sales.
            </>
          }
        />
      </CaseSection>

      {/* Future roadmap */}
      <CaseSection titleEn="What's next" titleId="Selanjutnya">
        <p className="ma-secondary">
          <T
            en="Four expansion pillars in the pipeline. We accelerated from a 5-year plan to 2-year delivery. Whether that timeline holds depends on funding."
            id="Empat pilar ekspansi yang sedang dikerjakan. Kami percepat dari rencana 5 tahun menjadi 2 tahun. Apakah timeline itu bertahan, tergantung pendanaan."
          />
        </p>
        <ol className="ma-ledger">
          {futureModules.map((module) => (
            <li className="ma-row" key={module.num}>
              <span className="ma-row__num num">{module.num}</span>
              <div>
                <h3>
                  <T en={module.titleEn} id={module.titleId} />
                </h3>
                <p className="ma-row__body">
                  <T en={module.bodyEn} id={module.bodyId} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </CaseSection>

      <CaseBand className="ma-contact">
        <p className="ma-contact__intro">
          <T
            en="Want to run your event on MyArchery? Or partner, sponsor, invest? Visit the platform or get in touch. No deck, just a conversation."
            id="Mau jalankan event di MyArchery? Atau jadi partner, sponsor, investor? Kunjungi platform atau hubungi kami. Tanpa deck, cukup ngobrol."
          />
        </p>
        <div className="ma-cta">
          <a
            className="h-btn h-btn--primary"
            href="https://myarchery.id"
            target="_blank"
            rel="noopener noreferrer"
          >
            <T en="Visit myarchery.id" id="Kunjungi myarchery.id" />{' '}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="ma-contact__meta">
          <T
            en="Powered by Reka Cipta Digital. Jakarta, Indonesia."
            id="Didukung oleh Reka Cipta Digital. Jakarta, Indonesia."
          />
        </p>
      </CaseBand>

      <CaseQuote
        en="The strongest product insight comes from being your own most demanding user."
        id="Insight produk terkuat datang dari menjadi pengguna paling menuntut atas produkmu sendiri."
      />
    </DocShell>
  );
}
