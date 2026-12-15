'use client';

import './styles/exhibit.css';
import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';

/**
 * A product exhibit: a short loop rendered with Remotion from the real UI
 * (source in /video, output in /public/exhibits). Evidence attached to the
 * spec, so it carries a caption like a figure in a document.
 *
 * - Phones (<600px) get a 4:5 portrait cut where a virtual camera follows the
 *   action, so the UI stays readable; larger screens get the 16:10 cut.
 * - Loads nothing until it is near the viewport (preload="none" + poster).
 * - Plays only while at least 40% visible; pauses when scrolled away.
 * - prefers-reduced-motion: stays on the poster until the reader presses play.
 * - Always has a visible pause/play control (WCAG 2.2.2).
 */
const PHONE = '(max-width: 599px)';
/** Seconds: where each rendered clip has finished fading in from blank. The
    first play starts here so the poster hands over to a full frame, not to
    the blank paper the clip opens (and loops) on. */
const START = 0.3;

export function Exhibit({
  id,
  letter,
  captionEn,
  captionId,
  altEn,
  altId,
  onInk = false,
}: {
  id: string;
  letter: string;
  captionEn: string;
  captionId: string;
  altEn: string;
  altId: string;
  onInk?: boolean;
}) {
  const locale = useLocale();
  const en = locale !== 'id';
  const video = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);
  const reduced = useRef(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    // React may not serialise `muted` on the server; iOS autoplay needs it set.
    v.muted = true;

    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced.current) userPaused.current = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) {
          v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        } else if (!entry.isIntersecting && !v.paused) {
          v.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [id]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      userPaused.current = true;
      v.pause();
      setPlaying(false);
    }
  };

  // Loop by hand: later passes keep the clip's own fade through the paper.
  const rewind = () => {
    const v = video.current;
    if (!v) return;
    v.currentTime = 0;
    if (!userPaused.current) v.play().catch(() => setPlaying(false));
  };

  const label = en ? `Exhibit ${letter}` : `Lampiran ${letter}`;

  return (
    <figure className={`h-exhibit ${onInk ? 'on-ink' : ''}`}>
      <div className="h-exhibit__stage">
        {/* Poster as <img> with a media-scoped <source>: only the selected cut is
            ever fetched, on any screen, before the video loads (preload="none"). */}
        <picture>
          <source media={PHONE} srcSet={`/exhibits/${id}-m.jpg`} />
          <img src={`/exhibits/${id}.jpg`} alt="" width={1280} height={800} />
        </picture>
        {/* The clips open on blank paper and fade in. The #t fragment starts the
            first play past the fade, so the poster is never swapped for a
            blank frame; `loop` is replaced by onEnded, which rewinds to 0. */}
        <video
          ref={video}
          muted
          playsInline
          preload="none"
          width={1280}
          height={800}
          aria-label={en ? altEn : altId}
          onEnded={rewind}
        >
          <source src={`/exhibits/${id}-m.mp4#t=${START}`} type="video/mp4" media={PHONE} />
          <source src={`/exhibits/${id}.mp4#t=${START}`} type="video/mp4" />
        </video>
      </div>
      <figcaption className="h-exhibit__foot">
        <span className="h-exhibit__caption">
          <span className="h-exhibit__label">{label}.</span> {en ? captionEn : captionId}{' '}
          <span className="h-exhibit__fine">
            {en ? 'Rebuilt from the production UI, sample data.' : 'Dibangun ulang dari UI produksi, data contoh.'}
          </span>
        </span>
          <button
            type="button"
            className="h-exhibit__toggle"
            onClick={toggle}
            aria-label={playing ? (en ? `Pause ${label}` : `Jeda ${label}`) : en ? `Play ${label}` : `Putar ${label}`}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              {playing ? (
                <path d="M3 2h3v10H3zM8 2h3v10H8z" fill="currentColor" />
              ) : (
                <path d="M3 1.5v11l9.5-5.5z" fill="currentColor" />
              )}
            </svg>
          </button>
      </figcaption>
    </figure>
  );
}
