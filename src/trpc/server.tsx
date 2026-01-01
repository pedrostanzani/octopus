import "server-only";

import { createTRPCOptionsProxy } from "@trpc/tanstack-react-query";
import { cache } from "react";
import { makeQueryClient } from "./query-client";
import type { AppRouter } from "./routers/_app";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { appRouter } from "./routers/_app";
import { createTRPCContext } from "./init";

/**
 * This wraps the `makeQueryClient` function in React's `cache` function.
 * We use a cache function to create a per-request singleton instance of the QueryClient on the server.
 * This is to ensure that data is not shared between different users and requests.
 * @see https://tanstack.com/query/latest/docs/framework/react/guides/advanced-ssr
 */
export const getQueryClient = cache(makeQueryClient);

export const trpc = createTRPCOptionsProxy<AppRouter>({
  router: appRouter,
  ctx: createTRPCContext,
  queryClient: getQueryClient(),
});

export function HydrateClient(props: { children: React.ReactNode }) {
  const queryClient = getQueryClient();
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {props.children}
    </HydrationBoundary>
  );
}
