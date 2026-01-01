import {
  pgTable,
  uuid,
  varchar,
  date,
  numeric,
  timestamp,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const employees = pgTable("employees", {
  id: uuid().defaultRandom().primaryKey(),

  // Personal data
  cpf: varchar({ length: 11 }).notNull().unique(),
  name: varchar({ length: 256 }).notNull(),
  email: varchar({ length: 256 }).notNull().unique(),
  phone: varchar({ length: 20 }),

  // Employment data
  hireDate: date("hire_date").notNull(),
  department: varchar({ length: 256 }),
  position: varchar({ length: 256 }),

  // Compensation data
  grossMonthlySalary: numeric("gross_monthly_salary", {
    precision: 12,
    scale: 2,
  }).notNull(),

  // Bank account details for payment
  bankCode: varchar("bank_code", { length: 3 }),
  bankAgency: varchar("bank_agency", { length: 10 }),
  bankAccount: varchar("bank_account", { length: 20 }),

  // Timestamps
  createdAt: timestamp("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: timestamp("updated_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

export type Employee = typeof employees.$inferSelect;
export type NewEmployee = typeof employees.$inferInsert;
