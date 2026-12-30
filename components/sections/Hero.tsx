'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Globe2, Layers, Hammer, Rocket } from 'lucide-react';
import { CountUp } from '../primitives';
import { HeroVideo } from './HeroVideo';

// Honest positioning — the flagship product is live; the company is still early.
type HeroStat = {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  value?: string;
  to?: number;
  suffix?: string;
};
const HERO_STATS: HeroStat[] = [
  { label: 'YieldAI Global', value: 'Live', icon: Rocket },
  { label: 'Available in', value: 'IN · US · CA', icon: Globe2 },
  { label: 'Market prices', value: 'Live data', icon: Layers },
  { label: 'Languages', value: '14', icon: Hammer },
];

// Above-the-fold motion animates transform only, never opacity. Fading the hero in
// from opacity:0 meant the SSR HTML shipped an invisible headline and delayed LCP
// until the fade finished. Sliding a fully-painted element costs nothing.
export function Hero() {
  return (
    // Height-bounded and vertically centred, so the footage reads as a frame
    // rather than a strip the content happens to sit on. svh on small screens
    // keeps mobile browser chrome from pushing the stats off the fold.
    // Asymmetric padding at every width: the nav is fixed and its card bottom
    // sits at ~83-86px, and vertical centring only clears it while min-h leaves
    // spare room — which it does not at 1366x768, where py-20 left a 4px gap.
    <section className="relative flex min-h-[86svh] items-center overflow-hidden pb-20 pt-28 lg:min-h-[88vh]">
      {/* cinematic farming footage, in place of the former mesh + grain backdrop */}
      <HeroVideo />

      <div className="container-narrow">
        {/* eyebrow — a translucent chip rather than the old solid white pill,
            which sat on the footage like a sticker */}
        <motion.div
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex w-fit max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-secondary shadow-[0_0_8px_1px_rgba(93,187,99,0.7)]" />
          <span className="text-center text-[10px] font-semibold uppercase tracking-[0.1em] text-white sm:text-[11px] sm:tracking-[0.14em]">
            AI-first AgriTech · YieldAI Global is live
          </span>
        </motion.div>

        {/* headline — display-lg throughout. display-xl's 2.75rem floor breaks
            this sentence over five lines on a 375px screen, and its 5rem ceiling
            forced a third line at 1440px that pushed the hero to 99vh. */}
        <motion.h1
          initial={{ y: 26 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-4xl text-balance text-center font-display text-display-lg text-white lg:mt-7"
        >
          Driving innovation and growth in{' '}
          <span className="text-brand-secondary">agriculture with AI</span>
        </motion.h1>

        <motion.p
          initial={{ y: 18 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-4 max-w-xl text-balance text-center text-[15px] leading-relaxed text-white/90 sm:mt-5 sm:text-lg"
        >
          YieldAI Global is live in the USA, India and Canada — AI crop advice, government
          market prices, weather and scheme guidance, in the farmer&rsquo;s own language.
        </motion.p>

        {/* Two tiers rather than four peers in a row: the decision first, the
            supporting routes beneath it. Every destination is unchanged. */}
        <motion.div
          initial={{ y: 18 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 flex flex-col items-center gap-4 sm:mt-9"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            {/* The white pill carries the conversion action. btn-primary is
                ink-900 on an ink-900 wash, so against this footage it receded
                behind the white secondary and inverted the hierarchy.
                btn-green was the other candidate and is not usable here: its
                gradient ends at #2E9E5B, where 14px white text measures 3.4:1. */}
            <a href="https://yieldaiglobal.com" target="_blank" rel="noopener" className="btn-secondary">
              Start Free Trial <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-300 hover:bg-white/20"
            >
              Explore YieldAI Global
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <a
              href="https://play.google.com/store/apps/details?id=com.yieldaiglobal.app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get YieldAI Global on Google Play"
              className="inline-flex shrink-0 transition-transform hover:-translate-y-0.5"
            >
              {/* Google's official badge artwork, used unmodified and scaled proportionally. */}
              <img
                src="/google-play-badge.png"
                alt="Get it on Google Play"
                width={646}
                height={250}
                className="h-10 w-auto"
              />
            </a>
            <a href="#farmer" className="btn-ghost text-white/80 hover:text-white">
              See how farmers use it →
            </a>
          </div>
        </motion.div>

        {/* Stats as one compact strip. Four white cards here read as a product
            dashboard and buried the footage; this states the same four facts
            in a single band. */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mx-auto mt-9 flex w-fit max-w-full flex-wrap items-center justify-center gap-x-7 gap-y-4 rounded-2xl border border-white/15 bg-white/[0.08] px-5 py-3.5 backdrop-blur-md sm:mt-10 sm:gap-x-10 sm:rounded-full sm:px-8"
        >
          {HERO_STATS.map((s) => (
            <div key={s.label} className="flex items-center gap-2.5">
              <s.icon className="h-4 w-4 shrink-0 text-brand-secondary" aria-hidden="true" />
              <div className="text-left">
                <div className="font-display text-sm font-semibold leading-tight text-white">
                  {s.value ? s.value : <CountUp to={s.to as number} suffix={s.suffix} />}
                </div>
                <div className="text-[11px] leading-tight text-white/75">{s.label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
