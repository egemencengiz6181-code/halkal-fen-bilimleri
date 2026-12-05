import type { Metadata } from 'next';
import Image from 'next/image';
import { Link } from '@/navigation';
import { ArrowRight, Clock } from 'lucide-react';
import { blogPosts } from '@/content/blog';
import { SITE_URL, site } from '@/config/site';
import { pageMetadata, breadcrumbJsonLd, jsonLd } from '@/lib/seo';

const TITLE = 'Blog: YKS, TYT-AYT Hazırlık Rehberleri | Halkalı Fen Bilimleri';
const DESCRIPTION =
  'Halkalı Fen Bilimleri Dershanesi blogu: YKS dershanesi seçimi, TYT-AYT çalışma planı, deneme analizi ve sınav stratejileri hakkında uzman rehberler.';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({
    locale,
    path: '/blog',
    title: TITLE,
    description: DESCRIPTION,
    keywords: ['YKS blog', 'TYT AYT çalışma planı', 'Halkalı dershane blog', 'deneme analizi', 'YKS rehberi'],
  });
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default async function BlogIndex({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const posts = [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  const blogLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Halkalı Fen Bilimleri Blog',
    url: `${SITE_URL}/${locale}/blog`,
    publisher: { '@type': 'EducationalOrganization', name: site.legalName, url: SITE_URL },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: `${SITE_URL}/${locale}/blog/${p.slug}`,
      datePublished: p.publishedAt,
    })),
  };

  return (
    <div className="min-h-screen pt-32 md:pt-40 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(blogLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd(locale, [{ name: 'Blog', path: '/blog' }])) }}
      />
      <div className="max-w-6xl mx-auto px-6">
        <header className="text-center mb-14 md:mb-20">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#ec2027] mb-4">Eğitim Blogu</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-5">
            YKS Hazırlık Rehberleri
          </h1>
          <p className="text-base md:text-lg text-slate-500 dark:text-white/50 max-w-2xl mx-auto">
            Halkalı Fen Bilimleri öğretmen ve rehberlik ekibinden; dershane seçimi, TYT–AYT çalışma planı ve deneme
            analizi üzerine uygulanabilir yazılar.
          </p>
        </header>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col rounded-3xl overflow-hidden border border-black/[0.08] dark:border-white/10 bg-white dark:bg-white/[0.03] hover:shadow-xl hover:shadow-black/5 transition-shadow"
            >
              <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-white/5">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-col flex-1 p-6">
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-white/40 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#ec2027]/10 text-[#ec2027] font-semibold">{post.category}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {post.readingMinutes} dk
                  </span>
                </div>
                <h2 className="text-lg font-bold leading-snug text-slate-900 dark:text-white mb-3">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[#ec2027] transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-sm text-slate-600 dark:text-white/50 leading-relaxed mb-5 flex-1">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-slate-400 dark:text-white/30">
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#ec2027]"
                    aria-label={`${post.title} yazısını oku`}
                  >
                    Oku <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
