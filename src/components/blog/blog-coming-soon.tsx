import Link from "next/link";
import { CalendarClock } from "lucide-react";
import { PostContent } from "@/components/blog/post-content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { BlogPost } from "@/lib/blog/types";
import { formatBlogPostPublishSchedule } from "@/lib/blog/preview";

type BlogComingSoonProps = {
  post: BlogPost;
  related?: BlogPost[];
};

export function BlogComingSoon({ post, related = [] }: BlogComingSoonProps) {
  const publishSchedule = formatBlogPostPublishSchedule(post.publishedAt);

  return (
    <div className="relative max-h-[52rem] overflow-hidden">
      <div
        className="pointer-events-none select-none opacity-40 saturate-[0.7]"
        aria-hidden
        inert
      >
        <PostContent post={post} related={related} scheduled teaser />
      </div>

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/10 via-background/45 to-background"
        aria-hidden
      />

      <div className="absolute inset-x-0 top-6 z-10 sm:top-12">
        <div className="mx-auto max-w-lg rounded-2xl border border-border/70 bg-background/95 p-6 text-center shadow-lg backdrop-blur-md sm:p-8">
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <CalendarClock className="size-6" aria-hidden />
          </div>
          <Badge variant="secondary" className="mt-4 uppercase tracking-wide">
            Coming soon
          </Badge>
          <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            This post isn&apos;t live yet
          </h1>
          <p className="mt-3 text-base font-semibold leading-snug text-foreground">
            {post.title}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Goes live {publishSchedule}.
          </p>
          <div className="mt-6 flex justify-center">
            <Button
              nativeButton={false}
              render={<Link href="/blog" />}
              size="lg"
            >
              Browse the blog
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
