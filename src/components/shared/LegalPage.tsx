import { Link } from '@/navigation';
import { site } from '@/config/site';
import { breadcrumbJsonLd, jsonLd } from '@/lib/seo';
import type { LegalDoc } from '@/content/legal';
import { legalDocs } from '@/content/legal';

export default function LegalPage({ doc, locale }: { doc: LegalDoc; locale: string }) {
  return (
    <div className="min-h-screen pt-32 md:pt-40 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(breadcrumbJsonLd(locale, [{ name: doc.title, path: `/${doc.slug}` }])),
        }}
      />
      <article className="max-w-3xl mx-auto px-6">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-white/40 mb-6">
          <Link href="/" className="hover:text-[#ec2027]">Ana Sayfa</Link>
          <span className="mx-2">/</span>
          <span>{doc.title}</span>
        </nav>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
          {doc.title}
        </h1>
        <p className="text-sm text-slate-500 dark:text-white/40 mb-10">
          {site.legalName} · Son güncelleme: {site.legalUpdated}
        </p>

        <div className="space-y-5 text-[15px] leading-7 text-slate-700 dark:text-white/70">
          {doc.blocks.map((b, i) => {
            if (b.type === 'h2')
              return (
                <h2 key={i} className="pt-4 text-xl font-bold text-slate-900 dark:text-white">
                  {b.text}
                </h2>
              );
            if (b.type === 'ul')
              return (
                <ul key={i} className="list-disc pl-5 space-y-2 marker:text-[#ec2027]">
                  {b.items.map((it, j) => (
                    <li key={j}>{it}</li>
                  ))}
                </ul>
              );
            return <p key={i}>{b.text}</p>;
          })}
        </div>

        <div className="mt-14 pt-8 border-t border-black/10 dark:border-white/10 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          {legalDocs
            .filter((d) => d.slug !== doc.slug)
            .map((d) => (
              <Link key={d.slug} href={`/${d.slug}`} className="text-[#ec2027] hover:underline">
                {d.title}
              </Link>
            ))}
          <Link href="/contact" className="text-[#ec2027] hover:underline">İletişim</Link>
        </div>
      </article>
    </div>
  );
}
