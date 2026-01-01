import { Suspense } from "react";
import { getQueryClient, HydrateClient, trpc } from "@/trpc/server";
import { PostForm } from "@/components/post-form";
import { PostList } from "@/components/post-list";

export default async function Home() {
  const queryClient = getQueryClient();

  // Prefetch posts with await - ensures data is ready before rendering
  await queryClient.prefetchQuery(trpc.post.list.queryOptions());

  return (
    <HydrateClient>
      <div className="container mx-auto max-w-2xl py-8 px-4">
        <h1 className="text-3xl font-bold mb-8">Posts</h1>

        <div className="mb-8">
          <PostForm />
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Recent Posts</h2>
          {/* <Suspense fallback={<div className="text-gray-500">Loading posts...</div>}> */}
          <PostList />
          {/* </Suspense> */}
        </div>
      </div>
    </HydrateClient>
  );
}
