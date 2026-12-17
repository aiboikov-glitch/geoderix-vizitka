import { ArrowRight } from '@phosphor-icons/react';
import { SITE_CONTENT } from '../content/site';

export function Hero() {
  const { hero, cta } = SITE_CONTENT;

  return (
    <section
      id="hero"
      className="flex min-h-[100dvh] items-center pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <p
            data-hero-reveal
            className="mb-5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-secondary)]"
          >
            {hero.eyebrow}
          </p>

          <h1
            data-hero-reveal
            className="max-w-[16ch] text-4xl font-semibold tracking-tight leading-[1.04] text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
          >
            {hero.headline}
          </h1>

          <p
            data-hero-reveal
            className="mt-6 max-w-[46ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {hero.subtext}
          </p>

          <div data-hero-reveal className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-medium text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98] whitespace-nowrap"
            >
              <span>{cta.primaryLabel}</span>
              <ArrowRight size={17} weight="regular" aria-hidden="true" />
            </a>

            <a
              href="#cases"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)] active:scale-[0.98] whitespace-nowrap"
            >
              {cta.secondaryLabel}
            </a>
          </div>
        </div>

        <div data-hero-reveal className="lg:col-span-5">
          <div className="surface-card overflow-hidden rounded-2xl">
            <img
              src={hero.image}
              alt={hero.imageAlt}
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
