'use client';

import './styles/record.css';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { T } from '@/components/T';
import { Atmos } from './Atmos';

/** The issuer's own mark, shown small beside the entry as attribution.
    Decorative: the issuer is named in the text. */
type Mark = { src: string; w: number; h: number };

type Award = {
  year: string;
  title: string;
  noteEn?: string;
  noteId?: string;
  href?: string;
  linkEn?: string;
  linkId?: string;
  mark?: Mark;
};

type Credential = {
  titleEn: string;
  titleId: string;
  noteEn: string;
  noteId: string;
  mark?: Mark;
};

const awards: Award[] = [
  {
    year: '2026',
    title: 'Meet the Builders, Google Gen AI Academy APAC',
    noteEn:
      'Novaliners selected and published among 1,000 builders. Entered the AI Builder Cup 2026; did not reach the final in Singapore.',
    noteId:
      'Novaliners terpilih dan dipublikasikan di antara 1.000 builder. Ikut AI Builder Cup 2026; tidak lolos ke final di Singapura.',
    href: 'https://hacktoskill.com/opsteam/APAC2026/Laksmana_Tri_Moerdani_Novaliners_MeetTheBuilders.webm',
    linkEn: 'Watch the 90-second entry video ↗',
    linkId: 'Tonton video pengajuan 90 detik ↗',
    // Hack2skill issuer mark: official brand asset, added at owner's request 16 Dec 2026.
    mark: { src: '/logos/record/hack2skill.svg', w: 405, h: 152 },
  },
  {
    year: '2023',
    title: 'PitchFest Series, AMSI',
    noteEn: 'On behalf of Reka Cipta Digital',
    noteId: 'Atas nama Reka Cipta Digital',
    // Asosiasi Muslim Startup Indonesia (owner, 14 Dec 2026), not the
    // venture-capital association whose acronym is also AMSI.
    mark: { src: '/logos/record/amsi.png', w: 128, h: 128 },
  },
  {
    year: '2016',
    title: 'Alpha Startups ID #Batch 1, 1337 Ventures',
    noteEn: 'Early-stage startup programme',
    noteId: 'Program pembinaan startup tahap awal',
    mark: { src: '/logos/record/1337-ventures.png', w: 256, h: 132 },
  },
  {
    year: '2013',
    title: '2nd Winner Business Coach, SBM ITB ESTAR',
    mark: { src: '/logos/record/sbm-itb.png', w: 250, h: 81 },
  },
];

const credentials: Credential[] = [
  {
    titleEn: 'Licensed Grade C Archery Judge',
    titleId: 'Juri Panahan Berlisensi Grade C',
    noteEn:
      '+ Deputy head of Media & Database, Perpani Jakarta Timur (archery federation): recognised expertise in the sport, not a personal claim',
    noteId:
      '+ Wakil Ketua Bidang Media & Database, Perpani Jakarta Timur: keahlian di bidang panahan yang diakui, bukan klaim pribadi',
    mark: { src: '/logos/record/perpani.png', w: 251, h: 256 },
  },
  {
    titleEn: 'MBA Entrepreneurship',
    titleId: 'MBA Entrepreneurship',
    noteEn: 'Institut Teknologi Bandung',
    noteId: 'Institut Teknologi Bandung',
    mark: { src: '/logos/record/itb.png', w: 256, h: 256 },
  },
  {
    titleEn: 'S.Kom., S.Si Mathematics & Computer Science',
    titleId: 'S.Kom., S.Si Mathematics & Computer Science',
    noteEn: 'BINUS University',
    noteId: 'BINUS University',
    mark: { src: '/logos/record/binus-university.svg', w: 123, h: 73 },
  },
  {
    titleEn: 'Languages',
    titleId: 'Bahasa',
    noteEn: 'Indonesian (native), English (professional)',
    noteId: 'Indonesia (native), Inggris (profesional)',
  },
];

function Label({ mark, children }: { mark?: Mark; children: React.ReactNode }) {
  // Display size is set inline (with the ratio) so the box is reserved before
  // the lazy file loads and the row does not grow under the reader.
  const k = mark ? Math.min(96 / mark.w, 32 / mark.h) : 1;
  return (
    <span className="h-record__label">
      {mark && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="h-record__mark"
          src={mark.src}
          alt=""
          width={mark.w}
          height={mark.h}
          style={{ width: Math.round(mark.w * k), aspectRatio: `${mark.w} / ${mark.h}` }}
          loading="lazy"
          decoding="async"
        />
      )}
      <span>{children}</span>
    </span>
  );
}

export function Record() {
  const en = useLocale() !== 'id';
  return (
    <section id="record" className="h-section h-record-section has-atmos" aria-labelledby="record-title">
      <Atmos grid lamp ruler />
      <div className="h-frame">
        <aside className="h-margin">
          <p className="h-note">
            <T en="Awards and credentials, each one issued by someone else, with a link where one exists." id="Penghargaan dan kredensial, semuanya diterbitkan pihak lain, dengan tautan bila ada." />
          </p>
        </aside>

        <div className="h-body">
          <h2 id="record-title" className="h-title">
            <T en="On the record" id="Tercatat" />
          </h2>

          <table className="h-record h-record--recognition">
            <caption className="h-record__caption">
              <T en="Recognition" id="Penghargaan" />
            </caption>
            <thead className="h-record__head">
              <tr>
                <th scope="col">
                  <T en="Year" id="Tahun" />
                </th>
                <th scope="col">
                  <T en="Award" id="Nama penghargaan" />
                </th>
                <th scope="col">
                  <T en="Note" id="Catatan" />
                </th>
              </tr>
            </thead>
            <tbody>
              {awards.map((a) => (
                <tr key={a.year + a.title}>
                  <th scope="row" className="num h-record__year">
                    {a.year}
                  </th>
                  <td className="h-record__name">
                    <Label mark={a.mark}>{a.title}</Label>
                  </td>
                  <td className="h-record__note">
                    {a.noteEn && <T en={a.noteEn} id={a.noteId ?? a.noteEn} />}
                    {a.href && (
                      <>
                        {' '}
                        <a
                          className="h-link"
                          href={a.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <T en={a.linkEn ?? 'Source ↗'} id={a.linkId ?? 'Sumber ↗'} />
                        </a>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <figure className="h-record__badge">
            <Image
              src="/genai-apac-builder-2026.png"
              alt={en ? 'Google Gen AI APAC Builder 2026 badge, issued for Novaliners' : 'Lencana Google Gen AI APAC Builder 2026, diterbitkan untuk Novaliners'}
              width={512}
              height={512}
              sizes="(max-width: 639px) 132px, 200px"
            />
            <figcaption>
              <span className="h-record__badge-label">
                <T en="Google Gen AI APAC Builder 2026" id="Google Gen AI APAC Builder 2026" />
              </span>{' '}
              <T
                en="Issued for Novaliners by Hack2skill and Google Cloud. Every project published on the Meet the Builders list receives one."
                id="Diterbitkan untuk Novaliners oleh Hack2skill dan Google Cloud. Setiap proyek yang tayang di daftar Meet the Builders menerimanya."
              />{' '}
              <a
                className="h-link"
                href="https://hack2skill.com/event/apac-genaiacademy?tab=meetBuilders"
                target="_blank"
                rel="noopener noreferrer"
              >
                <T en="See the list of builders ↗" id="Lihat daftar builder ↗" />
              </a>
            </figcaption>
          </figure>

          <table className="h-record h-record--credentials">
            <caption className="h-record__caption">
              <T en="Credentials" id="Kredensial" />
            </caption>
            <thead className="h-record__head">
              <tr>
                <th scope="col">
                  <T en="Credential" id="Nama kredensial" />
                </th>
                <th scope="col">
                  <T en="Detail" id="Rincian" />
                </th>
              </tr>
            </thead>
            <tbody>
              {credentials.map((c) => (
                <tr key={c.titleEn}>
                  <th scope="row" className="h-record__name">
                    <Label mark={c.mark}>
                      <T en={c.titleEn} id={c.titleId} />
                    </Label>
                  </th>
                  <td className="h-record__note">
                    <T en={c.noteEn} id={c.noteId} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
