'use client';

import './styles/proof.css';
import { T } from '@/components/T';
import { InView } from './useInView';

type Quote = {
  name: string;
  country: { en: string; id: string };
  quote: string;
};

const quotes: Quote[] = [
  {
    name: 'almutaz_bellah',
    country: { en: 'Norway', id: 'Norwegia' },
    quote:
      'Thank you for the great work! The plan was detailed, well-researched, and you listened carefully to my notes. Creative and professional from start to finish.',
  },
  {
    name: 'salatas',
    country: { en: 'Indonesia', id: 'Indonesia' },
    quote:
      'Professional work, deep understanding of the business, and sharp data interpretation & presentation.',
  },
  {
    name: 'yashica23',
    country: { en: 'United States', id: 'Amerika Serikat' },
    quote: 'Quick, professional, and a great delivery. I can recommend his services without question.',
  },
  {
    name: 'gederay',
    country: { en: 'Indonesia', id: 'Indonesia' },
    quote:
      'The seller listened to exactly what I was expecting. The requirements were understood very quickly. I greatly appreciated the communication and service.',
  },
  {
    name: 'brampyvich',
    country: { en: 'Indonesia', id: 'Indonesia' },
    quote: 'Very fast response to revision requests, and a very detailed report. Highly recommended.',
  },
  {
    name: 'asudradji',
    country: { en: 'Indonesia', id: 'Indonesia' },
    quote: 'Thank you for your support and cooperation. Good luck and all the best for the future.',
  },
];

const [lead, ...others] = quotes;

export function Proof() {
  return (
    <section id="proof" className="h-section" aria-labelledby="proof-title">
      <div className="h-frame">
        <aside className="h-margin">
          <p className="h-note">
            <T
              en="Reviews from business-plan clients on Fiverr. Early-stage founder consulting, direct clients and referrals."
              id="Ulasan klien business plan di Fiverr. Konsultasi founder early-stage, klien langsung dan referral."
            />
          </p>
        </aside>

        <div className="h-body">
          <h2 className="h-title" id="proof-title">
            <T
              en={
                <>
                  Rated <span className="h-proof__score num">5.0</span> by founders in Norway, the United States and Indonesia.
                </>
              }
              id={
                <>
                  Rating <span className="h-proof__score num">5.0</span> dari founder di Norwegia, Amerika Serikat, dan Indonesia.
                </>
              }
            />
          </h2>

          <p className="h-lead h-proof__intro">
            <T
              en="Clients across three continents have rated the collaboration 5.0. What I can’t tell you is whether this approach scales past a handful of sessions per founder. So far it hasn’t needed to."
              id="Klien dari tiga benua memberi rating kolaborasi 5.0. Yang tidak bisa saya janjikan: apakah pendekatan ini bisa diskalakan lebih dari beberapa sesi per founder. Sejauh ini belum perlu."
            />
          </p>

          <div className="h-proof__grid">
            <InView as="figure" className="h-in h-proof__lead">
              <blockquote className="h-proof__quote h-proof__quote--lead">
                <span className="h-proof__open">“</span>
                {lead.quote}”
              </blockquote>
              <figcaption className="h-proof__cap">
                <span className="h-proof__name">{lead.name}</span>
                <span className="h-proof__meta">
                  , <T en={lead.country.en} id={lead.country.id} />
                </span>
              </figcaption>
            </InView>

            <ul className="h-proof__list">
              {others.map((q, i) => (
                <InView
                  as="li"
                  key={q.name}
                  className="h-in h-proof__item"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <figure className="h-proof__figure">
                    <blockquote className="h-proof__quote h-proof__quote--item">
                      <span className="h-proof__open">“</span>
                      {q.quote}”
                    </blockquote>
                    <figcaption className="h-proof__cap h-proof__cap--item">
                      {q.name}, <T en={q.country.en} id={q.country.id} />
                    </figcaption>
                  </figure>
                </InView>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
