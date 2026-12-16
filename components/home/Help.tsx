'use client';

import './styles/practice.css';
import './styles/help.css';
import { Link } from '@/i18n/navigation';
import { Atmos } from './Atmos';
import { T } from '@/components/T';
import { PencilTick } from './Marks';

/**
 * Problems first, in the client's own words. A reader who does not know the
 * name of what they need should still find their situation here, then see
 * what I do about it and where that was done before.
 *
 * Sources for the "done before" lines: PRO Archery (case/pro-archery: 700+
 * in the live catalogue, online shop still in trial), MyArchery
 * (case/myarchery: 200 names vs transfer screenshots; certificates, ID cards
 * and reports in under 15 minutes), CampaignForge (case/campaign-forge:
 * package from 5 hours to 2.5), Plaza Digital Solusi (owner's own figures,
 * Journey.tsx; no public source yet).
 */
type Problem = {
  key: string;
  problemEn: React.ReactNode;
  problemId: React.ReactNode;
  helpEn: string;
  helpId: string;
  proofEn: string;
  proofId: string;
  href?: string;
};

const problems: Problem[] = [
  {
    key: 'stock',
    problemEn: (
      <>
        “Our stock is recorded in <mark className="h-help__mark">different places</mark>, and nobody is sure the numbers are right.”
      </>
    ),
    problemId: (
      <>
        “Data stok kami tercatat di <mark className="h-help__mark">banyak tempat</mark>, dan tidak ada yang yakin angkanya benar.”
      </>
    ),
    helpEn:
      'I put one system underneath: stock first, then sales across the stores, then the online shop. Each part uses the same stock list, so everyone works from the same numbers.',
    helpId:
      'Saya buatkan satu sistem: stok dulu, lalu penjualan di toko-toko, lalu toko online. Tiap bagian memakai daftar stok yang sama, jadi semua orang bekerja dengan angka yang sama.',
    proofEn: 'PRO Archery: 700+ products in one stock list, used by the cashiers; the online shop is in trial.',
    proofId: 'PRO Archery: 700+ produk dalam satu data stok yang dipakai kasir; toko online-nya sedang uji coba.',
    href: '/case/pro-archery',
  },
  {
    key: 'manual',
    problemEn: (
      <>
        “Running our events still means <mark className="h-help__mark">paper, spreadsheets</mark> and checking things by hand.”
      </>
    ),
    problemId: (
      <>
        “Menjalankan acara kami masih pakai <mark className="h-help__mark">kertas, spreadsheet</mark>, dan pengecekan manual.”
      </>
    ),
    helpEn:
      'I turn the manual steps into one simple app the team uses on the day. Work that used to take days takes minutes.',
    helpId:
      'Saya ubah langkah-langkah manual itu jadi satu aplikasi sederhana yang dipakai tim di hari-H. Pekerjaan yang dulu makan berhari-hari selesai dalam hitungan menit.',
    proofEn:
      'MyArchery.id: registration used to mean matching 200 names against transfer screenshots. Certificates, ID cards and reports now take under 15 minutes.',
    proofId:
      'MyArchery.id: dulu pendaftaran berarti mencocokkan 200 nama dengan screenshot transfer. Kini sertifikat, ID card, dan laporan selesai kurang dari 15 menit.',
    href: '/case/myarchery',
  },
  {
    key: 'repetitive',
    problemEn: (
      <>
        “My team spends hours every week on the <mark className="h-help__mark">same repetitive work</mark>.”
      </>
    ),
    problemId: (
      <>
        “Tim saya menghabiskan berjam-jam tiap minggu untuk <mark className="h-help__mark">pekerjaan yang itu-itu saja</mark>.”
      </>
    ),
    helpEn:
      'I find the steps that repeat and let software do them, so your team spends its time on the work only people can do.',
    helpId:
      'Saya cari langkah-langkah yang berulang dan serahkan ke software, supaya waktu tim Anda dipakai untuk pekerjaan yang memang butuh manusia.',
    proofEn: 'CampaignForge: one campaign package went from about 5 hours of work to 2.5.',
    proofId: 'CampaignForge: satu paket kampanye turun dari sekitar 5 jam kerja menjadi 2,5 jam.',
    href: '/case/campaign-forge',
  },
  {
    key: 'idea',
    problemEn: (
      <>
        “We have an idea for an app, but <mark className="h-help__mark">don’t know where to start</mark> or whether it’s worth the money.”
      </>
    ),
    problemId: (
      <>
        “Kami punya ide aplikasi, tapi <mark className="h-help__mark">tidak tahu harus mulai dari mana</mark> atau apakah sepadan dengan biayanya.”
      </>
    ),
    helpEn:
      'We write the problem down in one sentence and test the smallest version first, so you find out whether it works before paying for the full build.',
    helpId:
      'Kita tuliskan masalahnya dalam satu kalimat dan uji versi terkecilnya dulu, supaya Anda tahu idenya jalan atau tidak sebelum membayar pembangunan penuh.',
    proofEn: 'The same method is in my book on validating a business idea in 7 days.',
    proofId: 'Metode yang sama ada di buku saya tentang menguji ide bisnis dalam 7 hari.',
  },
  {
    key: 'stuck',
    problemEn: (
      <>
        “We already paid developers, and the result <mark className="h-help__mark">still isn’t what the business needed</mark>.”
      </>
    ),
    problemId: (
      <>
        “Kami sudah membayar developer, tapi hasilnya <mark className="h-help__mark">tetap bukan yang dibutuhkan bisnis</mark>.”
      </>
    ),
    helpEn:
      'I step in as your part-time head of product: decide what comes first, agree in writing what “finished” looks like, and lead the developers to it.',
    helpId:
      'Saya masuk sebagai kepala produk paruh waktu: menentukan apa yang dikerjakan lebih dulu, menyepakati secara tertulis seperti apa hasil yang disebut “selesai”, dan memimpin developer sampai ke sana.',
    proofEn: 'Plaza Digital Solusi: 40% more people using the product, new versions in half the time.',
    proofId: 'Plaza Digital Solusi: pemakai produk naik 40%, versi baru selesai dalam separuh waktu.',
  },
];

export function Help() {
  return (
    <section id="help" className="h-section has-atmos" aria-labelledby="help-title">
      <Atmos spill grid lamp ruler />
      <div className="h-frame">
        <aside className="h-margin">
          <p className="h-note">
            <T
              en="You don’t need to know the technical name for what you need. Start with what is going wrong."
              id="Anda tidak perlu tahu istilah teknis untuk yang Anda butuhkan. Mulai saja dari apa yang sedang bermasalah."
            />
          </p>
        </aside>
        <div className="h-body">
          <h2 className="h-title" id="help-title">
            <T en="Does any of this sound like your business?" id="Ada yang terdengar seperti bisnis Anda?" />
          </h2>
          <dl className="h-practice__list h-help__list">
            {problems.map((p) => (
              <div className="h-practice__row h-help__row" key={p.key}>
                <dt className="h-help__problem">
                  <T en={p.problemEn} id={p.problemId} />
                </dt>
                <dd className="h-help__answer">
                  <p className="h-help__do">
                    <T en={p.helpEn} id={p.helpId} />
                  </p>
                  <div className="h-help__proof">
                    <span className="h-help__label">
                      <PencilTick />
                      <T en="Done before" id="Pernah dikerjakan" />
                    </span>
                    <p className="h-help__evidence">
                      {p.href ? (
                        <Link href={p.href} className="h-link h-help__proof-link">
                          <T en={p.proofEn} id={p.proofId} />
                        </Link>
                      ) : (
                        <T en={p.proofEn} id={p.proofId} />
                      )}
                    </p>
                  </div>
                </dd>
              </div>
            ))}
          </dl>
          <p className="h-practice__next">
            <span className="h-practice__ask">
              <T en="Your problem isn’t on this list?" id="Masalah Anda tidak ada di daftar ini?" />
            </span>
            <a href="#contact" className="h-btn">
              <T en="Tell me anyway" id="Ceritakan saja" />
              <span className="h-arrow" aria-hidden="true">→</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
