import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT ?? 465),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const MAIL_TO = process.env.CONTACT_TO ?? 'nazmiarikanfenbilimlerihalkali@gmail.com';
const MAIL_FROM = process.env.SMTP_USER ?? MAIL_TO;

/** Kullanıcı girdisini e-posta HTML'ine güvenle yerleştirmek için kaçışlar. */
function esc(value: unknown): string {
  if (value === undefined || value === null) return '';
  return String(value)
    .slice(0, 5000)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ success: false, error: 'invalid_body' }, { status: 400 });
    }
    const { type, ...raw } = body as Record<string, unknown>;
    // Tüm metin alanlarını kaçışla; dizi alanlarını (services) ayrıca işle
    const data: Record<string, any> = {};
    for (const [k, v] of Object.entries(raw)) {
      data[k] = Array.isArray(v) ? v.map(esc) : esc(v);
    }
    if (!data.name || (!data.phone && !data.email)) {
      return NextResponse.json({ success: false, error: 'missing_fields' }, { status: 400 });
    }

    let subject = '';
    let html = '';

    if (type === 'analysis') {
      subject = `🔬 Yeni Analiz Talebi — ${data.path === 'existing' ? 'Devam Eden Öğrenci' : 'Yeni Kayıt'}`;
      html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #05010d; color: #f2f2f2; padding: 32px; border-radius: 16px; border: 1px solid #2d1b66;">
          <h1 style="color: #8b5cf6; font-size: 24px; margin-bottom: 24px;">🔬 Yeni Analiz Talebi</h1>
          <p style="color: #a3a3a3; margin-bottom: 24px;"><strong style="color: #f2f2f2;">Yol:</strong> ${data.path === 'existing' ? 'Devam Eden Öğrenci' : 'Yeni Kayıt'}</p>
          
          ${data.path === 'existing' ? `
          <h2 style="color: #8b5cf6; font-size: 16px; margin-top: 24px;">Öğrenci Bilgileri</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #a3a3a3; width: 140px;">Okul / Sınıf</td><td style="padding: 8px 0; color: #f2f2f2;">${data.website || '—'}</td></tr>
            <tr><td style="padding: 8px 0; color: #a3a3a3;">Ad Soyad</td><td style="padding: 8px 0; color: #f2f2f2;">${data.name || '—'}</td></tr>
            <tr><td style="padding: 8px 0; color: #a3a3a3;">E-posta</td><td style="padding: 8px 0; color: #f2f2f2;">${data.email || '—'}</td></tr>
            <tr><td style="padding: 8px 0; color: #a3a3a3;">Telefon</td><td style="padding: 8px 0; color: #f2f2f2;">${data.phone || '—'}</td></tr>
          </table>
          ` : `
          <h2 style="color: #8b5cf6; font-size: 16px; margin-top: 24px;">Yeni Kayıt Bilgileri</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #a3a3a3; width: 140px;">Sınıf / Seviye</td><td style="padding: 8px 0; color: #f2f2f2;">${data.sector || '—'}</td></tr>
            <tr><td style="padding: 8px 0; color: #a3a3a3;">Hedef & Beklenti</td><td style="padding: 8px 0; color: #f2f2f2;">${data.projectDetail || '—'}</td></tr>
            <tr><td style="padding: 8px 0; color: #a3a3a3;">İlgilenilen Program</td><td style="padding: 8px 0; color: #f2f2f2;">${(data.services || []).join(', ') || '—'}</td></tr>
            <tr><td style="padding: 8px 0; color: #a3a3a3;">Ad Soyad</td><td style="padding: 8px 0; color: #f2f2f2;">${data.name || '—'}</td></tr>
            <tr><td style="padding: 8px 0; color: #a3a3a3;">E-posta</td><td style="padding: 8px 0; color: #f2f2f2;">${data.email || '—'}</td></tr>
            <tr><td style="padding: 8px 0; color: #a3a3a3;">Telefon</td><td style="padding: 8px 0; color: #f2f2f2;">${data.phone || '—'}</td></tr>
          </table>
          `}
          
          <h2 style="color: #8b5cf6; font-size: 16px; margin-top: 24px;">Talep / Mesaj</h2>
          <p style="background: #1e1033; padding: 16px; border-radius: 8px; color: #f2f2f2; border-left: 3px solid #8b5cf6;">${data.request || '—'}</p>
          
          <hr style="border: none; border-top: 1px solid #2d1b66; margin: 32px 0;" />
          <p style="color: #4a4a4a; font-size: 12px;">Halkalı Fen Bilimleri — Ön Görüşme Sistemi</p>
        </div>
      `;
    } else {
      // LetsWork / general contact
      subject = `💼 Yeni İletişim Mesajı — ${data.name || 'İsimsiz'}${data.subject ? ` (${data.subject})` : ''}`;
      html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #05010d; color: #f2f2f2; padding: 32px; border-radius: 16px; border: 1px solid #2d1b66;">
          <h1 style="color: #8b5cf6; font-size: 24px; margin-bottom: 24px;">💼 Yeni İletişim Mesajı</h1>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #a3a3a3; width: 120px;">Ad Soyad</td><td style="padding: 8px 0; color: #f2f2f2;">${data.name || '—'}</td></tr>
            <tr><td style="padding: 8px 0; color: #a3a3a3;">E-posta</td><td style="padding: 8px 0; color: #f2f2f2;">${data.email || '—'}</td></tr>
            <tr><td style="padding: 8px 0; color: #a3a3a3;">Telefon</td><td style="padding: 8px 0; color: #f2f2f2;">${data.phone || '—'}</td></tr>
            <tr><td style="padding: 8px 0; color: #a3a3a3;">Konu</td><td style="padding: 8px 0; color: #f2f2f2;">${data.subject || '—'}</td></tr>
            <tr><td style="padding: 8px 0; color: #a3a3a3;">KVKK Onayı</td><td style="padding: 8px 0; color: #f2f2f2;">${data.consent === 'true' ? 'Evet' : '—'}</td></tr>
          </table>
          <h2 style="color: #8b5cf6; font-size: 16px; margin-top: 24px;">Mesaj</h2>
          <p style="white-space: pre-line; background: #1e1033; padding: 16px; border-radius: 8px; color: #f2f2f2; border-left: 3px solid #8b5cf6;">${data.message || '—'}</p>
          <hr style="border: none; border-top: 1px solid #2d1b66; margin: 32px 0;" />
          <p style="color: #4a4a4a; font-size: 12px;">Halkalı Fen Bilimleri — İletişim Sistemi</p>
        </div>
      `;
    }

    await transporter.sendMail({
      from: `"Halkalı Fen Bilimleri Web" <${MAIL_FROM}>`,
      to: MAIL_TO,
      ...(raw.email && typeof raw.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.email)
        ? { replyTo: raw.email }
        : {}),
      subject: subject.replace(/[\r\n]+/g, ' '),
      html,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[Contact API] Error:', err);
    return NextResponse.json({ success: false, error: 'send_failed' }, { status: 500 });
  }
}
