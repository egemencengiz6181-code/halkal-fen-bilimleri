import { site } from '@/config/site';

export const GTM_ID = 'GTM-KSCWDFL3';

type LeadUserData = {
  phone_sha256_e164?: string;
  phone_sha256_digits?: string;
  email_sha256?: string;
  email_sha256_google?: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/** Telefonu ülke kodlu, yalnızca rakam biçimine çevirir: 0532 123 45 67 → 905321234567 */
export function normalizePhone(raw: string): string | null {
  const trimmed = raw.trim();
  let digits = trimmed.replace(/\D/g, '');
  const international = trimmed.startsWith('+') || digits.startsWith('00');
  if (digits.startsWith('00')) digits = digits.slice(2);

  // +90 (0) 532 ... yazımındaki fazladan sıfır
  if (digits.length === 13 && digits.startsWith('900')) digits = `90${digits.slice(3)}`;
  if (digits.length === 12 && digits.startsWith('90')) return digits;
  if (international) return /^[1-9]\d{7,14}$/.test(digits) && !digits.startsWith('90') ? digits : null;
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return /^[1-9]\d{9}$/.test(digits) ? `90${digits}` : null;
}

export function normalizeEmail(raw: string): string | null {
  const email = raw.replace(/\s/g, '').toLowerCase();
  return /^[^@]+@[^@]+\.[^@]+$/.test(email) ? email : null;
}

/** Google, gmail.com ve googlemail.com adreslerinde @ öncesi noktaları yok sayar. */
export function normalizeEmailForGoogle(email: string): string {
  const [local, domain] = email.split('@');
  return domain === 'gmail.com' || domain === 'googlemail.com'
    ? `${local.replace(/\./g, '')}@${domain}`
    : email;
}

async function sha256(value: string): Promise<string> {
  const buffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, '0')).join('');
}

async function buildUserData(phone?: string, email?: string): Promise<LeadUserData> {
  const data: LeadUserData = {};
  const digits = phone ? normalizePhone(phone) : null;
  const mail = email ? normalizeEmail(email) : null;
  if (digits) {
    data.phone_sha256_e164 = await sha256(`+${digits}`);
    data.phone_sha256_digits = await sha256(digits);
  }
  if (mail) {
    data.email_sha256 = await sha256(mail);
    data.email_sha256_google = await sha256(normalizeEmailForGoogle(mail));
  }
  return data;
}

/**
 * Yalnızca form BAŞARIYLA gönderildikten sonra (varsa yönlendirmeden önce) çağrılır.
 * Ham kişisel veri dataLayer'a yazılmaz. Ölçüm hatası form akışını asla bozmaz.
 */
export async function trackLead({ phone, email }: { phone?: string; email?: string }): Promise<void> {
  try {
    const lead_user_data = await buildUserData(phone, email).catch((): LeadUserData => ({}));
    const dataLayer = (window.dataLayer = window.dataLayer || []);
    dataLayer.push({ lead_user_data: null });
    dataLayer.push({ event: 'generate_lead', kurum: site.name, lead_user_data });
  } catch (err) {
    console.error('[trackLead]', err);
  }
}
