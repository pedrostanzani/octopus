CREATE TABLE "employees" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"cpf" varchar(11) NOT NULL,
	"name" varchar(256) NOT NULL,
	"email" varchar(256) NOT NULL,
	"phone" varchar(20),
	"hire_date" date NOT NULL,
	"department" varchar(256),
	"position" varchar(256),
	"gross_monthly_salary" numeric(12, 2) NOT NULL,
	"bank_code" varchar(3),
	"bank_agency" varchar(10),
	"bank_account" varchar(20),
	"created_at" timestamp DEFAULT CURRENT_TIMESTAMP NOT NULL,
	"updated_at" timestamp DEFAULT CURRENT_TIMESTAMP NOT NULL,
	CONSTRAINT "employees_cpf_unique" UNIQUE("cpf"),
	CONSTRAINT "employees_email_unique" UNIQUE("email")
);
--> statement-breakpoint
DROP TABLE "posts" CASCADE;