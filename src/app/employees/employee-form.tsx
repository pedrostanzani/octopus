"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldSeparator,
} from "@/components/ui/field";

const employeeFormSchema = z.object({
  cpf: z
    .string()
    .length(11, "CPF must be exactly 11 digits")
    .regex(/^\d+$/, "CPF must contain only digits"),
  name: z.string().min(1, "Name is required").max(256),
  email: z.string().email("Invalid email address").max(256),
  phone: z.string().max(20).optional().or(z.literal("")),
  hireDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  department: z.string().max(256).optional().or(z.literal("")),
  position: z.string().max(256).optional().or(z.literal("")),
  grossMonthlySalary: z
    .string()
    .min(1, "Salary is required")
    .regex(/^\d+(\.\d{1,2})?$/, "Invalid salary format"),
  bankCode: z.string().max(3).optional().or(z.literal("")),
  bankAgency: z.string().max(10).optional().or(z.literal("")),
  bankAccount: z.string().max(20).optional().or(z.literal("")),
});

export type EmployeeFormData = z.infer<typeof employeeFormSchema>;

interface EmployeeFormProps {
  onSubmit: (data: EmployeeFormData) => Promise<void>;
  isSubmitting: boolean;
}

export function EmployeeForm({ onSubmit, isSubmitting }: EmployeeFormProps) {
  const form = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeFormSchema),
    defaultValues: {
      cpf: "",
      name: "",
      email: "",
      phone: "",
      hireDate: "",
      department: "",
      position: "",
      grossMonthlySalary: "",
      bankCode: "",
      bankAgency: "",
      bankAccount: "",
    },
  });

  const handleSubmit = async (data: EmployeeFormData) => {
    await onSubmit(data);
    form.reset();
  };

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
      <FieldSet>
        <FieldLegend>Personal Information</FieldLegend>
        <FieldGroup>
          <Field data-invalid={!!form.formState.errors.cpf}>
            <FieldLabel htmlFor="cpf">CPF</FieldLabel>
            <FieldContent>
              <Input
                id="cpf"
                placeholder="12345678900"
                {...form.register("cpf")}
              />
              <FieldDescription>11 digits without formatting</FieldDescription>
              <FieldError errors={[form.formState.errors.cpf]} />
            </FieldContent>
          </Field>

          <Field data-invalid={!!form.formState.errors.name}>
            <FieldLabel htmlFor="name">Full Name</FieldLabel>
            <FieldContent>
              <Input
                id="name"
                placeholder="João Silva"
                {...form.register("name")}
              />
              <FieldError errors={[form.formState.errors.name]} />
            </FieldContent>
          </Field>

          <Field data-invalid={!!form.formState.errors.email}>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <FieldContent>
              <Input
                id="email"
                type="email"
                placeholder="joao.silva@example.com"
                {...form.register("email")}
              />
              <FieldError errors={[form.formState.errors.email]} />
            </FieldContent>
          </Field>

          <Field data-invalid={!!form.formState.errors.phone}>
            <FieldLabel htmlFor="phone">Phone</FieldLabel>
            <FieldContent>
              <Input
                id="phone"
                placeholder="+55 11 98765-4321"
                {...form.register("phone")}
              />
              <FieldError errors={[form.formState.errors.phone]} />
            </FieldContent>
          </Field>
        </FieldGroup>
      </FieldSet>

      <FieldSeparator />

      <FieldSet>
        <FieldLegend>Employment Details</FieldLegend>
        <FieldGroup>
          <Field data-invalid={!!form.formState.errors.hireDate}>
            <FieldLabel htmlFor="hireDate">Hire Date</FieldLabel>
            <FieldContent>
              <Input id="hireDate" type="date" {...form.register("hireDate")} />
              <FieldError errors={[form.formState.errors.hireDate]} />
            </FieldContent>
          </Field>

          <Field data-invalid={!!form.formState.errors.department}>
            <FieldLabel htmlFor="department">Department</FieldLabel>
            <FieldContent>
              <Input
                id="department"
                placeholder="Engineering"
                {...form.register("department")}
              />
              <FieldError errors={[form.formState.errors.department]} />
            </FieldContent>
          </Field>

          <Field data-invalid={!!form.formState.errors.position}>
            <FieldLabel htmlFor="position">Position</FieldLabel>
            <FieldContent>
              <Input
                id="position"
                placeholder="Software Engineer"
                {...form.register("position")}
              />
              <FieldError errors={[form.formState.errors.position]} />
            </FieldContent>
          </Field>

          <Field data-invalid={!!form.formState.errors.grossMonthlySalary}>
            <FieldLabel htmlFor="grossMonthlySalary">
              Gross Monthly Salary (BRL)
            </FieldLabel>
            <FieldContent>
              <Input
                id="grossMonthlySalary"
                placeholder="5000.00"
                {...form.register("grossMonthlySalary")}
              />
              <FieldDescription>
                Enter amount without currency symbol (e.g., 5000.00)
              </FieldDescription>
              <FieldError errors={[form.formState.errors.grossMonthlySalary]} />
            </FieldContent>
          </Field>
        </FieldGroup>
      </FieldSet>

      <FieldSeparator />

      <FieldSet>
        <FieldLegend>Bank Account Details</FieldLegend>
        <FieldGroup>
          <Field data-invalid={!!form.formState.errors.bankCode}>
            <FieldLabel htmlFor="bankCode">Bank Code</FieldLabel>
            <FieldContent>
              <Input
                id="bankCode"
                placeholder="001"
                maxLength={3}
                {...form.register("bankCode")}
              />
              <FieldDescription>3-digit bank code</FieldDescription>
              <FieldError errors={[form.formState.errors.bankCode]} />
            </FieldContent>
          </Field>

          <Field data-invalid={!!form.formState.errors.bankAgency}>
            <FieldLabel htmlFor="bankAgency">Agency</FieldLabel>
            <FieldContent>
              <Input
                id="bankAgency"
                placeholder="1234"
                {...form.register("bankAgency")}
              />
              <FieldError errors={[form.formState.errors.bankAgency]} />
            </FieldContent>
          </Field>

          <Field data-invalid={!!form.formState.errors.bankAccount}>
            <FieldLabel htmlFor="bankAccount">Account Number</FieldLabel>
            <FieldContent>
              <Input
                id="bankAccount"
                placeholder="12345-6"
                {...form.register("bankAccount")}
              />
              <FieldError errors={[form.formState.errors.bankAccount]} />
            </FieldContent>
          </Field>
        </FieldGroup>
      </FieldSet>

      <div className="flex justify-end gap-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Create Employee"}
        </Button>
      </div>
    </form>
  );
}
