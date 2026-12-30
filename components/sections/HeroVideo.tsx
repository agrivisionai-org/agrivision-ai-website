'use client';

import { Pause, Play } from 'lucide-react';
import {
  useCallback,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from 'react';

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
 * Poster and readability wash, with the video layered between them when there
 * is one. Entirely decorative, which is why the control that drives the video
 * deliberately lives outside this subtree.
 *
 * This is rendered unconditionally by HeroVideo so that it survives the video
 * mounting, unmounting and the reduced-motion setting changing: swapping the
 * root element type would make React drop the poster and build a new one.
 */
function Backdrop({ children }: { children?: ReactNode }) {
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

      {children}

      {/* Two-part wash rather than one flat sheet. A uniform veil heavy enough
          for the text flattens the whole frame; this keeps the overall layer
          light so the footage still reads at the edges... */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900/58 via-ink-900/36 to-ink-900/72" />

      {/* ...and concentrates the darkness behind the text column, which is the
          only place it is actually needed. Weights set from measurement against
          every second of the footage, not by eye. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 92% 88% at 50% 42%, rgba(20,23,28,0.73), rgba(20,23,28,0.33) 60%, rgba(20,23,28,0) 86%)',
        }}
      />
    </div>
  );
}

/**
 * The video element alone.
 *
 * Split out from HeroVideo so the breakpoint read below stays client-only: this
 * component never renders on the server or during hydration, which is what lets
 * the source be chosen in a lazy initialiser.
 *
 * Reading it once matters. Rotating a phone crosses 767px, and a live answer
 * there would pull the other encode down on top of the one already fetched —
 * 5.4 MB of it, on the connection least able to afford it.
 */
function HeroVideoElement({
  videoRef,
  visible,
  onCanPlay,
  onPlaying,
  onPause,
}: {
  videoRef: RefObject<HTMLVideoElement | null>;
  visible: boolean;
  onCanPlay: () => void;
  onPlaying: () => void;
  onPause: () => void;
}) {
  const [src] = useState(() =>
    window.matchMedia(MOBILE_QUERY).matches ? MOBILE_SRC : DESKTOP_SRC,
  );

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
      onCanPlay={onCanPlay}
      onPlaying={onPlaying}
      onPause={onPause}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
        visible ? 'opacity-100' : 'opacity-0'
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
  const videoRef = useRef<HTMLVideoElement>(null);

  // The element has played at least one frame: drives the fade-in, and whether
  // a control is offered at all.
  const [hasStarted, setHasStarted] = useState(false);
  // Mirrors the element rather than our own intent, because it is set from the
  // element's own events. A pause the browser performs itself — Low Power Mode,
  // a backgrounded tab — then still shows "Play" over the frame it froze.
  const [isPaused, setIsPaused] = useState(false);
  // Separate from isPaused, and kept only to stop `canplay` — which re-fires
  // after rebuffering or a seek — restarting a video somebody deliberately
  // stopped. Held here, not in the child, so it survives the video unmounting
  // when reduced motion is switched on and back off.
  const [userPaused, setUserPaused] = useState(false);

  // Autoplay can still be refused — iOS Low Power Mode and data-saver modes both
  // do it. The poster is already on screen, so a rejection simply leaves the
  // video hidden rather than showing a dead frame.
  const startPlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video || userPaused) return;
    // Set muted on the element too: an unmuted video is refused autoplay
    // everywhere, and this costs nothing if the attribute already took.
    video.muted = true;
    video.play().catch(() => {});
  }, [userPaused]);

  const togglePlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video.muted = true;
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  }, []);

  // The label and icon follow these two, never the play() promise. A promise
  // rejected by a second click arriving mid-play would otherwise desync them.
  const handlePlaying = useCallback(() => {
    setHasStarted(true);
    setIsPaused(false);
  }, []);
  const handlePause = useCallback(() => setIsPaused(true), []);

  const showsVideo = prefersReducedMotion === false;

  return (
    <>
      <Backdrop>
        {showsVideo ? (
          <HeroVideoElement
            videoRef={videoRef}
            visible={hasStarted}
            onCanPlay={startPlayback}
            onPlaying={handlePlaying}
            onPause={handlePause}
          />
        ) : null}
      </Backdrop>

      {/* WCAG 2.2.2: anything that moves by itself for over five seconds
          alongside other content needs a way to stop it, and honouring
          prefers-reduced-motion does not discharge that.

          It sits outside the aria-hidden backdrop, or assistive technology
          could not reach it, and appears only once a frame has actually played
          — if autoplay was refused the poster is static and nothing is moving.

          focus-visible:rounded-full restores the circle: the global
          :focus-visible rule in globals.css sets border-radius: 10px, and it
          outranks rounded-full, so a keyboard focus squared the button off. */}
      {showsVideo && hasStarted ? (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPaused ? 'Play background video' : 'Pause background video'}
          // Bottom-right, not top-right: the eyebrow pill runs nearly edge to
          // edge on a phone, and anything in the band below the nav lands on
          // top of it. The hero is height-bounded now, so this stays in view.
          className="absolute bottom-5 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-ink-900/75 text-white transition-colors hover:bg-ink-900/90 focus-visible:rounded-full sm:bottom-6 sm:right-6"
        >
          {isPaused ? (
            <Play className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      ) : null}
    </>
  );
}
