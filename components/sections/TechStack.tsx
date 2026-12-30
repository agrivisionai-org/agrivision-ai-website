'use client';

import { Reveal } from '../primitives';

// The actual production stack. These are set as wordmarks in the site's own type
// rather than vendor logo files: none are vendored in public/, and most of these
// marks carry brand-usage conditions worth checking before they go on a page.
const STACK = [
  'Next.js',
  'FastAPI',
  'PostgreSQL',
  'OpenAI',
  'Stripe',
  'Cloudflare R2',
  'Vercel',
  'Google Maps',
  'OpenWeather',
  'PostHog',
  'Clerk',
  'TypeScript',
  'PyTorch',
  'Redis',
];

export function TechStack() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="container-narrow">
        <Reveal>
          <div className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-500">
            Building on a modern, production-grade stack
          </div>
        </Reveal>

        {/* A still grid, not a marquee. Perpetual motion behind static text is
            hard to read past, holds a composited layer for as long as it is on
            screen, and cannot honour prefers-reduced-motion by construction. */}
        <Reveal delay={0.1}>
          <ul className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4 lg:grid-cols-7">
            {STACK.map((name) => (
              <li key={name} className="flex items-center justify-center text-center">
                <span className="font-display text-sm font-medium text-ink-400 transition-colors duration-300 hover:text-ink-700 sm:text-base">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
