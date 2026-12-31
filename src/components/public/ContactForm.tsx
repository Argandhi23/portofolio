'use client';

import { useState, useTransition } from 'react';
import { submitInquiry } from '@/actions/inquiry.actions';
import { useLanguage } from '@/components/public/LanguageProvider';
import { buttonTone } from '@/components/public/PillButton';
import { PUBLIC_COPY, tPick } from '@/lib/i18n/dictionary';
import { cn } from '@/lib/utils';

const submitTone = buttonTone('ink');

interface ContactFormProps {
  recipientEmail: string;
  whatsappNumber?: string;
}

export function ContactForm({
  recipientEmail,
  whatsappNumber = '6285806912873',
}: ContactFormProps) {
  const { lang } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website_honeypot: '',
  });
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
    lastSubmittedBrief?: string;
  } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    setFieldErrors({});

    startTransition(async () => {
      const result = await submitInquiry(formData);

      if (!result.success) {
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setStatusMessage({
          type: 'error',
          text: result.message,
        });
        return;
      }

      if (result.data?.fallbackMailto) {
        const emailSubject = encodeURIComponent(
          formData.subject.trim()
            ? `[Portfolio Inquiry] ${formData.subject.trim()}`
            : `[Portfolio Inquiry] Message from ${formData.name.trim()}`
        );
        const emailBody = encodeURIComponent(
          `Halo Faqih,\n\nNama: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nPesan:\n${formData.message.trim()}`
        );
        window.location.href = `mailto:${recipientEmail}?subject=${emailSubject}&body=${emailBody}`;
      }

      const preparedWaText = encodeURIComponent(
        `Halo Faqih, saya ${formData.name.trim()} (${formData.email.trim()}). Saya baru saja mengirim pesan di portofolio Anda${
          formData.subject.trim() ? ` terkait "${formData.subject.trim()}"` : ''
        }.`
      );

      setStatusMessage({
        type: 'success',
        text: result.message,
        lastSubmittedBrief: `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${preparedWaText}`,
      });

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        website_honeypot: '',
      });
    });
  };

  return (
    <div>
        <h3 className="title mb-8 text-[26px] md:text-[32px]">
          {tPick(PUBLIC_COPY.contactForm.title, lang)}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-8" noValidate>
          {/* Hidden Anti-Bot Honeypot Field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website-hp">Website</label>
            <input
              id="contact-website-hp"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website_honeypot}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  website_honeypot: e.target.value,
                }))
              }
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-[15px] font-medium"
              >
                {tPick(PUBLIC_COPY.contactForm.nameLabel, lang)}
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder={tPick(PUBLIC_COPY.contactForm.namePlaceholder, lang)}
                required
                disabled={isPending}
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                className="field"
              />
              {fieldErrors.name?.[0] && (
                <p className="mt-2 text-[14px] font-medium text-[#8f1022]">{fieldErrors.name[0]}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-[15px] font-medium"
              >
                {tPick(PUBLIC_COPY.contactForm.emailLabel, lang)}
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder={tPick(PUBLIC_COPY.contactForm.emailPlaceholder, lang)}
                required
                disabled={isPending}
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                className="field"
              />
              {fieldErrors.email?.[0] && (
                <p className="mt-2 text-[14px] font-medium text-[#8f1022]">{fieldErrors.email[0]}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-[15px] font-medium"
            >
              {tPick(PUBLIC_COPY.contactForm.subjectLabel, lang)}
            </label>
            <input
              id="contact-subject"
              type="text"
              placeholder={tPick(PUBLIC_COPY.contactForm.subjectPlaceholder, lang)}
              disabled={isPending}
              value={formData.subject}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, subject: e.target.value }))
              }
              className="field"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-[15px] font-medium"
            >
              {tPick(PUBLIC_COPY.contactForm.messageLabel, lang)}
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              disabled={isPending}
              placeholder={tPick(PUBLIC_COPY.contactForm.messagePlaceholder, lang)}
              value={formData.message}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, message: e.target.value }))
              }
              className="field resize-none"
            />
            {fieldErrors.message?.[0] && (
              <p className="mt-2 text-[14px] font-medium text-[#8f1022]">{fieldErrors.message[0]}</p>
            )}
          </div>

          {statusMessage && (
            <div
              role="status"
              className={cn(
                'rounded-xl p-4 text-[16px] leading-[1.5]',
                statusMessage.type === 'success'
                  ? 'bg-ink text-white'
                  : 'bg-white text-[#8f1022]'
              )}
            >
              <p>{statusMessage.text}</p>
              {statusMessage.lastSubmittedBrief && (
                <a
                  href={statusMessage.lastSubmittedBrief}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link mt-2 inline-block font-semibold"
                >
                  {tPick(PUBLIC_COPY.contactForm.pingWa, lang)}
                </a>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            style={submitTone.style}
            className={cn('btn w-full sm:w-auto', submitTone.className)}
          >
            {tPick(
              isPending
                ? PUBLIC_COPY.contactForm.sending
                : PUBLIC_COPY.contactForm.submit,
              lang
            )}
          </button>
        </form>
    </div>
  );
}
