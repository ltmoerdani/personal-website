'use client';

import './styles/proof.css';
import { T } from '@/components/T';
import { InView } from './useInView';

type Quote = {
  name: string;
  country: { en: string; id: string };
  quote: string;
};

/* Six verbatim reviews from Fiverr, all for business plans, all 5.0.
   Only the channel, service, handle and country are documented — no dates,
   no per-quote scores — so those are the only labels shown. */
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

const lead = quotes[0]; // almutaz_bellah, Norway — the longest, most detailed review
const feature = quotes[3]; // gederay, Indonesia — the longest of the rest
const rest = quotes.filter((q) => q !== lead && q !== feature);

/** Five stars drawn as SVG. Ink, not accent: the accent is reserved for the pencil. */
function Stars() {
  return (
    <span className="h-proof__stars" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" focusable="false">
          <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.79L10 14.78 4.8 17.5l.99-5.79-4.21-4.1 5.82-.85z" />
        </svg>
      ))}
    </span>
  );
}

export function Proof() {
  return (
    <section id="proof" className="h-section h-proof" aria-labelledby="proof-title">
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

          <div className="h-proof__rating">
            <Stars />
            <span className="h-proof__rating-score num">5.0</span>
            <span className="h-proof__rating-note">
              <T
                en="Fiverr · business plans for startups"
                id="Fiverr · business plan untuk startup"
              />
            </span>
          </div>

          <InView as="figure" className="h-in h-proof__lead">
            <blockquote className="h-proof__quote h-proof__quote--lead">
              <span className="h-proof__open">“</span>
              {lead.quote}”
            </blockquote>
            <figcaption className="h-proof__cap">
              <span className="h-proof__name">{lead.name}</span>
              <span className="h-proof__where">
                <T en={lead.country.en} id={lead.country.id} />
              </span>
            </figcaption>
          </InView>

          <div className="h-proof__more">
            <InView as="figure" className="h-in h-proof__feature" style={{ transitionDelay: '60ms' }}>
              <blockquote className="h-proof__quote h-proof__quote--feature">{feature.quote}</blockquote>
              <figcaption className="h-proof__cap">
                <span className="h-proof__name">{feature.name}</span>
                <span className="h-proof__where">
                  <T en={feature.country.en} id={feature.country.id} />
                </span>
              </figcaption>
            </InView>

            <ul className="h-proof__list">
              {rest.map((q, i) => (
                <InView
                  as="li"
                  key={q.name}
                  className="h-in h-proof__item"
                  style={{ transitionDelay: `${(i + 1) * 60}ms` }}
                >
                  <figure className="h-proof__figure">
                    <blockquote className="h-proof__quote h-proof__quote--item">{q.quote}</blockquote>
                    <figcaption className="h-proof__cap">
                      <span className="h-proof__name">{q.name}</span>
                      <span className="h-proof__where">
                        <T en={q.country.en} id={q.country.id} />
                      </span>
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
