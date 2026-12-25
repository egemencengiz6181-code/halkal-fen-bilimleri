'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Send, Loader2 } from 'lucide-react';
import { trackLead } from '@/lib/tracking';

interface FormData {
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  grade: string;
  currentSchool: string;
  district: string;
  program: string;
  notes: string;
}

const INITIAL: FormData = {
  studentName: '',
  parentName: '',
  phone: '',
  email: '',
  grade: '',
  currentSchool: '',
  district: '',
  program: '',
  notes: '',
};

const GRADE_OPTIONS = [
  '7. Sınıf',
  '8. Sınıf & LGS',
  '10. Sınıf',
  '11. Sınıf',
  '12. Sınıf & YKS',
  'Mezun & YKS',
];

const PROGRAM_OPTIONS = [
  'Ortaokul Programı',
  'Lise Programı',
  'Destek & Analiz',
  'VIP Programlar',
  'Henüz Karar Vermedim',
];

export default function FormPage() {
  const [formData, setFormData] = useState<FormData>(INITIAL);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (!formData.studentName || !formData.parentName || !formData.phone || !formData.grade || !formData.currentSchool || !formData.district || !formData.program) {
      setError('Lütfen zorunlu alanları doldurun.');
      setLoading(false);
      return;
    }

    // Prepare message
    const message = `
Öğrenci Adı Soyadı: ${formData.studentName}
Veli Adı Soyadı: ${formData.parentName}
Telefon: ${formData.phone}
E-posta: ${formData.email || '-'}
Önümüzdeki Yıl Sınıfı: ${formData.grade}
Mevcut Okulu: ${formData.currentSchool}
İlçe: ${formData.district}
İlgilendiği Program: ${formData.program}
Ek Not: ${formData.notes || '-'}
    `.trim();

    const payload = {
      name: `${formData.studentName} (Veli: ${formData.parentName})`,
      email: formData.email,
      phone: formData.phone,
      type: 'contact',
      consent: true,
      subject: `Reklam Formu - ${formData.grade} - ${formData.program}`,
      message: message,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        await trackLead(formData);
        setSuccess(true);
        setFormData(INITIAL);
      } else {
        setError('Bir hata oluştu. Lütfen tekrar deneyin.');
      }
    } catch (err) {
      setError('Bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen pt-32 pb-24 relative overflow-hidden bg-transparent z-10 flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white dark:bg-[#111118] rounded-3xl p-12 text-center shadow-2xl border border-black/[0.06] dark:border-white/[0.08]"
        >
          <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">Başvurunuz Alındı</h2>
          <p className="text-foreground/60 mb-8">
            En kısa sürede sizinle iletişime geçeceğiz. Teşekkür ederiz!
          </p>
          <button
            onClick={() => setSuccess(false)}
            className="px-8 py-3 bg-[#ec2027] hover:bg-[#c8191f] text-white font-medium rounded-2xl transition-all shadow-[0_0_20px_rgba(236,32,39,0.3)]"
          >
            Yeni Başvuru
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 relative overflow-hidden bg-transparent z-10">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full pointer-events-none -z-10" />

      <div className="max-w-2xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-b from-slate-900 to-slate-900/40 dark:from-white dark:to-white/40 bg-clip-text text-transparent leading-tight">
            Ön Başvuru Formu
          </h1>
          <p className="text-lg text-foreground/60">
            Bilgilerinizi doldurun, sizinle iletişime geçelim.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-8 md:p-10 rounded-[32px] bg-white dark:bg-[#111118] border border-black/[0.06] dark:border-white/[0.08] shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Student Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/60 ml-1">
                Öğrenci Adı Soyadı <span className="text-[#ec2027]">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.studentName}
                onChange={(e) => handleChange('studentName', e.target.value)}
                className="w-full px-6 py-4 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 focus:border-[#ec2027] outline-none transition-colors text-sm"
                placeholder="Öğrenci adı ve soyadı"
              />
            </div>

            {/* Parent Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/60 ml-1">
                Veli Adı Soyadı <span className="text-[#ec2027]">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.parentName}
                onChange={(e) => handleChange('parentName', e.target.value)}
                className="w-full px-6 py-4 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 focus:border-[#ec2027] outline-none transition-colors text-sm"
                placeholder="Veli adı ve soyadı"
              />
            </div>

            {/* Phone and Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/60 ml-1">
                  Telefon Numarası <span className="text-[#ec2027]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 focus:border-[#ec2027] outline-none transition-colors text-sm"
                  placeholder="05XX XXX XX XX"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/60 ml-1">
                  E-posta
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 focus:border-[#ec2027] outline-none transition-colors text-sm"
                  placeholder="ornek@email.com"
                />
              </div>
            </div>

            {/* Grade and Program */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/60 ml-1">
                  Önümüzdeki Yıl Sınıfı <span className="text-[#ec2027]">*</span>
                </label>
                <select
                  required
                  value={formData.grade}
                  onChange={(e) => handleChange('grade', e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 focus:border-[#ec2027] outline-none transition-colors text-sm"
                >
                  <option value="">Seçiniz</option>
                  {GRADE_OPTIONS.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/60 ml-1">
                  İlgilendiğiniz Program <span className="text-[#ec2027]">*</span>
                </label>
                <select
                  required
                  value={formData.program}
                  onChange={(e) => handleChange('program', e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 focus:border-[#ec2027] outline-none transition-colors text-sm"
                >
                  <option value="">Seçiniz</option>
                  {PROGRAM_OPTIONS.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Current School */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/60 ml-1">
                Mevcut Okulu <span className="text-[#ec2027]">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.currentSchool}
                onChange={(e) => handleChange('currentSchool', e.target.value)}
                className="w-full px-6 py-4 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 focus:border-[#ec2027] outline-none transition-colors text-sm"
                placeholder="Okul adı"
              />
            </div>

            {/* District */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/60 ml-1">
                Bulunduğunuz İlçe <span className="text-[#ec2027]">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.district}
                onChange={(e) => handleChange('district', e.target.value)}
                className="w-full px-6 py-4 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 focus:border-[#ec2027] outline-none transition-colors text-sm"
                placeholder="İlçe adı"
              />
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground/60 ml-1">
                Ek Not
              </label>
              <textarea
                rows={4}
                value={formData.notes}
                onChange={(e) => handleChange('notes', e.target.value)}
                className="w-full px-6 py-4 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 focus:border-[#ec2027] outline-none transition-colors text-sm resize-none"
                placeholder="Varsa eklemek istediğiniz notlar..."
              />
            </div>

            {/* Error */}
            {error && (
              <div className="text-sm text-red-500 text-center">{error}</div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-[#ec2027] hover:bg-[#c8191f] disabled:bg-[#ec2027]/50 text-white font-medium rounded-2xl transition-all shadow-[0_0_20px_rgba(236,32,39,0.3)] hover:shadow-[0_0_30px_rgba(236,32,39,0.5)] flex items-center justify-center gap-2 group disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Gönderiliyor...
                </>
              ) : (
                <>
                  Gönder
                  <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
            <p className="text-[11px] leading-relaxed text-center text-slate-500 dark:text-white/40">
              Formu göndererek{' '}
              <a href="/tr/kvkk-aydinlatma-metni" target="_blank" className="underline hover:text-[#ec2027]">KVKK Aydınlatma Metni</a>
              {' '}ve{' '}
              <a href="/tr/gizlilik-politikasi" target="_blank" className="underline hover:text-[#ec2027]">Gizlilik Politikası</a>
              &apos;nı okuduğunuzu kabul etmiş olursunuz.
            </p>
          </form>
        </motion.div>

        {/* Footer info */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-sm text-foreground/40 mt-8"
        >
          Halkalı Fen Bilimleri • 0542 825 08 68
        </motion.p>
      </div>
    </div>
  );
}
