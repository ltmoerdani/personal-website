'use client';

import './styles/proof.css';
import { T } from '@/components/T';
import { InView } from './useInView';
import { Atmos } from './Atmos';
import { FlagId, FlagNo, FlagUs } from './Marks';

type Quote = {
  name: string;
  country: { en: string; id: string };
  quote: string;
  avatar?: string;
};

/* Six verbatim reviews from the public Fiverr profile (checked 16 Dec 2026):
   five on Business Plans for Startups, one on Business Model Canvas, all 5.0.
   Only the channel, service, handle and country are documented — no dates,
   no per-quote scores — so those are the only labels shown. */
const quotes: Quote[] = [
  {
    name: 'almutaz_bellah',
    country: { en: 'Norway', id: 'Norwegia' },
    quote:
      'Thank you for the great work! The plan was detailed, well-researched, and you listened carefully to my notes. Overall, creative and professional service!',
    avatar: '/reviews/almutaz-bellah.jpg',
  },
  {
    name: 'salatas',
    country: { en: 'Indonesia', id: 'Indonesia' },
    quote: 'professional of work, deep understanding and Data interpretatin & presentation.',
  },
  {
    name: 'yashica23',
    country: { en: 'United States', id: 'Amerika Serikat' },
    quote:
      'This seller was quick, professional and produced a great delivery. I can recommend his services without question.',
    avatar: '/reviews/yashica23.jpg',
  },
  {
    name: 'gederay',
    country: { en: 'Indonesia', id: 'Indonesia' },
    quote:
      'The seller listened to exactly what I was expecting in a paper. A very positive experience. The requirements were understood very quickly. I greatly appreciated the communication and service.',
    avatar: '/reviews/gederay.jpg',
  },
  {
    name: 'brampyvich',
    country: { en: 'Indonesia', id: 'Indonesia' },
    quote: 'Very fast response to revision request, and very detailed report. Highly recommended.',
    avatar: '/reviews/brampyvich.jpg',
  },
  {
    name: 'asudradji',
    country: { en: 'Indonesia', id: 'Indonesia' },
    quote: 'Thank You for Your Support and Cooperation, Good Luck and Best for Your Future..',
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

/** Real reviewer photo where Fiverr has one; a quiet monogram where it doesn't. */
function Avatar({ q }: { q: Quote }) {
  if (q.avatar) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className="h-proof__avatar"
        src={q.avatar}
        alt=""
        width={40}
        height={40}
        loading="lazy"
        decoding="async"
      />
    );
  }
  const initials = q.name
    .split(/[_\d]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
  return (
    <span className="h-proof__avatar h-proof__avatar--mono" aria-hidden="true">
      {initials}
    </span>
  );
}

function Flag({ country }: { country: Quote['country'] }) {
  if (country.en === 'Norway') return <FlagNo className="h-proof__flag" />;
  if (country.en === 'United States') return <FlagUs className="h-proof__flag" />;
  return <FlagId className="h-proof__flag" />;
}

export function Proof() {
  return (
    <section id="proof" className="h-section h-proof has-atmos" aria-labelledby="proof-title">
      <Atmos aurora paper grid lamp ruler />
      <div className="h-frame">
        <aside className="h-margin">
          <p className="h-note">
            <T
              en="Reviews from founders who hired me on Fiverr to write a business plan or a business model canvas. My other consulting work comes from direct clients and referrals."
              id="Ulasan dari founder yang menyewa saya di Fiverr untuk menyusun business plan atau business model canvas. Pekerjaan konsultasi lainnya datang dari klien langsung dan referral."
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
              en="They hired me to turn an idea into a business plan or a business model canvas they could take to investors. What they mention: I listen, I understand the business, and I deliver fast."
              id="Mereka menyewa saya untuk mengubah ide menjadi business plan atau business model canvas yang siap dibawa ke investor. Yang mereka sebut: saya mendengarkan, memahami bisnisnya, dan cepat menyelesaikan."
            />
          </p>

          <div className="h-proof__rating">
            <Stars />
            <span className="h-proof__rating-score num">5.0</span>
            <a
              className="h-proof__rating-note"
              href="https://www.fiverr.com/ltmoerdani"
              target="_blank"
              rel="noopener noreferrer"
            >
              <T
                en={
                  <>
                    Fiverr · business plans &amp; model canvas<span aria-hidden="true"> ↗</span>
                  </>
                }
                id={
                  <>
                    Fiverr · business plan &amp; business model canvas<span aria-hidden="true"> ↗</span>
                  </>
                }
              />
              <span className="h-sr">
                {' '}
                <T en="(opens in a new tab)" id="(membuka di tab baru)" />
              </span>
            </a>
          </div>

          <InView as="figure" className="h-in h-proof__lead">
            <blockquote className="h-proof__quote h-proof__quote--lead">
              <span className="h-proof__open">“</span>
              {lead.quote}”
            </blockquote>
            <figcaption className="h-proof__cap">
              <Avatar q={lead} />
              <span className="h-proof__who">
                <span className="h-proof__name">{lead.name}</span>
                <span className="h-proof__where">
                  <Flag country={lead.country} />
                  <T en={lead.country.en} id={lead.country.id} />
                </span>
              </span>
            </figcaption>
          </InView>

          <div className="h-proof__more">
            <InView as="figure" className="h-in h-proof__feature" style={{ transitionDelay: '60ms' }}>
              <blockquote className="h-proof__quote h-proof__quote--feature">{feature.quote}</blockquote>
              <figcaption className="h-proof__cap">
                <Avatar q={feature} />
                <span className="h-proof__who">
                  <span className="h-proof__name">{feature.name}</span>
                  <span className="h-proof__where">
                    <Flag country={feature.country} />
                    <T en={feature.country.en} id={feature.country.id} />
                  </span>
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
                      <Avatar q={q} />
                      <span className="h-proof__who">
                        <span className="h-proof__name">{q.name}</span>
                        <span className="h-proof__where">
                          <Flag country={q.country} />
                          <T en={q.country.en} id={q.country.id} />
                        </span>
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
