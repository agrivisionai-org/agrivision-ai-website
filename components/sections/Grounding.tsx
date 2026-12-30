'use client';

import { Reveal, SectionEyebrow, GradientOrb } from '../primitives';
import { BadgeIndianRupee, Sprout, CloudSun, Landmark, ShieldCheck } from 'lucide-react';

// Copy is unchanged. `cites` only ever repeats a source the body already names —
// weather names none, so it carries none. Nothing here is a new claim, and per
// the editorial rules in README.md nothing may become one.
const SOURCES = [
  {
    icon: BadgeIndianRupee,
    title: 'Government market prices',
    body: 'Real government mandi rates from official sources like AGMARKNET and e-NAM — with the date, benchmarked against the Minimum Support Price (MSP).',
    cites: ['AGMARKNET', 'e-NAM', 'MSP'],
  },
  {
    icon: Sprout,
    title: 'Agronomy you can cite',
    body: 'Crop guidance grounded in credible agronomic sources — ICAR, FAO, and state agriculture departments — not whatever a model happens to say.',
    cites: ['ICAR', 'FAO', 'State agriculture departments'],
  },
  {
    icon: CloudSun,
    title: 'Weather & alerts',
    body: 'Location-based weather and early pest-and-disease signals, so advice reflects what is actually happening in the field.',
    cites: [],
  },
  {
    icon: Landmark,
    title: 'Government schemes',
    body: 'Clear, accurate guidance on schemes like PM-KISAN and PMFBY, drawn from official programme details.',
    cites: ['PM-KISAN', 'PMFBY'],
  },
];

export function Grounding() {
  return (
    <section id="grounding" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mesh-soft pointer-events-none absolute inset-0 -z-10" />
      <GradientOrb className="-left-40 bottom-0" color="#0A84FF" size={480} />

      <div className="container-narrow">
        {/* Editorial two-column: the argument stays beside the evidence while it
            is read, instead of a four-up card grid that reads as a feature list. */}
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionEyebrow>Why you can trust it</SectionEyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 text-balance font-display text-display-lg text-ink-900">
                Answers grounded in <span className="gradient-text-green">real data</span>, not guesswork.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 text-base leading-relaxed text-ink-700">
                An AI is only as good as what it stands on. YieldAI reasons over real, current, citable
                data — and answers in the farmer&rsquo;s own language. The hard part was never sounding smart;
                it was being right.
              </p>
            </Reveal>
          </div>

          {/* Numbered entries separated by hairlines rather than boxed in cards:
              fewer borders, more whitespace, and the reading order stays obvious. */}
          <ol className="-mt-2">
            {SOURCES.map((s, i) => (
              <Reveal key={s.title} delay={0.1 + i * 0.07} className="block">
                <li className="group flex gap-5 border-t border-ink-900/[0.08] py-7 first:border-t-0 first:pt-2 sm:gap-6">
                  <div className="flex shrink-0 flex-col items-center gap-3">
                    <span className="font-display text-xs font-semibold tabular-nums text-ink-400">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary transition-colors duration-300 group-hover:bg-brand-primary/15">
                      <s.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-ink-900">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.body}</p>

                    {s.cites.length > 0 ? (
                      <ul className="mt-3.5 flex flex-wrap gap-1.5">
                        {s.cites.map((c) => (
                          <li
                            key={c}
                            className="rounded-full border border-ink-900/[0.09] bg-white px-2.5 py-1 text-[11px] font-medium text-ink-600"
                          >
                            {c}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Safety line. README.md lists this as product-critical and says not to
            soften it, so the wording below is unchanged. */}
        <Reveal delay={0.2} className="mt-14 block">
          <div className="flex items-start gap-4 rounded-2xl border border-brand-primary/20 bg-brand-primary/[0.05] p-6 sm:p-7">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-primary/15 text-brand-primary">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-sm leading-relaxed text-ink-800">
              <strong className="font-semibold text-ink-900">Honest when it doesn&rsquo;t know.</strong>{' '}
              For anything high-stakes — like exact chemical doses — YieldAI is built to send the farmer
              to their local agriculture extension officer or Krishi Vigyan Kendra rather than risk a
              confident wrong answer. A wrong answer can cost someone a season, so that rule is baked in.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
