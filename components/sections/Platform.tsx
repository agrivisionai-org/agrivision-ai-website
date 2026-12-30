'use client';

import { useState } from 'react';
import { Reveal, SectionEyebrow, GradientOrb } from '../primitives';
import {
  LayoutDashboard,
  Tractor,
  MapPin,
  UsersRound,
  FlaskConical,
  Sprout,
  ScanLine,
  Bug,
  BadgeIndianRupee,
  Landmark,
  Droplets,
  MessageCircle,
  CloudSun,
  Target,
  BarChart3,
  LineChart,
  Mic,
  ArrowUpRight,
} from 'lucide-react';

const GROUPS = [
  {
    title: 'Plan & manage',
    body: 'One place for every field, season and record.',
    accent: '#0F6B3E',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard' },
      { icon: Tractor, label: 'My Farms' },
      { icon: MapPin, label: 'Field Scouting' },
      { icon: UsersRound, label: 'Extension Worker CRM' },
    ],
  },
  {
    title: 'Crop intelligence',
    body: 'What to grow, what is wrong, and what is coming.',
    accent: '#0A84FF',
    items: [
      { icon: FlaskConical, label: 'Soil Analysis' },
      { icon: Sprout, label: 'Crop Recommendation' },
      { icon: ScanLine, label: 'Disease Detection' },
      { icon: Bug, label: 'Pest Prediction' },
      { icon: LineChart, label: 'Yield Prediction' },
    ],
  },
  {
    title: 'Market & money',
    body: 'What the crop is worth, and what the state will pay toward it.',
    accent: '#C9922B',
    items: [
      { icon: BadgeIndianRupee, label: 'Market Prices' },
      { icon: Target, label: 'Price Targets' },
      { icon: Landmark, label: 'Government Schemes' },
    ],
  },
  {
    title: 'Signals & insight',
    body: 'The alerts and numbers that drive the next decision.',
    accent: '#7A4FD1',
    items: [
      { icon: CloudSun, label: 'Weather Intelligence' },
      { icon: Droplets, label: 'Irrigation Scheduling' },
      { icon: BarChart3, label: 'Analytics' },
      { icon: Mic, label: 'Voice Assistant' },
      { icon: MessageCircle, label: 'Ask AI' },
    ],
  },
];

// Every label above maps to a screen that exists in the product: a page under
// frontend/src/pages or a tab under bolt-app/project/app/(tabs). Five labels that did
// not were removed - Farm Calendar, Farm History, Profit Prediction, Store Locator and
// Drone Marketplace - and five real modules that were missing took their place. Store
// Locator, Drone Marketplace and Farm History returned no match anywhere in either
// codebase. Keep this grid and llms.txt in step; the count is derived from the list,
// not the other way round.
const FACTS = [
  { value: '17', label: 'Modules in the platform' },
  { value: '14', label: 'Languages supported' },
  { value: '3', label: 'Countries live' },
  { value: '3', label: 'Government price feeds' },
];

// Flattened once, so the grid is a single list rather than four boxes of boxes.
const ALL_MODULES = GROUPS.flatMap((g) =>
  g.items.map((it) => ({ ...it, group: g.title, accent: g.accent })),
);

export function Platform() {
  // "All" is the default, so every module is in the server-rendered HTML and
  // nothing is hidden behind an interaction for a reader or a crawler.
  const [active, setActive] = useState<string | null>(null);
  const shown = active ? ALL_MODULES.filter((m) => m.group === active) : ALL_MODULES;
  const activeGroup = GROUPS.find((g) => g.title === active);

  return (
    <section id="platform" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mesh-soft pointer-events-none absolute inset-0 -z-10" />
      <GradientOrb className="-left-40 top-32" color="#0A84FF" size={480} />

      <div className="container-narrow">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <SectionEyebrow>Inside the platform</SectionEyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 text-balance font-display text-display-lg text-ink-900">
                Seventeen modules,{' '}
                <span className="gradient-text-green">one farming assistant</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-700">
                YieldAI Global is more than a chat box. Behind the free trial is a full platform for
                the farm — from soil and crop choice to pests, prices, profit and the season&rsquo;s record.
                All of it in the farmer&rsquo;s own language.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.25}>
            <a
              href="https://yieldaiglobal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Start free trial
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        {/* Filter row. Plain buttons with aria-pressed rather than a tablist:
            there is one grid being narrowed, not four panels being swapped. */}
        <Reveal delay={0.15} className="mt-12 block">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter modules by category"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-pressed={active === null}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                active === null
                  ? 'border-ink-900 bg-ink-900 text-white'
                  : 'border-ink-900/[0.12] bg-white text-ink-600 hover:border-ink-900/25 hover:text-ink-900'
              }`}
            >
              All 17
            </button>
            {GROUPS.map((g) => {
              const on = active === g.title;
              return (
                <button
                  key={g.title}
                  type="button"
                  onClick={() => setActive(on ? null : g.title)}
                  aria-pressed={on}
                  className="rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300"
                  style={
                    on
                      ? { borderColor: g.accent, background: g.accent, color: '#fff' }
                      : { borderColor: 'rgba(20,23,28,0.12)', background: '#fff', color: '#4A5058' }
                  }
                >
                  {g.title}
                  <span className="ml-2 text-xs opacity-70">{g.items.length}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* One live region line, so a filter change is announced rather than
            silently rearranging the grid under a screen reader. */}
        <p className="sr-only" aria-live="polite">
          {activeGroup
            ? `${shown.length} modules in ${activeGroup.title}. ${activeGroup.body}`
            : `Showing all ${shown.length} modules.`}
        </p>

        {activeGroup ? (
          <p className="mt-5 text-sm text-ink-600">{activeGroup.body}</p>
        ) : null}

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((m) => (
            <div
              key={m.label}
              className="group flex items-center gap-3.5 rounded-2xl border border-ink-900/[0.07] bg-white px-4 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink-900/[0.14] hover:shadow-[0_10px_30px_-18px_rgba(20,23,28,0.35)]"
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300"
                style={{ background: `${m.accent}14`, color: m.accent }}
              >
                <m.icon className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-ink-800">{m.label}</span>
                {active === null ? (
                  <span className="mt-0.5 block text-[11px] text-ink-400">{m.group}</span>
                ) : null}
              </span>
            </div>
          ))}
        </div>

        {/* Facts */}
        <Reveal delay={0.2} className="mt-8 block">
          <div className="card-surface grid grid-cols-2 gap-6 p-7 sm:grid-cols-4 sm:p-8">
            {FACTS.map((f) => (
              <div key={f.label}>
                <div className="font-display text-3xl font-semibold text-ink-900">{f.value}</div>
                <div className="mt-1 text-xs leading-relaxed text-ink-500">{f.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="mt-6 text-sm text-ink-500">
            30-day free trial, then the Pro plan at Rs 149/month in India, $9.99 in the USA or
            C$9.99 in Canada. Market prices come from government sources — mandi
            data in India, USDA in the USA and StatCan in Canada.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
