'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, Loader2, CheckCircle2, Instagram, Building2 } from 'lucide-react';
import { Link } from '@/navigation';
import LocationMap from '@/components/shared/LocationMap';
import LetsWorkSection from '@/components/ui/lets-work-section';
import { site } from '@/config/site';
import { trackLead } from '@/lib/tracking';

type Status = 'idle' | 'loading' | 'sent' | 'error';

export default function ContactPage() {
  const t = useTranslations('Contact');
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>('idle');

  const set = (k: keyof typeof form, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'contact', ...form, consent }),
      });
      if (res.ok) await trackLead(form);
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  const inputCls =
    'w-full px-5 py-3.5 rounded-2xl bg-background/60 border border-black/10 dark:border-white/10 focus:border-[#ec2027] outline-none transition-colors text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/25';
  const labelCls = 'text-sm font-medium text-slate-600 dark:text-white/50 ml-1';

  const infoItems = [
    {
      icon: MapPin,
      title: t('info.address'),
      content: site.address.full,
      href: site.mapsUrl,
      external: true,
    },
    { icon: Phone, title: t('info.phone'), content: site.phoneDisplay, href: site.phoneHref },
    { icon: Mail, title: t('info.email'), content: site.email, href: `mailto:${site.email}` },
    { icon: Instagram, title: 'Instagram', content: '@nazmi.arikanhalkali', href: site.instagram, external: true },
  ];

  return (
    <div className="min-h-screen pt-32 md:pt-40 pb-24 relative overflow-hidden bg-transparent z-10">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-b from-slate-900 to-slate-900/40 dark:from-white dark:to-white/40 bg-clip-text text-transparent leading-tight"
          >
            {t('title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-foreground/50 max-w-2xl mx-auto font-light"
          >
            {t('subtitle')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start mb-24 md:mb-32">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <div className="space-y-8 md:space-y-10">
              {infoItems.map(({ icon: Icon, title, content, href, external }) => (
                <div key={title} className="flex gap-5 items-start group">
                  <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-2xl bg-slate-100 dark:bg-accent-muted flex items-center justify-center border border-black/5 dark:border-white/5 transition-colors group-hover:bg-primary/20">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-primary-light" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-base md:text-lg font-semibold mb-1.5">{title}</h2>
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-foreground/60 font-light leading-relaxed hover:text-[#ec2027] transition-colors break-words"
                    >
                      {content}
                    </a>
                  </div>
                </div>
              ))}

              <div className="flex gap-5 items-start group">
                <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-2xl bg-slate-100 dark:bg-accent-muted flex items-center justify-center border border-black/5 dark:border-white/5">
                  <Building2 className="w-5 h-5 md:w-6 md:h-6 text-primary-light" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base md:text-lg font-semibold mb-1.5">Yasal Unvan</h2>
                  <p className="text-foreground/60 font-light leading-relaxed">{site.legalName}</p>
                  <a
                    href={site.abdPageUrl}
                    target="_blank"
                    rel="noopener"
                    className="text-sm text-[#ec2027] hover:underline"
                  >
                    {site.parentOrganization.name} kurumudur ↗
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 sm:p-10 rounded-[32px] sm:rounded-[40px] bg-slate-100 dark:bg-accent-muted border border-black/10 dark:border-white/10 relative"
          >
            {status === 'sent' ? (
              <div className="flex flex-col items-center py-12 gap-4 text-center" role="status">
                <div className="w-16 h-16 rounded-full bg-[#ec2027]/20 border border-[#ec2027]/30 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-[#ec2027]" />
                </div>
                <h2 className="text-xl font-bold">{t('form.success_title')}</h2>
                <p className="text-sm text-foreground/50">{t('form.success_text')}</p>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="c-name" className={labelCls}>{t('form.name')}</label>
                    <input id="c-name" required autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder={t('form.name_placeholder')} className={inputCls} />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="c-phone" className={labelCls}>{t('form.phone')}</label>
                    <input id="c-phone" required type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder={t('form.phone_placeholder')} className={inputCls} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="c-email" className={labelCls}>{t('form.email')}</label>
                  <input id="c-email" type="email" autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder={t('form.email_placeholder')} className={inputCls} />
                </div>
                <div className="space-y-2">
                  <label htmlFor="c-subject" className={labelCls}>{t('form.subject')}</label>
                  <input id="c-subject" value={form.subject} onChange={(e) => set('subject', e.target.value)} placeholder={t('form.subject_placeholder')} className={inputCls} />
                </div>
                <div className="space-y-2">
                  <label htmlFor="c-message" className={labelCls}>{t('form.message')}</label>
                  <textarea id="c-message" rows={4} value={form.message} onChange={(e) => set('message', e.target.value)} placeholder={t('form.message_placeholder')} className={`${inputCls} resize-none`} />
                </div>

                <label className="flex items-start gap-3 text-xs leading-relaxed text-slate-600 dark:text-white/50 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#ec2027]"
                  />
                  <span>
                    <Link href="/kvkk-aydinlatma-metni" className="underline hover:text-[#ec2027]" target="_blank">
                      {t('form.consent_link')}
                    </Link>
                    {t('form.consent').replace(t('form.consent_link'), '')}
                  </span>
                </label>

                {status === 'error' && (
                  <p className="text-sm text-[#ec2027]" role="alert">{t('form.error')}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading' || !consent}
                  className="w-full py-4 bg-[#ec2027] hover:bg-[#c8191f] disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-2xl transition-all shadow-[0_0_20px_rgba(236,32,39,0.3)] flex items-center justify-center gap-2 group"
                >
                  {status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  {status === 'loading' ? t('form.sending') : t('form.send')}
                  {status !== 'loading' && <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <LocationMap />
      <LetsWorkSection />
    </div>
  );
}
