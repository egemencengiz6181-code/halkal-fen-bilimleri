import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Link } from '@/navigation';
import { ArrowLeft, ArrowRight, Clock, Phone } from 'lucide-react';
import { blogPosts, getPost } from '@/content/blog';
import { SITE_URL, site } from '@/config/site';
import { pageMetadata, breadcrumbJsonLd, jsonLd } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    locale,
    path: `/blog/${post.slug}`,
    title: post.metaTitle,
    description: post.description,
    keywords: post.keywords,
    type: 'article',
    image: post.image,
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/${locale}/blog/${post.slug}`;
  const others = blogPosts.filter((p) => p.slug !== post.slug);

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: `${SITE_URL}${post.image}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: 'tr-TR',
    keywords: post.keywords.join(', '),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: { '@type': 'Organization', name: site.brandName, url: SITE_URL },
    publisher: {
      '@type': 'Organization',
      name: site.legalName,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}${site.logo}` },
    },
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="min-h-screen pt-32 md:pt-40 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbJsonLd(locale, [
              { name: 'Blog', path: '/blog' },
              { name: post.title, path: `/blog/${post.slug}` },
            ])
          ),
        }}
      />

      <article className="max-w-3xl mx-auto px-6">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-white/40 mb-6 flex flex-wrap items-center gap-1">
          <Link href="/" className="hover:text-[#ec2027]">Ana Sayfa</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-[#ec2027]">Blog</Link>
          <span>/</span>
          <span className="line-clamp-1">{post.category}</span>
        </nav>

        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-white/40 mb-4">
            <span className="px-2.5 py-1 rounded-full bg-[#ec2027]/10 text-[#ec2027] font-semibold">{post.category}</span>
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" /> {post.readingMinutes} dk okuma
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-slate-900 dark:text-white mb-6">
            {post.title}
          </h1>
          <p className="text-lg text-slate-600 dark:text-white/60 leading-relaxed">{post.excerpt}</p>
        </header>

        <div className="relative aspect-[16/9] rounded-3xl overflow-hidden mb-12 bg-slate-100 dark:bg-white/5">
          <Image src={post.image} alt={post.imageAlt} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
        </div>

        <div className="text-[16px] leading-8 text-slate-700 dark:text-white/75 space-y-5">
          {post.blocks.map((b, i) => {
            switch (b.type) {
              case 'h2':
                return <h2 key={i} className="pt-6 text-2xl font-bold text-slate-900 dark:text-white leading-snug">{b.text}</h2>;
              case 'h3':
                return <h3 key={i} className="pt-3 text-lg font-bold text-slate-900 dark:text-white">{b.text}</h3>;
              case 'ul':
                return (
                  <ul key={i} className="list-disc pl-6 space-y-2 marker:text-[#ec2027]">
                    {b.items.map((it, j) => <li key={j}>{it}</li>)}
                  </ul>
                );
              case 'ol':
                return (
                  <ol key={i} className="list-decimal pl-6 space-y-2 marker:text-[#ec2027] marker:font-bold">
                    {b.items.map((it, j) => <li key={j}>{it}</li>)}
                  </ol>
                );
              case 'cta':
                return (
                  <div key={i} className="my-10 p-6 sm:p-8 rounded-3xl border border-[#ec2027]/20 bg-[#ec2027]/[0.05]">
                    <p className="text-slate-800 dark:text-white/80 mb-5">{b.text}</p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Link
                        href={b.href}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#ec2027] hover:bg-[#c8191f] text-white text-sm font-semibold transition-colors"
                      >
                        {b.label} <ArrowRight className="w-4 h-4" />
                      </Link>
                      <a
                        href={site.phoneHref}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-black/10 dark:border-white/15 text-sm font-semibold text-slate-800 dark:text-white hover:border-[#ec2027]/40 transition-colors"
                      >
                        <Phone className="w-4 h-4" /> {site.phoneDisplay}
                      </a>
                    </div>
                  </div>
                );
              default:
                return <p key={i}>{b.text}</p>;
            }
          })}
        </div>

        <section className="mt-14" aria-labelledby="sss">
          <h2 id="sss" className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Sıkça Sorulan Sorular</h2>
          <div className="space-y-3">
            {post.faq.map((f, i) => (
              <details key={i} className="group rounded-2xl border border-black/[0.08] dark:border-white/10 p-5 open:bg-slate-50 dark:open:bg-white/[0.03]">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 dark:text-white flex justify-between gap-4">
                  {f.q}
                  <span className="text-[#ec2027] transition-transform group-open:rotate-45 shrink-0">+</span>
                </summary>
                <p className="mt-3 text-slate-600 dark:text-white/60 leading-7">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <footer className="mt-14 pt-8 border-t border-black/10 dark:border-white/10 text-sm text-slate-500 dark:text-white/40">
          Bu yazı, {site.brandName} ({site.address.neighborhood}, {site.address.district}) eğitim ekibi tarafından hazırlanmıştır.
        </footer>
      </article>

      <aside className="max-w-5xl mx-auto px-6 mt-20">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Diğer Yazılar</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {others.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group p-6 rounded-3xl border border-black/[0.08] dark:border-white/10 hover:border-[#ec2027]/30 transition-colors"
            >
              <span className="text-xs font-semibold text-[#ec2027]">{p.category}</span>
              <h3 className="mt-2 font-bold text-slate-900 dark:text-white group-hover:text-[#ec2027] transition-colors">{p.title}</h3>
            </Link>
          ))}
        </div>
        <Link href="/blog" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#ec2027]">
          <ArrowLeft className="w-4 h-4" /> Tüm yazılar
        </Link>
      </aside>
    </div>
  );
}
