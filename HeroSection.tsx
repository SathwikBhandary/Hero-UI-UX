'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Compass,
  MapPin,
  MoveRight,
  Play,
  Sparkles,
} from 'lucide-react';

import {
  ctaLinks,
  headlineVariants,
  heroBadge,
  proofStats,
  showcaseCards,
  trustPoints,
} from './HeroSectionData';
import styles from './HeroSection.module.css';

type HeroSectionProps = {
  autoRotate?: boolean;
};

function cx(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(' ');
}

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(media.matches);

    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  return prefersReducedMotion;
}

export default function HeroSection({
  autoRotate = false,
}: HeroSectionProps) {
  const [activeCard, setActiveCard] = useState(0);
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || headlineVariants.length <= 1) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setHeadlineIndex((current: number) => (current + 1) % headlineVariants.length);
    }, 4200);

    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!autoRotate || prefersReducedMotion || isPaused || showcaseCards.length <= 1) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveCard((current: number) => (current + 1) % showcaseCards.length);
    }, 6500);

    return () => window.clearInterval(intervalId);
  }, [autoRotate, isPaused, prefersReducedMotion]);

  const activeHeadline = headlineVariants[headlineIndex];
  const activeCardData = showcaseCards[activeCard];
  const BadgeIcon = heroBadge.icon;

  const currentAccentClasses = useMemo(() => {
    switch (activeCardData.accent) {
      case 'emerald':
        return {
          score: 'bg-emerald-800/75 text-emerald-50',
          accentText: 'text-emerald-200',
          accentBorder: 'border-emerald-200/25',
        };
      case 'maroon':
        return {
          score: 'bg-rose-900/70 text-rose-50',
          accentText: 'text-rose-200',
          accentBorder: 'border-rose-200/20',
        };
      case 'saffron':
      default:
        return {
          score: 'bg-orange-600/80 text-orange-50',
          accentText: 'text-orange-100',
          accentBorder: 'border-orange-200/25',
        };
    }
  }, [activeCardData.accent]);

  return (
    <section
      className={cx(
        styles.desiHeroShell,
        styles.desiSectionCut,
        'relative min-h-screen w-full px-0 pb-20 pt-24 sm:pt-28'
      )}
    >
      <div className={cx(styles.mandalaRing, '-left-28 top-10 h-80 w-80 opacity-60')} />
      <div className={cx(styles.mandalaRing, '-left-14 top-24 h-52 w-52 opacity-30')} />
      <div className={cx(styles.mandalaRing, 'right-[-5rem] top-20 h-72 w-72 opacity-40')} />

      <svg
        className="pointer-events-none absolute right-[-120px] top-[-80px] h-[420px] w-[420px] opacity-25"
        viewBox="0 0 320 320"
        aria-hidden="true"
      >
        <circle cx="160" cy="160" r="112" fill="none" stroke="rgba(183,138,63,0.22)" />
        <circle cx="160" cy="160" r="86" fill="none" stroke="rgba(183,138,63,0.18)" />
        <circle cx="160" cy="160" r="56" fill="none" stroke="rgba(217,114,46,0.22)" />
        {Array.from({ length: 18 }).map((_, index) => (
          <line
            key={index}
            x1="160"
            y1="26"
            x2="160"
            y2="294"
            stroke="rgba(183,138,63,0.12)"
            transform={`rotate(${index * 20} 160 160)`}
          />
        ))}
      </svg>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center xl:px-12">
        <div className="max-w-2xl">
          <div className={styles.heritageBadge}>
            <span className={styles.heritageBadgeIcon}>
              <BadgeIcon className="h-4 w-4" />
            </span>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-xs font-black uppercase tracking-[0.24em] text-stone-800">
                {heroBadge.label}
              </span>
              <span className="hidden text-[0.65rem] font-bold uppercase tracking-[0.22em] text-stone-500 sm:inline">
                Crafted with provenance
              </span>
            </div>
          </div>

          <p className={cx(styles.heritageKicker, 'mt-10 text-xs font-bold')}>
            Traceable Indian craft, reintroduced with dignity
          </p>

          <h1
            className={cx(
              styles.heritageHeadline,
              'mt-5 text-5xl font-black leading-[0.96] tracking-[-0.04em] text-stone-900 sm:text-6xl lg:text-[4.65rem]'
            )}
          >
            Own the stories,
            <br />
            not just the object.
            <br />
            <span className="mt-4 inline-flex flex-wrap items-center gap-4 text-[0.92em]">
              <span className="text-stone-900">Discover the soul of</span>
              <span key={activeHeadline.text} className={cx(styles.heritageHighlight, 'transition-opacity duration-500')}>
                {activeHeadline.text}
              </span>
            </span>
          </h1>

          <div
            className={cx(
              styles.heritageAccentPill,
              'mt-8 inline-flex min-h-16 min-w-[17rem] items-center gap-3 pr-5'
            )}
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-stone-900 text-amber-50 shadow-lg shadow-amber-900/10">
              <Sparkles className="h-5 w-5" />
            </span>
            <div className="overflow-hidden">
              <p className="text-[0.68rem] font-black uppercase tracking-[0.22em] text-stone-500">
                {activeHeadline.lang}
              </p>
              <p className="max-w-[20rem] text-sm font-semibold leading-snug text-stone-700">
                {activeHeadline.sublabel}
              </p>
            </div>
          </div>

          <p className="mt-8 max-w-xl text-lg leading-8 text-stone-600">
            Bharat Hero brings museum-grade storytelling to living craft. Follow each piece
            from artisan cluster to doorstep with verified origin records, lineage notes, and
            transparent cultural sourcing.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            {ctaLinks.map((link) => {
              const Icon = link.icon ?? MoveRight;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={cx(
                    styles.premiumButton,
                    link.variant === 'primary'
                      ? styles.premiumButtonPrimary
                      : styles.premiumButtonSecondary
                  )}
                >
                  <span>{link.label}</span>
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>

          <div className={cx(styles.provenanceStrip, 'mt-8')}>
            {trustPoints.map((point) => {
              const Icon = point.icon;
              return (
                <div key={point.label} className={styles.provenanceChip}>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold">{point.label}</span>
                </div>
              );
            })}
          </div>

          <div className={cx(styles.proofGrid, 'mt-10 max-w-2xl')}>
            {proofStats.map((stat) => (
              <div key={stat.label} className={styles.proofCard}>
                <p className="text-2xl font-black tracking-[-0.04em] text-stone-900">{stat.value}</p>
                <p className="mt-2 text-sm font-medium text-stone-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div
          className={cx(styles.showcaseOrbit, 'relative')}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className={cx(styles.framedMediaPanel, 'relative min-h-[560px] p-3 sm:min-h-[620px]')}>
            <div className="absolute left-7 top-7 z-20">
              <div className={cx(styles.panelFloatCard, 'flex items-center gap-3 px-4 py-3')}>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white">
                  <Compass className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.68rem] font-black uppercase tracking-[0.24em] text-white/70">
                    Provenance Mode
                  </p>
                  <p className="text-sm font-semibold text-white">Cluster to collector visibility</p>
                </div>
              </div>
            </div>

            <div className="absolute inset-3 overflow-hidden rounded-[1.45rem]">
              {showcaseCards.map((card, index) => (
                <img
                  key={card.title}
                  src={card.image}
                  alt={`${card.title} from ${card.origin}`}
                  data-active={index === activeCard}
                  className={cx(styles.showcaseImage, 'absolute inset-0 h-full w-full object-cover')}
                />
              ))}
            </div>

            <div className="relative z-10 flex min-h-[560px] flex-col justify-between p-6 sm:min-h-[620px] sm:p-8">
              <div className="ml-auto">
                <div
                  className={cx(
                    styles.panelFloatCard,
                    'rounded-[1.4rem] border px-4 py-4',
                    currentAccentClasses.accentBorder
                  )}
                >
                  <p className="text-[0.68rem] font-black uppercase tracking-[0.24em] text-white/60">
                    Verified origin
                  </p>
                  <p className="mt-2 text-2xl font-black tracking-[-0.04em] text-white">
                    100% traceable
                  </p>
                  <p className="mt-1 text-sm text-white/75">Every collectible carries a lineage record.</p>
                </div>
              </div>

              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div
                    className={cx(
                      styles.craftChip,
                      currentAccentClasses.score
                    )}
                    data-accent={activeCardData.accent}
                  >
                    <Play className="h-3.5 w-3.5" />
                    {activeCardData.provenanceLabel}
                  </div>

                  <div className={styles.heroDotNav} aria-label="Showcase cards">
                    {showcaseCards.map((card, index) => (
                      <button
                        key={card.title}
                        type="button"
                        className={styles.heroDotButton}
                        data-active={index === activeCard}
                        onClick={() => setActiveCard(index)}
                        aria-label={`Show ${card.title}`}
                        aria-pressed={index === activeCard}
                      />
                    ))}
                  </div>
                </div>

                <div className="max-w-xl">
                  <p className="text-[0.7rem] font-black uppercase tracking-[0.28em] text-white/60">
                    {activeCardData.craft}
                  </p>
                  <h2 className="mt-3 text-4xl font-black leading-none tracking-[-0.05em] text-white sm:text-5xl">
                    {activeCardData.title}
                  </h2>
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-white/80 sm:text-base">
                    <MapPin className="h-4 w-4 text-amber-200" />
                    <span className="font-semibold text-white">{activeCardData.origin}</span>
                    <span className="text-white/35">•</span>
                    <span className={currentAccentClasses.accentText}>{activeCardData.craft}</span>
                  </div>
                  <p className="mt-5 max-w-lg text-base leading-7 text-white/82 sm:text-lg">
                    {activeCardData.descriptor}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
                  <div className={cx(styles.panelFloatCard, 'rounded-[1.5rem] p-5')}>
                    <p className="text-[0.68rem] font-black uppercase tracking-[0.24em] text-white/60">
                      Provenance ledger
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-2xl font-black text-white">03</p>
                        <p className="text-xs uppercase tracking-[0.18em] text-white/60">
                          Maker checks
                        </p>
                      </div>
                      <div>
                        <p className="text-2xl font-black text-white">01</p>
                        <p className="text-xs uppercase tracking-[0.18em] text-white/60">
                          Region trail
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className={cx(styles.panelFloatCard, 'rounded-[1.5rem] p-5')}>
                    <p className="text-[0.68rem] font-black uppercase tracking-[0.24em] text-white/60">
                      Curator note
                    </p>
                    <p className="mt-3 text-sm leading-6 text-white/80">
                      Collected with dignity-first pricing, maker attribution, and living-craft context.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.paisleyBorder} />
    </section>
  );
}
