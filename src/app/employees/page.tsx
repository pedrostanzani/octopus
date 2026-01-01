import { getQueryClient, HydrateClient, trpc } from "@/trpc/server";
import { EmployeesContent } from "./employees-content";

export default async function EmployeesPage() {
  const queryClient = getQueryClient();

  // Prefetch first page of employees - ensures data is ready before rendering
  await queryClient.prefetchQuery(
    trpc.employee.listPaginated.queryOptions({
      page: 0,
      pageSize: 10,
    })
  );

  return (
    <HydrateClient>
      <EmployeesContent />
    </HydrateClient>
  );
}
