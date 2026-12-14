'use client';

import './styles/record.css';
import { T } from '@/components/T';

type Award = {
  year: string;
  title: string;
  noteEn?: string;
  noteId?: string;
};

type Credential = {
  titleEn: string;
  titleId: string;
  noteEn: string;
  noteId: string;
};

const awards: Award[] = [
  {
    year: '2023',
    title: 'PitchFest Series, AMSI',
    noteEn: 'On behalf of Reka Cipta Digital',
    noteId: 'Atas nama Reka Cipta Digital',
  },
  {
    year: '2016',
    title: 'Alpha Startups ID #Batch 1, 1337 Ventures',
    noteEn: 'Pre-accelerator program',
    noteId: 'Program pre-accelerator',
  },
  {
    year: '2013',
    title: '2nd Winner Business Coach, SBM ITB ESTAR',
  },
];

const credentials: Credential[] = [
  {
    titleEn: 'Licensed Grade C Archery Judge',
    titleId: 'Juri Panahan Berlisensi Grade C',
    noteEn:
      '+ Wakabid Media & Database, Perpani Jakarta Timur, verified domain authority, not a personal claim',
    noteId:
      '+ Wakabid Media & Database, Perpani Jakarta Timur, otoritas domain terverifikasi, bukan klaim personal',
  },
  {
    titleEn: 'MBA Entrepreneurship',
    titleId: 'MBA Entrepreneurship',
    noteEn: 'Institut Teknologi Bandung',
    noteId: 'Institut Teknologi Bandung',
  },
  {
    titleEn: 'S.Kom., S.Si Mathematics & Computer Science',
    titleId: 'S.Kom., S.Si Mathematics & Computer Science',
    noteEn: 'BINUS University',
    noteId: 'BINUS University',
  },
  {
    titleEn: 'Languages',
    titleId: 'Bahasa',
    noteEn: 'Indonesian (native), English (professional)',
    noteId: 'Indonesia (native), Inggris (profesional)',
  },
];

export function Record() {
  return (
    <section id="record" className="h-section" aria-labelledby="record-title">
      <div className="h-frame">
        <aside className="h-margin">
          <p className="h-note">
            <T en="Things a third party signed." id="Hal-hal yang ditandatangani pihak ketiga." />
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
                  <T en="Award" id="Penghargaan" />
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
                  <td className="h-record__name">{a.title}</td>
                  <td className="h-record__note">
                    {a.noteEn && <T en={a.noteEn} id={a.noteId ?? a.noteEn} />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <table className="h-record h-record--credentials">
            <caption className="h-record__caption">
              <T en="Credentials" id="Kredensial" />
            </caption>
            <thead className="h-record__head">
              <tr>
                <th scope="col">
                  <T en="Credential" id="Kredensial" />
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
                    <T en={c.titleEn} id={c.titleId} />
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
