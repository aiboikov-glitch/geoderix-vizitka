import { useState } from 'react';
import { Check, Copy, Globe, PaperPlaneTilt } from '@phosphor-icons/react';
import { SITE_CONTENT } from '../content/site';

interface FormErrors {
  name?: string;
  contact?: string;
  details?: string;
}

interface SubmittedData {
  name: string;
  contact: string;
  details: string;
}

export function ContactSection() {
  const { brand, contact, cta } = SITE_CONTENT;
  const [name, setName] = useState('');
  const [contactValue, setContactValue] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedData | null>(null);
  const [summaryCopied, setSummaryCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Укажите имя (минимум 2 символа).';
    }
    const cleanContact = contactValue.trim();
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    const looksLikeTelegram = /^@[a-zA-Z0-9_]{4,}$/.test(cleanContact);
    const looksLikePhone = /^\+?[0-9\s()-]{10,}$/.test(cleanContact);
    if (!looksLikeEmail && !looksLikeTelegram && !looksLikePhone) {
      next.contact = 'Введите Telegram (@username), телефон или email.';
    }
    if (details.trim().length < 10) {
      next.details = 'Коротко опишите объект или вопрос (минимум 10 символов).';
    }
    return next;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitted({
        name: name.trim(),
        contact: contactValue.trim(),
        details: details.trim(),
      });
      setSubmitting(false);
    }, 180);
  };

  const handleCopySummary = async () => {
    if (!submitted) return;
    const text = `Приглашение на встречу (Геодерикс)\nИмя: ${submitted.name}\nКонтакт: ${submitted.contact}\nЗадача: ${submitted.details}`;
    try {
      await navigator.clipboard.writeText(text);
      setSummaryCopied(true);
      window.setTimeout(() => setSummaryCopied(false), 2000);
    } catch {
      setSummaryCopied(false);
    }
  };

  const telegramShareHref = submitted
    ? `${brand.telegramUrl}?text=${encodeURIComponent(
        `Здравствуйте, Артем Игоревич! ${submitted.name} (${submitted.contact}). Задача: ${submitted.details}`,
      )}`
    : brand.telegramUrl;

  return (
    <section
      id="contact"
      data-section-reveal
      className="border-t border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              {contact.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight leading-tight text-[var(--text-primary)] sm:text-4xl">
              {contact.heading}
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[var(--text-secondary)]">
              {contact.lead}
            </p>
          </div>

          <div className="mt-10 space-y-4 border-t border-[var(--border-subtle)] pt-6">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {contact.directLabel}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={brand.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)] whitespace-nowrap"
              >
                <PaperPlaneTilt size={16} weight="regular" aria-hidden="true" />
                <span>Telegram {brand.telegramHandle}</span>
              </a>

              <a
                href={brand.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] whitespace-nowrap"
              >
                <Globe size={16} weight="regular" aria-hidden="true" />
                <span>{brand.websiteLabel}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="surface-card rounded-2xl p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-5" role="status" aria-live="polite">
                <div className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-accent-soft)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent)]">
                  <Check size={15} weight="regular" aria-hidden="true" />
                  <span>Черновик приглашения сформирован</span>
                </div>

                <h3 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                  Спасибо, {submitted.name}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  Отправьте готовый текст напрямую в Telegram или скопируйте черновик, чтобы согласовать время встречи.
                </p>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 text-sm text-[var(--text-primary)]">
                  <p>
                    <span className="font-medium">Контакт:</span> {submitted.contact}
                  </p>
                  <p className="mt-2">
                    <span className="font-medium">Задача:</span> {submitted.details}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={telegramShareHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)] whitespace-nowrap"
                  >
                    <PaperPlaneTilt size={16} weight="regular" aria-hidden="true" />
                    <span>Написать в Telegram</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)] whitespace-nowrap"
                  >
                    <Copy size={16} weight="regular" aria-hidden="true" />
                    <span>{summaryCopied ? 'Текст скопирован' : 'Скопировать текст'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setName('');
                      setContactValue('');
                      setDetails('');
                      setErrors({});
                    }}
                    className="inline-flex min-h-[44px] items-center px-3 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] whitespace-nowrap"
                  >
                    Заполнить заново
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-name" className="text-sm font-medium text-[var(--text-primary)]">
                    Ваше имя
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Например, Дмитрий Соколов"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="text-xs font-medium text-[var(--danger)]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-channel" className="text-sm font-medium text-[var(--text-primary)]">
                    Telegram, телефон или email
                  </label>
                  <input
                    id="contact-channel"
                    name="contact"
                    type="text"
                    value={contactValue}
                    onChange={(event) => {
                      setContactValue(event.target.value);
                      if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                    }}
                    placeholder="@username, +7 999 000 00 00 или name@company.ru"
                    aria-invalid={Boolean(errors.contact)}
                    aria-describedby={errors.contact ? 'contact-channel-error' : undefined}
                    className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                  {errors.contact && (
                    <p id="contact-channel-error" role="alert" className="text-xs font-medium text-[var(--danger)]">
                      {errors.contact}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-details" className="text-sm font-medium text-[var(--text-primary)]">
                    Объект, задача или вопрос
                  </label>
                  <textarea
                    id="contact-details"
                    name="details"
                    rows={4}
                    value={details}
                    onChange={(event) => {
                      setDetails(event.target.value);
                      if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
                    }}
                    placeholder="Район в МО, тип работ (топосъёмка, сканирование, вынос границ) и удобное время встречи"
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={errors.details ? 'contact-details-error' : undefined}
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                  {errors.details && (
                    <p id="contact-details-error" role="alert" className="text-xs font-medium text-[var(--danger)]">
                      {errors.details}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-[var(--text-muted)]">
                    Форма готовит локальный черновик для отправки в Telegram без передачи данных третьим лицам.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[var(--accent)] px-6 text-sm font-medium text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60 active:scale-[0.98] whitespace-nowrap"
                  >
                    {submitting ? 'Готовлю приглашение...' : cta.primaryLabel}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
