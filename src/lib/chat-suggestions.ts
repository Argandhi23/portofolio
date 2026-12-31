import type { Locale } from '@/lib/i18n/localized';

/** Default quick prompts. Kept apart from the chat engine so browsers never load the engine. */
export function getDefaultSuggestions(locale: Locale): string[] {
  if (locale === 'id') {
    return [
      'Pernah bikin project apa aja?',
      'Layanan apa aja yang tersedia?',
      'Tech stack yang dipakai apa?',
      'Minta kontak WhatsApp Faqih dong',
    ];
  }

  return [
    'What projects have you built?',
    'What services do you offer?',
    'What tech stack do you use?',
    'How can I reach Faqih on WhatsApp?',
  ];
}
