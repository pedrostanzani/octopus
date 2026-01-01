import { z } from "zod";
import { baseProcedure, createTRPCRouter } from "../init";
import { db } from "@/db";
import { employees } from "@/db/schema";
import { desc, count } from "drizzle-orm";

export const employeeRouter = createTRPCRouter({
  list: baseProcedure.query(async () => {
    const allEmployees = await db.query.employees.findMany({
      orderBy: [desc(employees.createdAt)],
    });
    return allEmployees;
  }),

  listPaginated: baseProcedure
    .input(
      z.object({
        page: z.number().min(0).default(0),
        pageSize: z.number().min(1).max(100).default(10),
      })
    )
    .query(async ({ input }) => {
      const { page, pageSize } = input;
      const offset = page * pageSize;

      // Get total count
      const [{ value: totalCount }] = await db
        .select({ value: count() })
        .from(employees);

      // Get paginated data
      const data = await db.query.employees.findMany({
        orderBy: [desc(employees.createdAt)],
        limit: pageSize,
        offset: offset,
      });

      return {
        data,
        pageInfo: {
          total: totalCount,
          page,
          pageSize,
          pageCount: Math.ceil(totalCount / pageSize),
        },
      };
    }),

  create: baseProcedure
    .input(
      z.object({
        cpf: z
          .string()
          .length(11, "CPF must be exactly 11 digits")
          .regex(/^\d+$/, "CPF must contain only digits"),
        name: z.string().min(1, "Name is required").max(256),
        email: z.string().email("Invalid email address").max(256),
        phone: z.string().max(20).optional(),
        hireDate: z
          .string()
          .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
        department: z.string().max(256).optional(),
        position: z.string().max(256).optional(),
        grossMonthlySalary: z
          .string()
          .regex(/^\d+(\.\d{1,2})?$/, "Invalid salary format"),
        bankCode: z.string().max(3).optional(),
        bankAgency: z.string().max(10).optional(),
        bankAccount: z.string().max(20).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const [newEmployee] = await db
        .insert(employees)
        .values({
          cpf: input.cpf,
          name: input.name,
          email: input.email,
          phone: input.phone,
          hireDate: input.hireDate,
          department: input.department,
          position: input.position,
          grossMonthlySalary: input.grossMonthlySalary,
          bankCode: input.bankCode,
          bankAgency: input.bankAgency,
          bankAccount: input.bankAccount,
        })
        .returning();
      return newEmployee;
    }),
});
