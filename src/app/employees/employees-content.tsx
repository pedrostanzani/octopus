"use client";

import { useState } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarToggle } from "@/components/sidebar-toggle";
import { trpc } from "@/trpc/client";
import { DataTable } from "./data-table";
import { columns } from "./columns";
import { EmployeeDialog } from "./employee-dialog";
import type { PaginationState } from "@tanstack/react-table";

export function EmployeesContent() {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  // Use useQuery instead of useSuspenseQuery to avoid triggering Suspense on page changes
  // The first page is prefetched on the server, so initial load is still instant
  const {
    data: result,
    isLoading,
    isFetching,
  } = trpc.employee.listPaginated.useQuery({
    page: pagination.pageIndex,
    pageSize: pagination.pageSize,
  });

  return (
    <>
      <header className="bg-background sticky top-0 flex h-14 shrink-0 items-center gap-2 border-b">
        <div className="flex flex-1 items-center gap-2 px-3">
          <SidebarToggle />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage className="line-clamp-1">
                  Employees
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Employees</h1>
            <p className="text-muted-foreground">
              Manage your company&apos;s employee records
              {result?.pageInfo.total !== undefined &&
                ` (${result.pageInfo.total} total)`}
            </p>
          </div>
          <EmployeeDialog />
        </div>
        <DataTable
          columns={columns}
          data={result?.data ?? []}
          pageCount={result?.pageInfo.pageCount ?? 0}
          pagination={pagination}
          onPaginationChange={setPagination}
          isLoading={isLoading || isFetching}
        />
      </div>
    </>
  );
}
