import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PostContent } from "@/components/blog/post-content";
import { JsonLd } from "@/components/seo/json-ld";
import { getCommentCount } from "@/lib/blog/comment-counts";
import { getCachedLikeCount } from "@/lib/engagement/content-likes";
import { articleJsonLd, breadcrumbJsonLd, faqPageJsonLd, howToJsonLd } from "@/lib/seo";
import {
  postOgImageMeta,
  seoTitle,
  truncateMetaDescription,
  twitterSiteMeta,
} from "@/lib/seo/metadata";
import { blogPostKeywords } from "@/lib/seo/keywords";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import {
  blogPosts,
  getPostBySlug,
  getRelatedPosts,
  isBlogPostPublished,
} from "@/lib/blog/posts";
import {
  bootstrapBlogPreview,
  hasBlogPreviewAccess,
  isValidPreviewSecret,
} from "@/lib/blog/preview-server";
import {
  formatBlogPostPublishSchedule,
  isBlogPostScheduled,
} from "@/lib/blog/preview";
import { BlogComingSoon } from "@/components/blog/blog-coming-soon";
import { BlogPreviewBanner } from "@/components/blog/blog-preview-banner";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
};

/** Publish gate is 7am ET — hourly rebuild is enough; preview still uses cookies. */
export const revalidate = 3600;

export async function generateStaticParams() {
  return blogPosts
    .filter((post) => isBlogPostPublished(post.publishedAt))
    .map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { preview: previewToken } = await searchParams;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Page not found", robots: { index: false, follow: false } };
  }

  const published = isBlogPostPublished(post.publishedAt);
  const preview = published
    ? isValidPreviewSecret(previewToken)
    : (await hasBlogPreviewAccess()) || isValidPreviewSecret(previewToken);

  if (!published && !preview) {
    const description = `Coming soon. This article goes live ${formatBlogPostPublishSchedule(post.publishedAt)}.`;
    const title = post.metaTitle ?? post.title;
    return {
      title,
      description,
      robots: {
        index: false,
        follow: false,
        googleBot: { index: false, follow: false },
      },
      openGraph: {
        title: seoTitle(title),
        description,
        url: `${SITE_URL}/blog/${slug}`,
        siteName: SITE_NAME,
      },
    };
  }

  const scheduled = isBlogPostScheduled(post.publishedAt);
  const url = `${SITE_URL}/blog/${slug}`;
  const title = post.metaTitle ?? post.title;
  const description = truncateMetaDescription(post.excerpt);
  const fullTitle = seoTitle(title);
  const images = postOgImageMeta(slug, title);

  return {
    title,
    description,
    keywords: blogPostKeywords(slug, post.category),
    authors: [{ name: post.author }],
    ...(scheduled && preview
      ? { robots: { index: false, follow: false } }
      : {}),
    openGraph: {
      title: fullTitle,
      description,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author],
      url,
      siteName: SITE_NAME,
      images,
    },
    twitter: {
      card: "summary_large_image",
      ...twitterSiteMeta(),
      title: fullTitle,
      description,
      images: images.map((i) => i.url),
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function BlogPostPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { preview: previewToken } = await searchParams;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const published = isBlogPostPublished(post.publishedAt);
  const preview = published
    ? false
    : await bootstrapBlogPreview(previewToken, `/blog/${slug}`);

  if (!published && !preview) {
    return (
      <div className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
          />
          <BlogComingSoon post={post} related={getRelatedPosts(post, false)} />
        </div>
      </div>
    );
  }

  const scheduled = isBlogPostScheduled(post.publishedAt);
  const related = getRelatedPosts(post, preview);
  const commentCount = await getCommentCount(slug);
  const likeCount = await getCachedLikeCount("blog", slug);

  return (
    <div className="py-12 sm:py-16">
      <JsonLd
        data={[
          articleJsonLd(post),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${slug}` },
          ]),
          ...(post.faq?.length
            ? [faqPageJsonLd(post.faq, `${SITE_URL}/blog/${slug}`)]
            : []),
          ...(post.howTo
            ? [
                howToJsonLd({
                  name: post.howTo.name,
                  description: post.howTo.description ?? post.excerpt,
                  path: `/blog/${slug}`,
                  steps: post.howTo.steps,
                }),
              ]
            : []),
        ]}
      />
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
        />

        {preview && scheduled && (
          <BlogPreviewBanner
            publishSchedule={formatBlogPostPublishSchedule(post.publishedAt)}
          />
        )}

        <PostContent
          post={post}
          related={related}
          commentCount={commentCount}
          likeCount={likeCount}
          likedByMe={false}
          scheduled={preview && scheduled}
        />

        {slug === "avoiding-injuries" && (
          <p className="mt-8 text-sm text-muted-foreground">
            <Link href="/injuries" className="text-primary hover:underline">
              View our full injury prevention guide →
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
