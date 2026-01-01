"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { EmployeeForm, type EmployeeFormData } from "./employee-form";
import { trpc } from "@/trpc/client";

export function EmployeeDialog() {
  const [open, setOpen] = useState(false);
  const utils = trpc.useUtils();

  const createEmployee = trpc.employee.create.useMutation({
    onSuccess: () => {
      // Invalidate and refetch the employee list
      utils.employee.list.invalidate();
      setOpen(false);
    },
  });

  const handleSubmit = async (data: EmployeeFormData) => {
    await createEmployee.mutateAsync(data);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Employee
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Employee</DialogTitle>
          <DialogDescription>
            Fill in the employee information below. Fields marked with an
            asterisk are required.
          </DialogDescription>
        </DialogHeader>
        <EmployeeForm
          onSubmit={handleSubmit}
          isSubmitting={createEmployee.isPending}
        />
      </DialogContent>
    </Dialog>
  );
}
