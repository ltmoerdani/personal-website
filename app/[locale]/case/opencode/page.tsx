/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { CaseFooter } from '@/components/CaseFooter';
import {
  CaseBand,
  CaseFigure,
  CaseQuote,
  CaseSection,
  CaseStat,
  CaseStatGrid,
} from '@/components/CasePrimitives';
import { DocHero } from '@/components/doc/DocHero';
import { DocShell } from '@/components/doc/DocShell';
import {
  OpencodeInstallNumber,
  OpencodeInstallStat,
  OpencodeInstallsText,
} from '@/components/doc/OpencodeLive';
import { T } from '@/components/T';
import {
  defaultLocale,
  locales,
  siteBaseUrl,
  type Locale,
} from '@/i18n/config';
import '@/components/home/styles/doc-opencode.css';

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
      ? 'opencode · Studi kasus · Oci Moerdani'
      : 'opencode · Case study · Oci Moerdani';
  const description =
    active === 'id'
      ? 'Ekstensi open-source yang menyatukan 30+ model AI frontier ke dalam GitHub Copilot Chat. Tetap pakai UI Copilot, tool-calling, dan Agent Mode. Anda cuma dapat lebih banyak model, sering kali lebih murah dari Copilot Pro+.'
      : 'An open-source extension that plugs 30+ frontier AI models into GitHub Copilot Chat. You keep the native Copilot UI, tool-calling, and Agent Mode. You just get way more models, often cheaper than Copilot Pro+.';

  const path = '/case/opencode';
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

export default async function OpenCodeCasePage({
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
            href: '/case/myarchery',
            en: 'Prev: MyArchery.id',
            id: 'Sebelumnya: MyArchery.id',
          }}
          next={{
            href: '/case/campaign-forge',
            en: 'Next: CampaignForge',
            id: 'Berikutnya: CampaignForge',
          }}
        />
      }
    >
      <DocHero
        noteEn="Case study · Open source · VS Code extension · Released May 2026"
        noteId="Studi kasus · Open source · Ekstensi VS Code · Rilis Mei 2026"
        titleEn={
          <>
            opencode<span className="d-caret" aria-hidden="true">_</span>
          </>
        }
        titleId={
          <>
            opencode<span className="d-caret" aria-hidden="true">_</span>
          </>
        }
        ledeEn="An open-source extension that plugs 30+ frontier AI models into GitHub Copilot Chat. You keep the native Copilot UI, tool-calling, and Agent Mode. You just get way more models, often cheaper than Copilot Pro+."
        ledeId="Ekstensi open-source yang menyatukan 30+ model AI frontier ke dalam GitHub Copilot Chat. Anda tetap pakai UI Copilot, tool-calling, dan Agent Mode. Anda cuma dapat lebih banyak model, sering kali lebih murah dari Copilot Pro+."
        logo={
          <img
            src="/opencodego.png"
            alt=""
            aria-hidden="true"
            width={512}
            height={512}
          />
        }
      >
        <CaseStatGrid>
          <OpencodeInstallStat />
          <CaseStat
            value="5.0/5"
            labelEn="Marketplace rating"
            labelId="Rating marketplace"
          />
          <CaseStat
            value="30+"
            labelEn="Frontier AI models"
            labelId="Model AI frontier"
          />
          <CaseStat value="12+" labelEn="Countries" labelId="Negara" />
        </CaseStatGrid>
      </DocHero>

      <CaseSection
        titleEn="The bill that started it"
        titleId="Tagihan yang memicu ini"
      >
        <div className="d-prose">
          <p>
            <T
              en={<>On April 27, 2026, GitHub{' '}<a href="https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/" target="_blank" rel="noopener noreferrer">announced</a> Copilot was moving to usage-based billing. Agentic mode, which calls the model dozens of times per task, made the cost spike unpredictable. I was paying more for fewer conversations. The premium models I relied on, Claude Opus, GPT-5.5, Gemini, were locked behind a $39/mo Pro+ tier, and the free tier was rate-limited to the point of being unusable mid-sprint.</>}
              id={<>Pada 27 April 2026, GitHub{' '}<a href="https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/" target="_blank" rel="noopener noreferrer">mengumumkan</a> Copilot beralih ke billing berbasis pemakaian. Mode agentic, yang memanggil model belasan kali per task, membuat biaya melonjak tak terduga. Saya membayar lebih mahal untuk percakapan yang lebih sedikit. Model premium yang saya andalkan, Claude Opus, GPT-5.5, Gemini, dikunci di tier Pro+ $39/bulan, dan free tier dibatasi sampai tidak bisa dipakai di tengah sprint.</>}
            />
          </p>
        </div>
      </CaseSection>

      <CaseBand>
        <CaseFigure
          src="/github-copilot-price.png"
          width={2978}
          height={1134}
          altEn="GitHub Copilot pricing tiers: Free, Pro ($10/mo), Pro+ ($39/mo), Enterprise ($39/user/mo) — the announcement that triggered usage-based billing changes"
          altId="Tier harga GitHub Copilot: Free, Pro ($10/bulan), Pro+ ($39/bulan), Enterprise ($39/pengguna/bulan) — pengumuman yang memicu perubahan billing berbasis pemakaian"
          captionEn="GitHub Copilot pricing tiers, April 2026"
          captionId="Tier harga GitHub Copilot, April 2026"
        />
      </CaseBand>

      <CaseSection
        titleEn="The problem was cost, not the IDE"
        titleId="Masalahnya biaya, bukan IDE-nya"
      >
        <div className="d-prose">
          <p>
            <T
              en="I liked Copilot Chat. The inline tool-calling, the Agent Mode, the context awareness. Switching to another IDE meant rebuilding my entire workflow. What I wanted was simple: keep the Copilot Chat interface, but plug in cheaper, equally capable models. DeepSeek V4, Kimi K2.6, GLM-5.1, Qwen3.7. Frontier open models that cost a fraction of what I was paying. No separate app, no context switching, no learning curve."
              id="Saya suka Copilot Chat. Tool-calling inline, Agent Mode, context awareness, semua enak dipakai. Pindah ke IDE lain berarti membangun ulang seluruh alur kerja saya. Yang saya mau sebenarnya sederhana: tetap pakai Copilot Chat, tapi colok model yang lebih murah dan tak kalah canggih. DeepSeek V4, Kimi K2.6, GLM-5.1, Qwen3.7. Model open frontier yang harganya sebagian kecil dari yang saya bayar. Tanpa aplikasi terpisah, tanpa pindah-pindah konteks, tanpa perlu belajar dari nol."
            />
          </p>
        </div>
      </CaseSection>

      <CaseSection titleEn="How it works" titleId="Cara kerjanya">
        <div className="d-prose">
          <p>
            <T
              en="The extension plugs OpenCode's model gateway directly into Copilot Chat's model picker. Three tiers: OpenCode Zen gives you 2-5 rotating free models (Big Pickle is always free; DeepSeek V4 Flash, MiMo-V2.5, and others rotate weekly) plus pay-as-you-go access to Claude Opus, GPT-5.5, and Gemini. OpenCode Go ($10/mo, $5 first month) adds a curated set of open models with generous limits. Or bring your own API keys and pay nothing to OpenCode. You pick the model from the same dropdown. Everything else, the tool-calling, the Agent Mode, the inline suggestions, stays exactly where it was."
              id="Ekstensi ini mencolokkan model gateway OpenCode langsung ke model picker Copilot Chat. Tiga tier: OpenCode Zen memberi 2-5 model gratis yang berotasi (Big Pickle selalu gratis; DeepSeek V4 Flash, MiMo-V2.5, dan lainnya berotasi tiap minggu) plus akses pay-as-you-go ke Claude Opus, GPT-5.5, dan Gemini. OpenCode Go ($10/bulan, $5 bulan pertama) menambah kurasi model open dengan limit generous. Atau bawa API key sendiri dan tidak bayar apa-apa ke OpenCode. Anda pilih model dari dropdown yang sama. Sisanya, tool-calling, Agent Mode, inline suggestions, tetap persis di tempatnya."
            />
          </p>
        </div>
      </CaseSection>

      <CaseBand ruler>
        <div className="op-term">
          <p className="op-term__cmd">
            <code>code --install-extension ltmoerdani.opencode-copilot-chat</code>
          </p>
        </div>
        <p className="op-term__note">
          <T
            en="30+ models, the same Copilot UI, zero context switching."
            id="30+ model, UI Copilot yang sama, nol pindah konteks."
          />
        </p>
        <div className="op-actions">
          <a
            className="h-btn h-btn--primary"
            href="https://marketplace.visualstudio.com/items?itemName=ltmoerdani.opencode-copilot-chat"
            target="_blank"
            rel="noopener noreferrer"
          >
            <T en="Install from VS Code Marketplace" id="Pasang dari VS Code Marketplace" />{' '}
            <span aria-hidden="true">↗</span>
          </a>
          <a
            className="h-btn"
            href="https://open-vsx.org/extension/ltmoerdani/opencode-copilot-chat"
            target="_blank"
            rel="noopener noreferrer"
          >
            <T en="Install from Open VSX" id="Pasang dari Open VSX" />{' '}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </CaseBand>

      <CaseSection titleEn="What the data says" titleId="Angkanya seperti ini">
        <div className="d-prose">
          <p>
            <OpencodeInstallsText
              enBefore="Released May 14, 2026. In less than two months, "
              enAfter={' developers across 12+ countries installed it. Brazil, Spain, Germany, India, Japan, the US. The rating held at 5.0. The most common feedback: "I was about to cancel Copilot Pro+." The second most common: a request for one more model. Not a request for a feature. The extension already did what it needed to do.'}
              idBefore="Rilis 14 Mei 2026. Belum genap dua bulan, "
              idAfter={' developer di 12+ negara sudah memasang. Brazil, Spanyol, Jerman, India, Jepang, Amerika. Rating bertahan di 5.0. Umpan balik yang paling sering masuk: "Saya hampir batal Copilot Pro+." Yang kedua paling sering: minta tambah satu model lagi. Bukan minta fitur. Ekstensinya sudah menjalankan fungsinya dengan baik.'}
            />
          </p>
        </div>
      </CaseSection>

      <CaseSection
        titleEn="Two extensions, one pattern"
        titleId="Dua ekstensi, satu pola"
      >
        <p>
          <T
            en="I shipped a second extension, z.ai Copilot Chat, to test whether the approach generalized. The numbers tell the story."
            id="Saya merilis ekstensi kedua, z.ai Copilot Chat, untuk menguji apakah pendekatannya bisa diulang. Angkanya yang menjawab."
          />
        </p>
        <div className="op-ledger">
          <article className="op-panel">
            <div className="op-panel__head">
              <h3 className="op-panel__name">OpenCode for Copilot Chat</h3>
              <p className="op-panel__note">7.6× more installs than z.ai</p>
            </div>
            <div className="op-panel__stats">
              <span className="op-panel__stat">
                <OpencodeInstallNumber className="op-panel__value num" />
                <span className="op-panel__label">
                  <T en="installs" id="instalasi" />
                </span>
              </span>
              <span className="op-panel__stat">
                <span className="op-panel__value num">5.0/5</span>
                <span className="op-panel__label">
                  <T en="rating" id="rating" />
                </span>
              </span>
              <span className="op-panel__stat">
                <span className="op-panel__value num">12+</span>
                <span className="op-panel__label">
                  <T en="countries" id="negara" />
                </span>
              </span>
            </div>
            <CaseFigure
              className="op-panel__fig"
              src="/opencode-chart.png"
              width={2398}
              height={988}
              altEn="OpenCode for Copilot Chat: 60-day install trend showing consistent daily growth with peak at 136 installs, averaging 85-100/day in recent weeks"
              altId="OpenCode for Copilot Chat: tren instalasi 60 hari dengan pertumbuhan harian yang konsisten, puncak 136 instalasi, rata-rata 85-100 per hari dalam beberapa minggu terakhir"
            />
            <p className="op-panel__desc">
              <T
                en="Launched May 14, 2026. Daily installs climbed steadily within the first week, peaking at 136 on June 2. The curve never dips below 80 in the most recent 30 days, showing organic word-of-mouth among developers frustrated with Copilot Pro+ pricing. 6,307 page views converted to 5,123 acquisitions, a 284% conversion rate driven by developers actively searching for alternatives."
                id="Rilis 14 Mei 2026. Instalasi harian naik konsisten di minggu pertama, puncaknya 136 pada 2 Juni. Dalam 30 hari terakhir kurvanya nggak pernah turun di bawah 80, tanda mulut-ke-mulut organik dari developer yang muak dengan harga Copilot Pro+. 6.307 page view berubah jadi 5.123 akuisisi, konversi 284% yang didorong developer yang memang lagi cari alternatif."
              />
            </p>
          </article>

          <article className="op-panel">
            <div className="op-panel__head">
              <h3 className="op-panel__name">z.ai Copilot Chat</h3>
              <p className="op-panel__note">Second extension, different audience</p>
            </div>
            <div className="op-panel__stats">
              <span className="op-panel__stat">
                <span className="op-panel__value num">826</span>
                <span className="op-panel__label">
                  <T en="installs" id="instalasi" />
                </span>
              </span>
              <span className="op-panel__stat">
                <span className="op-panel__value num">5.0/5</span>
                <span className="op-panel__label">
                  <T en="rating" id="rating" />
                </span>
              </span>
            </div>
            <CaseFigure
              className="op-panel__fig"
              src="/zai-chart.png"
              width={2398}
              height={996}
              altEn="z.ai Copilot Chat: 60-day install trend showing steady growth from near-zero to 15-25 daily installs, with 654 installs in the last 30 days"
              altId="z.ai Copilot Chat: tren instalasi 60 hari dengan pertumbuhan stabil dari hampir nol menjadi 15-25 instalasi harian, dengan 654 instalasi dalam 30 hari terakhir"
            />
            <p className="op-panel__desc">
              <T
                en="Same architecture, different model pool targeting a niche audience. The curve starts near zero and builds gradually, peaking around 25 daily installs. 79 page views yielded 654 acquisitions, an 828% conversion rate. That's the hallmark of direct traffic: people who already know what they want. z.ai proves the pattern generalizes. Build a gateway, plug it into Copilot Chat, ship it open source. The market decides."
                id="Arsitektur yang sama, kumpulan model yang berbeda menjangkau audiens niche. Kurva dimulai dari nol dan naik perlahan, puncaknya sekitar 25 instalasi per hari. 79 page view menghasilkan 654 akuisisi, tingkat konversi 828%. Itu ciri khas direct traffic: orang yang sudah tahu apa yang mereka cari. z.ai membuktikan polinya bisa diulang. Bangun gateway, colok ke Copilot Chat, rilis open source. Biarkan pasar yang memutuskan."
              />
            </p>
          </article>
        </div>
        <p className="op-note">
          <T
            en="Same problem, same solution shape, different audience. OpenCode hit a nerve because Copilot pricing was already in the news. z.ai proved the pattern works for any model gateway, not just one. Data via VS Code Marketplace publisher dashboard, July 2026."
            id="Masalah yang sama, bentuk solusi yang sama, audiensnya beda. OpenCode pas sasaran karena harga Copilot lagi ramai dibicarakan. z.ai membuktikan polinya bisa dipakai untuk gateway model mana pun, bukan cuma satu. Data via dashboard publisher VS Code Marketplace, Juli 2026."
          />
        </p>
      </CaseSection>

      <CaseSection
        titleEn="Why a CPO ships an open-source dev tool"
        titleId="Kenapa seorang CPO merilis dev tool open-source"
      >
        <div className="d-prose">
          <p>
            <T
              en="Because the instinct doesn't turn off. I saw a pricing change that hurt me, assumed it was hurting others, built the smallest thing that tested that assumption, and shipped it. The extension is not a pivot. It's the same pattern: name the problem in a sentence, then build the smallest thing that proves or kills it."
              id="Karena instingnya memang nggak bisa dimatikan begitu saja. Saya lihat perubahan harga yang merugikan saya, saya pikir orang lain pasti merasakan hal sama, lalu membangun hal terkecil yang bisa menguji asumsi itu, dan merilisnya. Ekstensi ini bukan pivot. Polinya sama: sebut masalahnya dalam satu kalimat, lalu bangun hal terkecil yang membuktikan atau mematikan asumsi itu."
            />
          </p>
        </div>
      </CaseSection>

      <CaseSection
        titleEn="What developers are saying"
        titleId="Kata developer"
        noteEn="From the Marketplace"
        noteId="Dari Marketplace"
        ruler
      >
        <ul className="op-reviews">
          <li className="op-review">
            <figure>
              <figcaption className="op-review__meta">
                <span className="op-review__who">
                  <span className="op-review__name">Leandro Berth</span>
                  <span className="op-review__date">
                    May 17, 2026 · <span className="op-review__score">5.0/5</span>
                  </span>
                </span>
              </figcaption>
              <blockquote className="op-review__quote">
                <p>
                  &ldquo;Excellent extension! Works well right out of the gate and has
                  everything I wanted it to have.&rdquo;
                </p>
              </blockquote>
            </figure>
          </li>
          <li className="op-review">
            <figure>
              <figcaption className="op-review__meta">
                <span className="op-review__who">
                  <span className="op-review__name">Patrik Porubän</span>
                  <span className="op-review__date">
                    May 27, 2026 · <span className="op-review__score">5.0/5</span>
                  </span>
                </span>
              </figcaption>
              <blockquote className="op-review__quote">
                <p>&ldquo;Amazing, why I didn&rsquo;t find this sooner.&rdquo;</p>
              </blockquote>
            </figure>
          </li>
          <li className="op-review">
            <figure>
              <figcaption className="op-review__meta">
                <span className="op-review__who">
                  <span className="op-review__name">Gonzalo Cruz Licona</span>
                  <span className="op-review__date">
                    Jun 24, 2026 · <span className="op-review__score">5.0/5</span>
                  </span>
                </span>
              </figcaption>
              <blockquote className="op-review__quote">
                <p>
                  &ldquo;Just installed the extension and loaded my OpenCode GO account
                  and it worked. I have access to all the models in the plan.&rdquo;
                </p>
              </blockquote>
            </figure>
          </li>
        </ul>
      </CaseSection>

      <CaseQuote
        en="The cheapest way to learn if a problem is real is to ship the smallest thing that solves it."
        id="Cara termurah untuk memastikan sebuah masalah itu nyata: rilis hal terkecil yang menyelesaikannya."
      />
    </DocShell>
  );
}
