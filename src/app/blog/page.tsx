import BlurFade from "@/components/magicui/blur-fade";
import { allPosts } from "content-collections";
import Link from "next/link";
import type { Metadata } from "next";
import { paginate, normalizePage } from "@/lib/pagination";
import { ChevronRight } from "lucide-react";
import AchievementsSection from "@/components/section/achievements-section";

export const metadata: Metadata = {
  title: "Blog",
  description: "Thoughts on software development, life, and more.",
  openGraph: {
    title: "Blog",
    description: "Thoughts on software development, life, and more.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog",
    description: "Thoughts on software development, life, and more.",
  },
};

const PAGE_SIZE = 5;
const BLUR_FADE_DELAY = 0.04;

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;

  const posts = allPosts;
  const sortedPosts = [...posts].sort((a, b) => {
    if (new Date(a.publishedAt) > new Date(b.publishedAt)) {
      return -1;
    }
    return 1;
  });

  const totalPages = Math.ceil(sortedPosts.length / PAGE_SIZE);
  const currentPage = normalizePage(pageParam, totalPages);
  const { items: paginatedPosts, pagination } = paginate(sortedPosts, {
    page: currentPage,
    pageSize: PAGE_SIZE,
  });

  return (
    <div className="flex flex-col gap-20">
      <section id="achievements">
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <AchievementsSection />
        </BlurFade>
      </section>

      <section id="blog">
        <BlurFade delay={BLUR_FADE_DELAY}>
        <h1 className="text-2xl font-semibold tracking-tight mb-2">Blog <span className="ml-1 bg-card border border-border rounded-md px-2 py-1 text-muted-foreground text-sm">{sortedPosts.length} posts</span></h1>
        <p className="text-sm text-muted-foreground mb-8">
          My thoughts on software development, life, and more.
        </p>
      </BlurFade>

      {paginatedPosts.length > 0 ? (
        <>
          <BlurFade delay={BLUR_FADE_DELAY * 2}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-start">
              {paginatedPosts[0] && (
                <Link
                  href={`/blog/${paginatedPosts[0]._meta.path.replace(/\.mdx$/, "")}`}
                  className="lg:col-span-7 group relative flex flex-col justify-end min-h-[340px] rounded-2xl overflow-hidden border border-border bg-muted"
                >
                  {paginatedPosts[0].image && (
                    <img
                      src={paginatedPosts[0].image}
                      alt={paginatedPosts[0].title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
                  <div className="relative z-10 p-6 flex flex-col gap-3">
                    <span className="inline-flex items-center gap-1.5 w-fit rounded-full bg-white/90 text-black px-3 py-1 text-xs font-medium">
                      <span className="size-2 rounded-full bg-amber-700" />
                      Article
                    </span>
                    <h2 className="text-xl sm:text-2xl font-semibold text-white leading-snug">
                      {paginatedPosts[0].title}
                    </h2>
                    <span className="text-xs text-white/80">
                      {paginatedPosts[0].publishedAt}
                    </span>
                  </div>
                </Link>
              )}

              {paginatedPosts.length > 1 && (
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <h2 className="text-lg font-semibold tracking-tight">Latest post</h2>
                  <div className="flex flex-col gap-4">
                    {paginatedPosts.slice(1).map((post) => (
                      <Link
                        key={post._meta.path}
                        href={`/blog/${post._meta.path.replace(/\.mdx$/, "")}`}
                        className="group flex items-center gap-3.5 rounded-xl p-1.5 -m-1.5 hover:bg-accent/50 transition-colors"
                      >
                        <div className="size-16 shrink-0 rounded-xl overflow-hidden bg-muted border border-border">
                          {post.image ? (
                            <img
                              src={post.image}
                              alt={post.title}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-muted to-muted-foreground/20" />
                          )}
                        </div>
                        <div className="flex flex-col gap-1 min-w-0">
                          <h3 className="text-sm font-medium leading-snug line-clamp-2 group-hover:underline">
                            {post.title}
                          </h3>
                          <span className="text-xs text-muted-foreground">
                            {post.publishedAt}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </BlurFade>

          {/* Pagination Controls */}
          {pagination.totalPages > 1 && (
            <BlurFade delay={BLUR_FADE_DELAY * 4}>
              <div className="flex gap-3 flex-row items-center justify-between mt-8">
                <div className="text-sm text-muted-foreground">
                  Page {pagination.page} of {pagination.totalPages}
                </div>
                <div className="flex gap-2 sm:justify-end">
                  {pagination.hasPreviousPage ? (
                    <Link
                      href={`/blog?page=${pagination.page - 1}`}
                      className="h-8 w-fit px-2 flex items-center justify-center text-sm border border-border rounded-lg hover:bg-accent/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      Previous
                    </Link>
                  ) : (
                    <span className="h-8 w-fit px-2 flex items-center justify-center text-sm border border-border rounded-lg opacity-50 cursor-not-allowed">
                      Previous
                    </span>
                  )}
                  {pagination.hasNextPage ? (
                    <Link
                      href={`/blog?page=${pagination.page + 1}`}
                      className="h-8 w-fit px-2 flex items-center justify-center text-sm border border-border rounded-lg hover:bg-accent/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      Next
                    </Link>
                  ) : (
                    <span className="h-8 w-fit px-2 flex items-center justify-center text-sm border border-border rounded-lg opacity-50 cursor-not-allowed">
                      Next
                    </span>
                  )}
                </div>
              </div>
            </BlurFade>
          )}
        </>
      ) : (
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="flex flex-col items-center justify-center py-12 px-4 border border-border rounded-xl">
            <p className="text-muted-foreground text-center">
              No blog posts yet. Check back soon!
            </p>
          </div>
        </BlurFade>
        )}
      </section>
    </div>
  );
}
