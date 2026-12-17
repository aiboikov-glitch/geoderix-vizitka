import '@hyperframes/player';
import { useEffect, useState } from 'react';
import { PlayCircle } from '@phosphor-icons/react';
import { SITE_CONTENT } from '../content/site';

export function MotionShowcaseSection() {
  const { motion } = SITE_CONTENT;
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return (
    <section
      id="motion"
      data-section-reveal
      className="border-t border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight leading-tight text-[var(--text-primary)] sm:text-4xl">
            {motion.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            {motion.lead}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="surface-card overflow-hidden rounded-2xl lg:col-span-8">
            <hyperframes-player
              src={motion.compositionSrc}
              width={1280}
              height={720}
              autoplay={!reducedMotion ? true : undefined}
              loop
              muted
              controls
              assets-loading-ui="none"
              className="block aspect-video w-full bg-[#111110]"
            />
          </div>

          <div className="space-y-5 lg:col-span-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-xs text-[var(--accent)]">
              <PlayCircle size={16} weight="regular" aria-hidden="true" />
              <span>{motion.badge}</span>
            </div>

            <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
              {motion.cardTitle}
            </h3>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {motion.cardDescription}
            </p>

            <ul className="space-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-primary)]">
              {motion.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
