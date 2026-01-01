import { createTRPCRouter } from "../init";
import { employeeRouter } from "./employee";

export const appRouter = createTRPCRouter({
  employee: employeeRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;
