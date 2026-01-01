"use client";

import { trpc } from "@/trpc/client";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function PostForm() {
  const [content, setContent] = useState("");
  const utils = trpc.useUtils();

  // const createPostMutation = trpc.post.create.useMutation({
  //   onSuccess: () => {
  //     // Invalidate and refetch posts list
  //     utils.post.list.invalidate();
  //     // Clear the textarea
  //     setContent("");
  //   },
  // });

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   if (content.trim()) {
  //     createPostMutation.mutate({ content });
  //   }
  // };

  return (
    <></>
    // <form onSubmit={handleSubmit} className="space-y-4">
    //   <div>
    //     <label htmlFor="content" className="block text-sm font-medium mb-2">
    //       Create a new post
    //     </label>
    //     <textarea
    //       id="content"
    //       value={content}
    //       onChange={(e) => setContent(e.target.value)}
    //       placeholder="What's on your mind?"
    //       className="w-full min-h-[100px] p-3 border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
    //       disabled={createPostMutation.isPending}
    //     />
    //   </div>
    //   <Button
    //     type="submit"
    //     disabled={createPostMutation.isPending || !content.trim()}
    //   >
    //     {createPostMutation.isPending ? "Posting..." : "Post"}
    //   </Button>
    //   {createPostMutation.isError && (
    //     <p className="text-red-500 text-sm">
    //       Error: {createPostMutation.error.message}
    //     </p>
    //   )}
    // </form>
  );
}
