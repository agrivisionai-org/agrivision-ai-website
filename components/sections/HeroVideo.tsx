'use client';

import { useCallback, useRef, useState, useSyncExternalStore } from 'react';

const POSTER_SRC = '/video/agrivision-poster.webp';
const DESKTOP_SRC = '/video/agrivision-desktop.mp4';
const MOBILE_SRC = '/video/agrivision-mobile.mp4';

// Tailwind's `md` boundary. Below it we fetch the 2.2 MB mobile encode rather
// than the 5.4 MB desktop one.
const MOBILE_QUERY = '(max-width: 767px)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Live media query, safe to call during SSR.
 *
 * Returns null until the client has hydrated, because the server cannot know
 * the answer; callers treat null as "not yet, show the still".
 */
function useMediaQuery(query: string): boolean | null {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onStoreChange);
      return () => list.removeEventListener('change', onStoreChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => null,
  );
}

/**
 * The video itself. Mounted only on the client and only when motion is allowed,
 * which is what lets the breakpoint be read once in a lazy initialiser.
 *
 * Reading it once matters: rotating a phone crosses 767px, and a live answer
 * there would pull the other encode down on top of the one already fetched —
 * 5.4 MB of it, on the connection least able to afford it. Because `src` is
 * fixed for the life of this component, a plain boolean is enough to track
 * playback and cannot go stale against a changing source.
 */
function HeroVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [src] = useState(() =>
    window.matchMedia(MOBILE_QUERY).matches ? MOBILE_SRC : DESKTOP_SRC,
  );

  // Autoplay can still be refused — iOS Low Power Mode and data-saver modes both
  // do it. The poster is already on screen, so a rejection simply leaves the
  // video hidden rather than showing a dead frame.
  const startPlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    // Set muted on the element too: an unmuted video is refused autoplay
    // everywhere, and this costs nothing if the attribute already took.
    video.muted = true;
    video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={POSTER_SRC}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      tabIndex={-1}
      onCanPlay={startPlayback}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
        isPlaying ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
}

/**
 * Cinematic hero backdrop.
 *
 * The poster is painted by a plain div that never unmounts, so there is no black
 * frame while the video buffers and nothing moves when it arrives — the video
 * fades in on top once it is genuinely playing.
 *
 * The source is picked in JS rather than with `<source media>`: a browser that
 * has chosen a `<source>` never re-evaluates it, and support for the media
 * attribute on video sources is inconsistent.
 */
export function HeroVideo() {
  // Stays live, so switching reduced motion on drops the video immediately.
  // Null during SSR and hydration, so no video is requested until the client
  // has told us it is wanted.
  const prefersReducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);

  return (
    <div
      // bg-ink-900 is the floor: if the poster is slow or fails outright, the
      // wash alone over a light page would leave white text on pale grey.
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-ink-900"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${POSTER_SRC}')` }}
      />

      {prefersReducedMotion === false ? <HeroVideoPlayer /> : null}

      {/* Readability wash. Measured against every second of the footage: the
          brightest frames behind the headline reach rgb(249,252,159), and at
          these weights white holds 8.8:1 and the brand-secondary accent 3.7:1. */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900/80 via-ink-900/72 to-ink-900/88" />
    </div>
  );
}
