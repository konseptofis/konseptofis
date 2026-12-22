import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PageHeader from "@/app/components/PageHeader";
import BlogCard from "@/app/components/BlogCard";
import { getPublishedPosts } from "@/app/actions/blog";
import { getCategories } from "@/app/actions/categories";
import { buildCategorySlugLookup, resolveCategorySlug } from "@/lib/category-utils";
import { SITE } from "@/app/lib/data";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import BlogJsonLd from "@/app/components/seo/BlogJsonLd";

const BLOG_TITLE = "Sanal Ofis ve Girişimcilik Rehberi | Konsept Ofis";
const BLOG_HEADING = "Sanal Ofis ve Girişimcilik Rehberi";
const BLOG_INTRO =
  "Şirket kuruluşu, yasal iş adresi, sanal ofis avantajları, e-ticaret vergisi ve girişimcilik süreçleri hakkında uzman onaylı güncel rehberler.";
const BLOG_DESCRIPTION =
  "Şirket kuruluş maliyetleri, sanal ofis avantajları, e-ticaret vergi rehberi ve girişimcilik ekosistemi hakkında uzman onaylı en güncel makaleler.";
const ORIGIN = SITE.domain.replace(/\/$/, "");

export const revalidate = 300;

const BLOG_POSTS_PER_PAGE = 6;

type Props = { searchParams: Promise<{ page?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page ?? "1", 10) || 1);
  const isPaged = page > 1;

  const title = isPaged ? `Blog Yazıları – Sayfa ${page} | Konsept Ofis` : BLOG_TITLE;
  const canonicalPath = isPaged ? `/blog?page=${page}` : "/blog";
  const url = `${ORIGIN}${canonicalPath}`;

  return {
    title: { absolute: title },
    description: BLOG_DESCRIPTION,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title,
      description: BLOG_DESCRIPTION,
      url,
      siteName: SITE.name,
      locale: "tr_TR",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description: BLOG_DESCRIPTION },
  };
}

function stripHtml(html: string, maxLen = 160): string {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return text.length <= maxLen ? text : text.slice(0, maxLen) + "…";
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** page 1 → /blog (asla ?page=1 üretme); N>1 → /blog?page=N. */
function blogPageHref(p: number): string {
  return p <= 1 ? "/blog" : `/blog?page=${p}`;
}

export default async function BlogPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page ?? "1", 10) || 1);
  const allPosts = await getPublishedPosts();
  const categories = await getCategories();
  const categorySlugLookup = buildCategorySlugLookup(categories);
  // Yazısı olmayan kategori listede görünmez; ilk yazı yayımlanınca kendiliğinden gelir.
  const usedCategorySlugs = new Set(
    allPosts.map((p) => resolveCategorySlug(p.category, categorySlugLookup))
  );
  const visibleCategories = categories.filter((cat) => usedCategorySlugs.has(cat.slug));
  const totalPages = Math.max(1, Math.ceil(allPosts.length / BLOG_POSTS_PER_PAGE));
  // Olmayan sayfa numarası (ör. ?page=99) son sayfanın kopyası olarak 200 dönmesin.
  if (page > totalPages) notFound();
  const currentPage = Math.max(1, Math.min(page, totalPages));
  const start = (currentPage - 1) * BLOG_POSTS_PER_PAGE;
  const posts = allPosts.slice(start, start + BLOG_POSTS_PER_PAGE);

  return (
    <>
      <BlogJsonLd />
      <main className="min-h-screen bg-[var(--background)]">
      <PageHeader
        title={BLOG_HEADING}
        subtitle={BLOG_INTRO}
        heroTone="seo"
        breadcrumbs={[{ label: "Anasayfa", href: "/" }, { label: "Blog" }]}
      />
      <section
        className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
        aria-labelledby="blog-heading"
      >
        <div className="mx-auto max-w-6xl">
          <h2 id="blog-heading" className="sr-only">
            Sanal ofis ve girişimcilik yazıları
          </h2>
          {visibleCategories.length > 0 && (
            <nav aria-label="Blog kategorileri" className="mb-8 flex flex-wrap gap-2 sm:mb-10">
              {visibleCategories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/kategori/${cat.slug}`}
                  className="rounded-full border border-[#e5e5e5] bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-[#0b7041] hover:bg-[#0b7041]/5 hover:text-[#0b7041]"
                >
                  {cat.name}
                </Link>
              ))}
            </nav>
          )}
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard
                key={post.id}
                slug={post.slug}
                title={post.title}
                excerpt={stripHtml(post.content ?? post.meta_description ?? "", 160)}
                date={formatDate(post.created_at)}
                category={post.category ?? ""}
                categorySlug={resolveCategorySlug(post.category, categorySlugLookup)}
                featuredImage={post.featured_image}
                featuredImageAlt={post.featured_image_alt ?? post.title}
              />
            ))}
          </div>

          {posts.length === 0 && (
            <p className="py-12 text-center text-gray-500">
              Henüz yayınlanmış yazı bulunmuyor.
            </p>
          )}

          {totalPages > 1 && (
            <nav
              className="mt-12 flex flex-wrap items-center justify-center gap-2"
              aria-label="Blog sayfa navigasyonu"
            >
              <Link
                href={blogPageHref(currentPage - 1)}
                className={`inline-flex items-center gap-1 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                  currentPage <= 1
                    ? "cursor-not-allowed border-[#e5e5e5] bg-[#f5f5f5] text-gray-400"
                    : "border-[#e5e5e5] bg-white text-gray-700 hover:border-[#0b7041] hover:bg-[#0b7041]/5 hover:text-[#0b7041]"
                }`}
                aria-disabled={currentPage <= 1}
              >
                <ChevronLeftIcon className="h-4 w-4" aria-hidden />
                Önceki
              </Link>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <Link
                    key={p}
                    href={blogPageHref(p)}
                    className={`min-w-[2.5rem] rounded-lg border px-3 py-2 text-center text-sm font-medium transition-colors ${
                      p === currentPage
                        ? "border-[#0b7041] bg-[#0b7041] text-white"
                        : "border-[#e5e5e5] bg-white text-gray-700 hover:border-[#0b7041] hover:bg-[#0b7041]/5 hover:text-[#0b7041]"
                    }`}
                    aria-current={p === currentPage ? "page" : undefined}
                  >
                    {p}
                  </Link>
                ))}
              </div>
              <Link
                href={blogPageHref(Math.min(currentPage + 1, totalPages))}
                className={`inline-flex items-center gap-1 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                  currentPage >= totalPages
                    ? "cursor-not-allowed border-[#e5e5e5] bg-[#f5f5f5] text-gray-400"
                    : "border-[#e5e5e5] bg-white text-gray-700 hover:border-[#0b7041] hover:bg-[#0b7041]/5 hover:text-[#0b7041]"
                }`}
                aria-disabled={currentPage >= totalPages}
              >
                Sonraki
                <ChevronRightIcon className="h-4 w-4" aria-hidden />
              </Link>
            </nav>
          )}
        </div>
      </section>
    </main>
    </>
  );
}
