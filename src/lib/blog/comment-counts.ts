import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";

export const getCommentCount = unstable_cache(
  async (postSlug: string): Promise<number | null> => {
    try {
      return await prisma.blogComment.count({ where: { postSlug } });
    } catch (error) {
      console.error("comment count failed", error);
      return null;
    }
  },
  ["blog-comment-count"],
  { revalidate: 300 }
);

async function fetchCommentCountsBySlug(): Promise<Record<string, number>> {
  try {
    const rows = await prisma.blogComment.groupBy({
      by: ["postSlug"],
      _count: { id: true },
    });

    return Object.fromEntries(
      rows.map((row) => [row.postSlug, row._count.id])
    );
  } catch (error) {
    console.error("comment counts failed", error);
    return {};
  }
}

export const getCommentCountsBySlug = unstable_cache(
  fetchCommentCountsBySlug,
  ["blog-comment-counts"],
  { revalidate: 300 }
);
