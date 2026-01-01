"use client";

import { trpc } from "@/trpc/client";

export function PostList() {
  // const [posts] = trpc.post.list.useSuspenseQuery();

  // if (posts.length === 0) {
  //   return (
  //     <div className="text-center text-gray-500 py-8">
  //       No posts yet. Be the first to create one!
  //     </div>
  //   );
  // }

  return (
    <div className="space-y-4">
      {/* {posts.map((post) => (
        <div
          key={post.id}
          className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow"
        >
          <p className="text-gray-800 whitespace-pre-wrap">{post.content}</p>
          <div className="mt-3 text-sm text-gray-500">
            {new Date(post.createdAt).toLocaleString()}
          </div>
        </div>
      ))} */}
    </div>
  );
}
