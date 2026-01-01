import { z } from "zod";
import { baseProcedure, createTRPCRouter } from "../init";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { desc } from "drizzle-orm";

export const postRouter = createTRPCRouter({
  list: baseProcedure.query(async () => {
    const allPosts = await db.query.posts.findMany({
      orderBy: [desc(posts.createdAt)],
    });
    return allPosts;
  }),

  create: baseProcedure
    .input(
      z.object({
        content: z.string().min(1, "Content cannot be empty").max(1000),
      })
    )
    .mutation(async ({ input }) => {
      const [newPost] = await db
        .insert(posts)
        .values({
          content: input.content,
        })
        .returning();
      return newPost;
    }),
});
