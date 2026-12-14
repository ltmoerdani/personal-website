/** Contact channels, in one place so the home page and the consulting page agree. */

export const EMAIL = 'hello@ltmoerdani.com';

/** Owner-confirmed WhatsApp, Dec 2026. Digits only, as wa.me expects. */
export const WHATSAPP = '62816108641';
export const WHATSAPP_DISPLAY = '+62 816 108 641';

/** wa.me link with an opening line already typed, so the first message is easy. */
export function waLink(text?: string) {
  return text ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}` : `https://wa.me/${WHATSAPP}`;
}
