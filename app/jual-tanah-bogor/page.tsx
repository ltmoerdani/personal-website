'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Reveal } from '@/components/Reveal';

function Nav() {
  return (
    <nav
      aria-label="Navigasi halaman"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 90,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 24,
        padding: '10px clamp(20px,4vw,56px)',
        background: 'rgba(248,247,243,0.92)',
        borderBottom: '1px solid rgba(29,28,26,0.08)',
      }}
    >
      <a
        href="/"
        className="land-touch land-quiet-link"
        style={{ fontFamily: 'var(--font-jetbrains), monospace', fontSize: 13, color: 'rgba(29,28,26,0.72)', textDecoration: 'none' }}
      >
        &larr; ltmoerdani.com
      </a>
    </nav>
  );
}

function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(29,28,26,0.12)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '28px clamp(20px,4vw,56px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
        <a
          href="/"
          className="land-touch land-quiet-link"
          style={{ fontFamily: 'var(--font-jetbrains), monospace', fontSize: 13, color: 'rgba(29,28,26,0.72)', textDecoration: 'none' }}
        >
          &larr; ltmoerdani.com
        </a>
        <nav aria-label="Tautan lain" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          <a className="land-touch land-quiet-link" href="/#contact" style={{ fontFamily: 'var(--font-jetbrains), monospace', fontSize: 12, color: 'rgba(29,28,26,0.72)', textDecoration: 'none', padding: '0 8px' }}>Tentang Saya</a>
          <a className="land-touch land-quiet-link" href="/#case-studies" style={{ fontFamily: 'var(--font-jetbrains), monospace', fontSize: 12, color: 'rgba(29,28,26,0.72)', textDecoration: 'none', padding: '0 8px' }}>Portfolio</a>
          <a
            className="land-touch land-quiet-link"
            href="https://wa.me/62811801641?text=Halo%2C%20saya%20tertarik%20dengan%20tanah%20di%20Aryawidura%20Residence"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontFamily: 'var(--font-jetbrains), monospace', fontSize: 12, color: 'var(--accent)', textDecoration: 'none', padding: '0 8px', display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            WhatsApp &rarr;
          </a>
        </nav>
      </div>
    </footer>
  );
}

const sty = {
  sectTitle: { fontFamily: 'var(--font-archivo), sans-serif', fontSize: 'clamp(20px, 2.8vw, 28px)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2, margin: 0 },
  sec: { maxWidth: 1180, margin: '0 auto', padding: '0 clamp(20px,4vw,56px) clamp(40px,6vh,64px)' },
  para: { fontSize: 'clamp(15px, 1.6vw, 17px)', lineHeight: 1.7, color: 'rgba(29,28,26,0.8)' },
  dr: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, padding: '14px 0', borderBottom: '1px solid rgba(29,28,26,0.08)' },
  dl: { fontFamily: 'var(--font-jetbrains), monospace', fontSize: 12, letterSpacing: '0.04em', color: 'rgba(29,28,26,0.72)', textTransform: 'uppercase' as const },
  dv: { fontWeight: 600, fontSize: 15, textAlign: 'right' as const, margin: 0 },
  meta: { fontFamily: 'var(--font-jetbrains), monospace', fontSize: 12, letterSpacing: '0.04em', textTransform: 'uppercase' as const, color: 'rgba(29,28,26,0.7)' },
};

const heroPhoto = {
  src: '/tanah-bogor/01-hero-panoramic-overview.jpg',
  alt: 'Panorama lahan split-level 549 M² di Aryawidura Residence, Tegal Gundil, Bogor, dilihat dari sisi depan kavling.',
};

const galleryPhotos = [
  {
    src: '/tanah-bogor/02-front-plot-wide.jpg',
    alt: 'Tampak depan lahan dengan gerbang perumahan Aryawidura Residence di latar belakang.',
    caption: 'Sudut depan lahan dengan akses utama dan kontur split-level yang masih asli.',
  },
  {
    src: '/tanah-bogor/03-upper-slope-overview.jpg',
    alt: 'Level atas lahan dengan perubahan kontur dan talud penahan yang sudah terbentuk.',
    caption: 'Level atas dan talud yang sudah terbentuk, cocok untuk membaca kontur tanah.',
  },
  {
    src: '/tanah-bogor/04-side-wide-front-lot.jpg',
    alt: 'Sisi samping kavling memperlihatkan lebar lahan dan rumah-rumah di sekitarnya.',
    caption: 'Sisi lahan yang memperlihatkan lebar kavling dan hubungan ke rumah sekitar.',
  },
  {
    src: '/tanah-bogor/05-rear-panorama-under-construction.jpg',
    alt: 'Panorama bagian belakang lahan dengan vegetasi rindang dan bangunan sekitar.',
    caption: 'Bagian belakang lahan dengan vegetasi rindang dan konteks bangunan sekitar.',
  },
  {
    src: '/tanah-bogor/06-rear-approach-wide.jpg',
    alt: 'Sudut belakang lahan menampilkan area terbuka, pepohonan, dan jalur akses.',
    caption: 'Sudut belakang yang menegaskan ruang terbuka, pepohonan, dan akses lahan.',
  },
] as const;

const heroFacts = [
  { value: '549', label: 'M² tanah' },
  { value: 'Rp 3 M', label: 'Harga pembukaan' },
  { value: '2 SHM', label: 'Sertifikat' },
  { value: 'Langsung', label: 'Pemilik' },
] as const;

type IconProps = {
  size?: number;
  strokeWidth?: number;
};

function SvgIcon({ size = 18, strokeWidth = 1.75, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

function IconMapPin({ size = 18 }: IconProps) {
  return (
    <SvgIcon size={size}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="2.75" />
    </SvgIcon>
  );
}

function IconHome({ size = 18 }: IconProps) {
  return (
    <SvgIcon size={size}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5.25 9.75V20a1 1 0 0 0 1 1h11.5a1 1 0 0 0 1-1V9.75" />
      <path d="M9.75 21v-6h4.5v6" />
    </SvgIcon>
  );
}

function IconBed({ size = 18 }: IconProps) {
  return (
    <SvgIcon size={size}>
      <path d="M3 20V8" />
      <path d="M3 14h18v6" />
      <path d="M7 14v-3h5v3" />
      <path d="M16.5 14v-2a2 2 0 0 0-2-2H12" />
    </SvgIcon>
  );
}

function IconBriefcase({ size = 18 }: IconProps) {
  return (
    <SvgIcon size={size}>
      <rect x="2.5" y="7" width="19" height="13" rx="2" />
      <path d="M16 7V5.5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2V7" />
      <path d="M2.5 12.5h19" />
    </SvgIcon>
  );
}

function IconLeaf({ size = 18 }: IconProps) {
  return (
    <SvgIcon size={size}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z" />
      <path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12" />
    </SvgIcon>
  );
}

function IconWhatsApp({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const scenarioIcons = {
  home: IconHome,
  bed: IconBed,
  workspace: IconBriefcase,
  garden: IconLeaf,
} as const;

function ScenarioIcon({ name }: { name: keyof typeof scenarioIcons }) {
  const Icon = scenarioIcons[name];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 40,
        height: 40,
        borderRadius: 12,
        background: 'rgba(46,93,75,0.1)',
        color: 'var(--accent)',
        flexShrink: 0,
      }}
    >
      <Icon size={20} />
    </span>
  );
}

const areaItems = [
  {
    title: 'Fasilitas kesehatan & belanja',
    body: 'Dekat RS Azra, RSIA Nuraida, Mall Jambu Dua, dan Terminal Bus Bogor.',
  },
  {
    title: 'Tol Bogor Outer Ring Road',
    body: 'Akses via Jl. Pangeran Sogiri dan Warung Jambu.',
  },
  {
    title: 'Tol Jagorawi',
    body: 'Pintu masuk tol untuk perjalanan ke Jakarta dan sekitarnya.',
  },
  {
    title: 'Lingkungan',
    body: 'Lokasi sejuk dan asri, dekat mata air serta kolam pemancingan.',
  },
] as const;

const growthScenarios = [
  {
    icon: 'home' as const,
    title: 'Villa Pribadi',
    body:
      'Anda bisa jadikan level atas sebagai ruang keluarga terbuka dengan view hijau, lalu level bawah sebagai area kamar yang teduh dan privat. Pola ini cocok untuk rumah akhir pekan maupun rumah tinggal permanen. Dengan talud yang sudah ada, tahap persiapan lahan lebih cepat daripada mulai dari kontur datar yang harus dibentuk ulang.',
    afterSrc: '/tanah-bogor/Villa-Pribadi.png',
    afterAlt: 'Konsep visual sesudah: villa pribadi di lahan split-level',
    afterCaption:
      'Villa dua level yang menyatu dengan kontur, area komunal di atas dan area istirahat di bawah, dirancang untuk suasana tenang dan privat.',
  },
  {
    icon: 'bed' as const,
    title: 'Airbnb & Guest House',
    body:
      'Konsep ini kuat untuk pasar sewa harian: tamu mendapat pengalaman menginap yang berbeda, pemilik tetap punya area operasional sendiri. Lokasi dekat BORR dan Jagorawi memberi akses cepat untuk tamu dari Jakarta. Kontur split-level memberi nilai visual yang sering jadi alasan utama tamu memilih properti dibanding penginapan standar.',
    afterSrc: '/tanah-bogor/aibnb.png',
    afterAlt: 'Konsep visual sesudah: Airbnb dan guest house di lahan split-level',
    afterCaption:
      'Kompleks guest house bertingkat dengan area rekreasi terbuka, menghadirkan pengalaman menginap bergaya resor yang fotogenik dan mudah dipasarkan.',
  },
  {
    icon: 'workspace' as const,
    title: 'Studio atau Workspace',
    body:
      'Lahan ini juga realistis untuk studio kreatif, kantor konsultan, atau ruang kerja campuran. Area atas bisa dipakai untuk lobi, rapat, dan penerimaan tamu, sementara level bawah menjadi ruang produksi atau ruang fokus. Pemisahan ini membuat alur kerja rapi tanpa perlu renovasi besar.',
    afterSrc: '/tanah-bogor/workshop.png',
    afterAlt: 'Konsep visual sesudah: studio dan workspace di lahan split-level',
    afterCaption:
      'Workspace bertingkat dengan zona kolaborasi di atas dan zona kerja fokus di bawah, memaksimalkan kontur untuk fungsi bisnis yang efisien.',
  },
  {
    icon: 'garden' as const,
    title: 'Taman & Gazebo',
    body:
      'Jika Anda ingin properti yang lebih kontemplatif, konsep taman bertingkat bisa jadi pilihan paling indah. Gazebo, jalur setapak, kolam kecil, dan titik duduk di tiap level membuat lahan ini terasa seperti retreat pribadi. Ini cocok untuk Anda yang ingin menikmati nilai lahan sekaligus kualitas hidup.',
    afterSrc: '/tanah-bogor/taman-gazebo.png',
    afterAlt: 'Konsep visual sesudah: taman bertingkat dan gazebo di lahan split-level',
    afterCaption:
      'Landscape retreat dengan taman bertingkat, elemen air, dan gazebo santai, menonjolkan karakter alami split-level sebagai ruang healing harian.',
  },
] as const;

type PreviewPhoto = {
  src: string;
  alt: string;
  caption: string;
};

const waLink =
  'https://wa.me/62811801641?text=Halo%2C%20saya%20tertarik%20dengan%20tanah%20di%20Aryawidura%20Residence';

const propertyDetails = [
  { label: 'Luas Tanah', value: '549 M\u00b2 (2 sertifikat)' },
  { label: 'Sertifikat', value: 'SHM \u2212 2 unit, atas dan bawah' },
  { label: 'Harga', value: 'Rp 3 Miliar (sekitar Rp 5,46 jt/m\u00b2)' },
  { label: 'Negosiasi', value: 'Nego wajar' },
  { label: 'Kontur', value: 'Split-level, terasering alami' },
  { label: 'Talud', value: 'Sudah ada' },
  { label: 'Lokasi', value: 'Aryawidura Residence, Tegal Gundil, Bogor 16152' },
] as const;

const faqItems = [
  {
    question: 'Apakah tanah ini siap bangun?',
    answer:
      'Ya. Talud penahan tanah sudah ada dan menyatu dengan lereng. Kontur split-level justru memudahkan zonasi bangunan: level atas untuk area publik, level bawah untuk area privat. Pekerjaan cut and fill minimal.',
  },
  {
    question: 'Berapa harga per meter persegi?',
    answer:
      'Harga total Rp 3 Miliar untuk 549 M\u00b2, atau sekitar Rp 5,46 juta per m\u00b2. Harga ini below market untuk kawasan Tegal Gundil yang sudah berkembang. Nego wajar untuk pembeli serius.',
  },
  {
    question: 'Bagaimana akses menuju lokasi?',
    answer:
      'Lokasi di Aryawidura Residence, Tegal Gundil, Bogor 16152. Akses mudah via Tol BORR (Bogor Outer Ring Road) dan Tol Jagorawi. Dekat Mall Jambu Dua, RS Azra, dan Terminal Bus Bogor.',
  },
  {
    question: 'Apakah bisa untuk investasi Airbnb atau guest house?',
    answer:
      'Sangat cocok. Kontur split-level memberi pemisahan alami antara area tamu dan area host. Lokasi satu jam dari Jakarta via tol, permintaan penginapan di Bogor terus tumbuh. Lahan ini punya daya tarik visual yang sulit ditemukan di kavling datar biasa.',
  },
  {
    question: 'Apakah dijual dengan perantara atau calo?',
    answer:
      'Tidak. Saya menjual atas nama Bapak sebagai pemilik langsung. Tidak ada agen, tidak ada calo, tidak ada markup. Harga yang tertera adalah harga dari pemilik.',
  },
] as const;

function WhatsAppCta({ label, fullWidth }: { label: string; fullWidth?: boolean }) {
  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      className="land-touch land-cta"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        width: fullWidth ? '100%' : undefined,
        background: 'var(--accent)',
        color: '#fff',
        fontWeight: 800,
        fontSize: 16,
        padding: '14px 26px',
        borderRadius: 12,
        textDecoration: 'none',
        fontFamily: 'var(--font-archivo), sans-serif',
      }}
    >
      <IconWhatsApp size={20} />
      {label}
    </a>
  );
}

function PhotoThumb({
  photo,
  onOpen,
  aspectRatio,
  sizes,
  meta,
  children,
}: {
  photo: { src: string; alt: string };
  onOpen: () => void;
  aspectRatio: string;
  sizes: string;
  meta?: string;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Perbesar foto: ${photo.alt}`}
      style={{
        display: 'block',
        width: '100%',
        padding: 0,
        border: '1px solid rgba(29,28,26,0.12)',
        borderRadius: 12,
        overflow: 'hidden',
        background: 'var(--paper)',
        cursor: 'zoom-in',
        textAlign: 'left',
        color: 'inherit',
      }}
    >
      <span style={{ display: 'block', position: 'relative', aspectRatio }}>
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} style={{ objectFit: 'cover' }} />
      </span>
      {meta || children ? (
        <span style={{ display: 'block', padding: '12px 14px' }}>
          {meta ? <span style={{ ...sty.meta, display: 'block' }}>{meta}</span> : null}
          {children}
        </span>
      ) : null}
    </button>
  );
}

export default function JualTanahBogorPage() {
  const [selectedPhoto, setSelectedPhoto] = useState<PreviewPhoto | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto]);

  const heroGalleryPhoto = galleryPhotos[0];
  const secondaryGalleryPhotos = galleryPhotos.slice(1);
  const openBeforePhoto = () =>
    setSelectedPhoto({
      src: '/tanah-bogor/02-front-plot-wide.jpg',
      alt: galleryPhotos[0].alt,
      caption: 'Kondisi lahan saat ini',
    });

  return (
    <div className="land-root" style={{ background: 'var(--bg)', color: 'var(--ink)', overflowX: 'clip' }}>
      <a className="land-skip" href="#konten">
        Lompat ke konten
      </a>
      <Nav />

      <header
        className="land-hero"
        aria-labelledby="judul-hero"
        style={{
          position: 'relative',
          minHeight: 'min(76vh, 760px)',
          display: 'flex',
          alignItems: 'flex-end',
          color: 'var(--bg)',
          overflow: 'hidden',
          background: '#10211b',
        }}
      >
        <div style={{ position: 'absolute', inset: 0 }}>
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center center' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(8,18,15,0.42) 0%, rgba(8,18,15,0.62) 45%, rgba(8,18,15,0.88) 100%)',
            }}
          />
        </div>
        <div
          className="land-hero-shell"
          style={{
            position: 'relative',
            zIndex: 1,
            width: '100%',
            maxWidth: 1180,
            margin: '0 auto',
            padding: 'clamp(72px,12vh,140px) clamp(20px,4vw,56px) clamp(36px,6vh,60px)',
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.35fr) minmax(280px, 0.65fr)',
            gap: 32,
            alignItems: 'end',
          }}
        >
          <div className="land-hero-content">
            <h1
              id="judul-hero"
              className="land-hero-title"
              style={{
                fontFamily: 'var(--font-instrument), serif',
                fontStyle: 'italic',
                fontSize: 'clamp(34px, 5vw, 58px)',
                lineHeight: 1.05,
                fontWeight: 400,
                maxWidth: 760,
                textWrap: 'balance' as const,
              }}
            >
              Tanah Split-Level &middot; 549 M&sup2; SHM di Aryawidura Residence
            </h1>
            <p
              className="land-hero-lead"
              style={{
                fontSize: 'clamp(16px, 2.2vw, 21px)',
                lineHeight: 1.65,
                color: 'rgba(248,247,243,0.9)',
                maxWidth: 700,
                marginTop: 20,
              }}
            >
              Tegal Gundil, Kota Bogor. Sertifikat Hak Milik, kontur split-level dengan terasering
              alami, dan talud yang sudah ada. Lahan ini masih menyimpan bentuk aslinya.
            </p>
            <ul
              className="land-hero-facts"
              style={{
                listStyle: 'none',
                margin: '32px 0 0',
                padding: '20px 0 0',
                borderTop: '1px solid rgba(248,247,243,0.24)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                gap: '18px 28px',
                maxWidth: 640,
              }}
            >
              {heroFacts.map((fact) => (
                <li key={fact.label}>
                  <strong
                    style={{
                      display: 'block',
                      fontWeight: 800,
                      fontSize: 'clamp(22px, 3vw, 28px)',
                      letterSpacing: '-0.02em',
                      color: '#fff',
                    }}
                  >
                    {fact.value}
                  </strong>
                  <span
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-jetbrains), monospace',
                      fontSize: 12,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: 'rgba(248,247,243,0.78)',
                      marginTop: 4,
                    }}
                  >
                    {fact.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <aside
            className="land-hero-aside"
            style={{
              background: 'rgba(12,23,19,0.72)',
              border: '1px solid rgba(248,247,243,0.18)',
              borderRadius: 14,
              padding: 20,
            }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: 'var(--font-archivo), sans-serif',
                fontSize: 16,
                fontWeight: 800,
                color: '#fff',
              }}
            >
              Ringkasan
            </h2>
            <dl style={{ margin: '12px 0 18px', display: 'grid', gap: 14 }}>
              {[
                { label: 'Lokasi', value: 'Aryawidura Residence, Tegal Gundil, Bogor 16152.' },
                { label: 'Kondisi', value: 'Split-level asli, vegetasi masih rimbun, talud sudah ada.' },
                { label: 'Status', value: 'Jual langsung dari pemilik, tanpa perantara.' },
              ].map((item) => (
                <div key={item.label}>
                  <dt
                    style={{
                      fontFamily: 'var(--font-jetbrains), monospace',
                      fontSize: 12,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'rgba(248,247,243,0.7)',
                    }}
                  >
                    {item.label}
                  </dt>
                  <dd style={{ margin: '2px 0 0', color: 'rgba(248,247,243,0.92)', lineHeight: 1.6 }}>{item.value}</dd>
                </div>
              ))}
            </dl>
            <WhatsAppCta label="Chat via WhatsApp" fullWidth />
          </aside>
        </div>
      </header>

      <main id="konten">
        {/* BISMILLAH */}
        <section
          style={{
            maxWidth: 1180,
            margin: '0 auto',
            padding: 'clamp(40px,6vh,64px) clamp(20px,4vw,56px)',
          }}
        >
          <Reveal index={0}>
            <h2
              style={{
                margin: '0 0 16px',
                fontFamily: 'var(--font-instrument), serif',
                fontStyle: 'italic',
                fontWeight: 400,
                fontSize: 'clamp(30px,3.6vw,44px)',
              }}
            >
              Bismillahirrahmanirrahim
            </h2>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.8, color: 'rgba(29,28,26,0.78)' }}>
              Tanah ini milik Bapak. Dulu Bapak dan Ibu menyimpannya untuk rumah pensiun. Rumah yang
              akan mereka bangun bersama, di tempat yang tenang setelah puluhan tahun bekerja.
              Sebidang tanah di Bogor yang mereka pilih bersama, bukan sembarang tanah.
            </p>
            <p style={{ margin: '20px 0 0', fontSize: 17, lineHeight: 1.8, color: 'rgba(29,28,26,0.78)' }}>
              Kemudian Ibu berpulang. Rencana itu tidak sekadar berhenti. Ia menjadi sesuatu yang tidak
              bisa kami lanjutkan tanpanya. Saya masih ingat percakapan terakhir kami tentang tanah ini,
              berdiri di level atas, Ibu menunjuk ke mana foyer akan diletakkan. Percakapan yang berbeda
              jenisnya. Kami putuskan untuk menjual. Saya menjual atas nama Bapak, langsung tanpa
              perantara.
            </p>
          </Reveal>
        </section>

        {/* FOTO LAPANGAN */}
        <section style={sty.sec} aria-labelledby="judul-foto">
          <Reveal index={0}>
            <h2 id="judul-foto" style={{ ...sty.sectTitle, marginBottom: 8 }}>
              Foto Lapangan
            </h2>
            <p style={{ ...sty.para, margin: '0 0 20px' }}>
              Foto-foto ini saya ambil langsung di lokasi. Biar Anda bisa lihat kontur, akses, dan
              kondisi sekitarnya tanpa harus datang dulu.
            </p>
          </Reveal>
          <div style={{ display: 'grid', gap: 18 }}>
            <Reveal index={1}>
              <PhotoThumb
                photo={heroGalleryPhoto}
                onOpen={() => setSelectedPhoto(heroGalleryPhoto)}
                aspectRatio="21 / 9"
                sizes="(max-width: 1180px) 100vw, 1180px"
              >
                <span style={{ display: 'block', fontSize: 15, lineHeight: 1.5, fontWeight: 600 }}>
                  {heroGalleryPhoto.caption}
                </span>
              </PhotoThumb>
            </Reveal>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18 }}>
              {secondaryGalleryPhotos.map((photo, index) => (
                <Reveal key={photo.src} index={index + 2}>
                  <PhotoThumb
                    photo={photo}
                    onOpen={() => setSelectedPhoto(photo)}
                    aspectRatio="4 / 3"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  >
                    <span style={{ display: 'block', fontSize: 15, lineHeight: 1.5, fontWeight: 600 }}>
                      {photo.caption}
                    </span>
                  </PhotoThumb>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {selectedPhoto ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.caption}
            onClick={() => setSelectedPhoto(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 200,
              background: 'rgba(6, 10, 8, 0.92)',
              display: 'grid',
              placeItems: 'center',
              padding: 24,
              cursor: 'zoom-out',
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Tutup preview foto"
              style={{
                position: 'absolute',
                top: 20,
                right: 20,
                width: 44,
                height: 44,
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.3)',
                background: 'rgba(255,255,255,0.12)',
                color: '#fff',
                fontSize: 20,
                cursor: 'pointer',
              }}
            >
              &times;
            </button>
            <div
              onClick={(event) => event.stopPropagation()}
              style={{
                position: 'relative',
                width: 'min(96vw, 1320px)',
                height: 'min(86vh, 900px)',
                borderRadius: 12,
                overflow: 'hidden',
                background: '#111',
                cursor: 'default',
              }}
            >
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                fill
                sizes="100vw"
                style={{ objectFit: 'contain', background: '#111' }}
              />
            </div>
          </div>
        ) : null}

        {/* DETAIL PROPERTI */}
        <section style={sty.sec} aria-labelledby="judul-detail">
          <Reveal index={0}>
            <h2 id="judul-detail" style={{ ...sty.sectTitle, marginBottom: 12 }}>
              Detail Properti
            </h2>
            <dl style={{ margin: 0, maxWidth: 780 }}>
              {propertyDetails.map((detail) => (
                <div className="land-detail-row" key={detail.label} style={sty.dr}>
                  <dt style={sty.dl}>{detail.label}</dt>
                  <dd className="land-detail-value" style={sty.dv}>
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        {/* KONTUR */}
        <section style={sty.sec}>
          <Reveal index={0}>
            <h2 style={{ ...sty.sectTitle, marginBottom: 16 }}>Kontur Split-Level yang Langka di Bogor</h2>
            <p style={{ ...sty.para, margin: 0 }}>
              Tanah ini turun dalam dua level alami. Anda masuk dari jalan atas, dan tanah turun
              perlahan. Talud sudah ada, beton yang telah menyatu dengan lereng. Dari teras bawah Anda
              melihat ke atas ke kanopi: bambu dan pohon matoa dari lahan tetangga menjuntai melewati
              pagar. Sore hari bayangan bergerak melintasi rumput dalam lengkungan lambat. Siapa pun
              yang membangun di sini tidak perlu banyak memotong. Tanah ini sudah tahu bentuk yang
              diinginkannya. Di Tegal Gundil, kavling dengan kontur asli seperti ini makin langka.
              Kebanyakan sudah diratakan jadi kotak standar.
            </p>
          </Reveal>
        </section>

        {/* APA YANG BISA TUMBUH */}
        <section style={sty.sec} aria-labelledby="judul-konsep">
          <Reveal index={0}>
            <h2 id="judul-konsep" style={{ ...sty.sectTitle, marginBottom: 12 }}>
              Apa yang Bisa Tumbuh di Lahan Ini
            </h2>
            <p style={{ ...sty.para, margin: 0 }}>
              Saya bukan arsitek. Tapi saya sudah berdiri di tanah ini berkali-kali, di pagi hari dan
              sore hari, dan saya tahu dua level itu bukan masalah. Dua level itu adalah rencana yang
              sudah setengah jadi. Taludnya sudah berdiri, artinya separuh pekerjaan tanah selesai. Saya
              bicara dengan dua kontraktor lokal dan satu arsitek yang pernah bangun di kavling sebelah.
              Ini yang mereka bilang masuk akal untuk 549 M&sup2; di lokasi ini.
            </p>
          </Reveal>

          <Reveal index={1}>
            <figure style={{ margin: '28px 0 0', maxWidth: 720 }}>
              <PhotoThumb
                photo={galleryPhotos[0]}
                onOpen={openBeforePhoto}
                aspectRatio="21 / 9"
                sizes="(max-width: 720px) 100vw, 720px"
                meta="Kondisi saat ini"
              />
              <figcaption style={{ ...sty.para, marginTop: 10, fontSize: 15 }}>
                Semua gambar konsep di bawah dibuat dari foto lahan ini.
              </figcaption>
            </figure>
          </Reveal>

          <div style={{ marginTop: 8 }}>
            {growthScenarios.map((scenario, index) => (
              <Reveal key={scenario.title} index={index + 2}>
                <article
                  style={{
                    display: 'grid',
                    gap: 18,
                    padding: '28px 0',
                    borderBottom: '1px solid rgba(29,28,26,0.1)',
                  }}
                >
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <ScenarioIcon name={scenario.icon} />
                    <h3 style={{ margin: 0, fontFamily: 'var(--font-archivo), sans-serif', fontSize: 19, fontWeight: 800 }}>
                      {scenario.title}
                    </h3>
                  </div>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.72, color: 'rgba(29,28,26,0.78)', maxWidth: 760 }}>
                    {scenario.body}
                  </p>
                  <figure style={{ margin: 0, maxWidth: 860 }}>
                    <PhotoThumb
                      photo={{ src: scenario.afterSrc, alt: scenario.afterAlt }}
                      onOpen={() =>
                        setSelectedPhoto({
                          src: scenario.afterSrc,
                          alt: scenario.afterAlt,
                          caption: `${scenario.title} · Sesudah (konsep)`,
                        })
                      }
                      aspectRatio="21 / 9"
                      sizes="(max-width: 860px) 100vw, 860px"
                      meta="Konsep sesudah"
                    />
                    <figcaption style={{ ...sty.para, marginTop: 10, fontSize: 15 }}>
                      {scenario.afterCaption}
                    </figcaption>
                  </figure>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal index={6}>
            <div
              style={{
                marginTop: 28,
                fontSize: 15,
                lineHeight: 1.7,
                color: 'rgba(29,28,26,0.78)',
                maxWidth: 780,
              }}
            >
              <strong>Catatan jujur:</strong> Saya bukan arsitek atau kontraktor. Yang saya tulis di
              atas datang dari percakapan dengan tiga orang yang profesinya berkaitan dengan bangun di
              area ini. Posisi talud, arah matahari, dan ketinggian level itu nyata, saya sudah ukur
              sendiri. Gambar konsep dibuat dengan Gemini 3.1 Flash dari foto lahan asli, bukan gambar
              kerja. Untuk denah yang bisa diajukan ke kecamatan, datang dengan arsitek Anda sendiri.
              Saya akan ada di lokasi.
            </div>
          </Reveal>
        </section>

        {/* LOKASI & AKSES */}
        <section style={sty.sec} aria-labelledby="judul-lokasi">
          <Reveal index={0}>
            <h2 id="judul-lokasi" style={{ ...sty.sectTitle, marginBottom: 16 }}>
              Lokasi &amp; Akses
            </h2>
            <ul
              style={{
                listStyle: 'none',
                margin: 0,
                padding: 0,
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 20,
                maxWidth: 900,
              }}
            >
              {areaItems.map((item) => (
                <li key={item.title} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }}>
                    <IconMapPin size={18} />
                  </span>
                  <span>
                    <strong style={{ display: 'block', fontSize: 15, marginBottom: 2 }}>{item.title}</strong>
                    <span style={{ fontSize: 15, lineHeight: 1.6, color: 'rgba(29,28,26,0.78)' }}>{item.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal index={1}>
            <div style={{ marginTop: 28 }}>
              <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(29,28,26,0.12)' }}>
                <iframe
                  src="https://www.google.com/maps?q=-6.578329,106.819499&z=16&output=embed"
                  title="Peta lokasi Aryawidura Residence, Tegal Gundil, Bogor"
                  style={{ width: '100%', height: 320, border: 0, display: 'block' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <a
                href="https://maps.app.goo.gl/nnErNrvXVmg8qA4Y7"
                target="_blank"
                rel="noopener noreferrer"
                className="land-touch land-quiet-link"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 12, fontFamily: 'var(--font-jetbrains), monospace', fontSize: 13, color: 'var(--accent)' }}
              >
                Buka lokasi di Google Maps &rarr;
              </a>
            </div>
          </Reveal>
        </section>

        {/* MENGAPA DARI SAYA LANGSUNG */}
        <section style={sty.sec}>
          <Reveal index={0}>
            <h2 style={{ ...sty.sectTitle, marginBottom: 16 }}>Mengapa Langsung dari Saya</h2>
            <div style={{ maxWidth: 780 }}>
              <p style={{ ...sty.para, margin: 0 }}>
                Saya mewakili Bapak. Tidak ada agen, tidak ada calo, tidak ada markup. Harga yang
                tertera adalah harga dari pemilik. Kalau cocok, kita bertemu, lihat tanah, dan urus
                sertifikat bersama.
              </p>
              <p style={{ ...sty.para, marginTop: 16 }}>
                Harga saat ini adalah harga pembukaan. Tidak akan turun. Tapi kalau tidak segera laku,
                kami akan buka ke perantara. Sebelum itu terjadi, kami ingin menawarkan langsung,
                seperti yang Bapak dan Ibu dulu inginkan.
              </p>
              <div style={{ marginTop: 24 }}>
                <WhatsAppCta label="Jadwalkan lihat lokasi" />
              </div>
            </div>
          </Reveal>
        </section>

        {/* KENAPA CEPAT */}
        <section style={sty.sec}>
          <Reveal index={0}>
            <h2 style={{ ...sty.sectTitle, marginBottom: 16 }}>Kenapa Tidak Bisa Menunggu Lama</h2>
            <div style={{ maxWidth: 780 }}>
              <p style={{ ...sty.para, margin: 0 }}>
                Tanah dengan kontur split-level otentik makin sulit ditemukan di Tegal Gundil.
                Kebanyakan kavling di Bogor sudah diratakan, dipotong, dibentuk ulang jadi persegi
                standar. Milik kami masih punya terasering aslinya: level atas yang kena sinar pagi
                pertama, level bawah yang teduh oleh pohon dari lahan tetangga. Untuk investasi tanah
                di Bogor, kontur seperti ini punya nilai jual tersendiri.
              </p>
              <p style={{ ...sty.para, marginTop: 16 }}>
                Begitu kami buka ke agen, harganya akan berbeda. Untuk saat ini, harga ini khusus untuk
                pembeli langsung yang melihat dan mengenali nilai tanah ini.
              </p>
            </div>
          </Reveal>
        </section>

        {/* CTA */}
        <section
          style={{
            maxWidth: 1180,
            margin: '0 auto',
            padding: '0 clamp(20px,4vw,56px) clamp(56px,8vh,80px)',
          }}
        >
          <Reveal index={0}>
            <div
              style={{
                maxWidth: 640,
                paddingTop: 32,
                borderTop: '1px solid rgba(29,28,26,0.14)',
              }}
            >
              <h2 style={{ ...sty.sectTitle, marginBottom: 12 }}>Berminat?</h2>
              <p style={{ fontSize: 'clamp(15px, 1.6vw, 17px)', lineHeight: 1.7, color: 'rgba(29,28,26,0.8)', margin: '0 0 24px' }}>
                Saya yang akan menjawab sendiri. Tidak ada robot, tidak ada asisten. Kalau mau lihat
                tanah, diskusi harga, atau tanya apa pun soal sertifikat, silakan hubungi.
              </p>
              <WhatsAppCta label="Chat via WhatsApp" />
              <p style={{ fontFamily: 'var(--font-jetbrains), monospace', fontSize: 12, color: 'rgba(29,28,26,0.7)', marginTop: 16 }}>
                Selama iklan ini masih tayang, tanah yang saya jual masih tersedia.
              </p>
            </div>
          </Reveal>
        </section>

        {/* FAQ */}
        <section style={sty.sec} aria-labelledby="judul-faq">
          <Reveal index={0}>
            <h2 id="judul-faq" style={{ ...sty.sectTitle, marginBottom: 8 }}>
              Pertanyaan yang Sering Ditanyakan
            </h2>
          </Reveal>
          <dl style={{ margin: '20px 0 0', maxWidth: 820 }}>
            {faqItems.map((item, index) => (
              <Reveal
                key={item.question}
                index={index + 1}
                style={{ padding: '20px 0', borderBottom: '1px solid rgba(29,28,26,0.1)' }}
              >
                <>
                  <dt
                    style={{
                      fontFamily: 'var(--font-archivo), sans-serif',
                      fontSize: 16,
                      fontWeight: 800,
                      marginBottom: 6,
                    }}
                  >
                    {item.question}
                  </dt>
                  <dd style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: 'rgba(29,28,26,0.78)' }}>
                    {item.answer}
                  </dd>
                </>
              </Reveal>
            ))}
          </dl>
        </section>
      </main>

      <Footer />
    </div>
  );
}
