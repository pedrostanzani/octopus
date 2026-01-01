import { db } from "@/db";
import { employees } from "@/db/schema";

// Brazilian first names
const firstNames = [
  "João",
  "Maria",
  "José",
  "Ana",
  "Carlos",
  "Patricia",
  "Francisco",
  "Mariana",
  "Antonio",
  "Fernanda",
  "Paulo",
  "Juliana",
  "Roberto",
  "Beatriz",
  "Ricardo",
  "Cristina",
  "Marcos",
  "Amanda",
  "David",
  "Thiago",
  "Gustavo",
  "Larissa",
  "Felipe",
  "Isabela",
  "Lucas",
  "Stephanie",
  "Rafael",
  "Camila",
  "Diego",
  "Natalia",
  "Sergio",
  "Vanessa",
  "Bruno",
  "Bruna",
  "Miguel",
  "Gabriela",
  "Leonardo",
  "Carolina",
  "Fabio",
  "Analice",
  "Adriano",
  "Viviane",
  "Erick",
  "Silvia",
  "Mario",
  "Renata",
  "Julio",
  "Daniela",
  "Eduardo",
];

// Brazilian last names
const lastNames = [
  "Silva",
  "Santos",
  "Oliveira",
  "Souza",
  "Costa",
  "Pereira",
  "Martins",
  "Gomes",
  "Alves",
  "Ferreira",
  "Rocha",
  "Carvalho",
  "Dias",
  "Ribeiro",
  "Monteiro",
  "Vieira",
  "Barbosa",
  "Correia",
  "Morais",
  "Neves",
  "Campos",
  "Mendes",
  "Conceição",
  "Tavares",
  "Pinto",
  "Castro",
  "Fonseca",
  "Freitas",
  "Machado",
  "Lopes",
  "Cavalcanti",
  "Peixoto",
  "Cardoso",
  "Melo",
  "Teixeira",
  "Borba",
  "Duarte",
  "Rios",
  "Faria",
  "Bezerra",
  "Vasconcelos",
  "Gusmão",
  "Simões",
  "Cavalini",
];

// Departments
const departments = [
  "Engineering",
  "Sales",
  "Marketing",
  "HR",
  "Finance",
  "Operations",
  "Customer Support",
  "Product",
  "Design",
  "Legal",
  "Compliance",
];

// Positions
const positions = [
  "Software Engineer",
  "Senior Software Engineer",
  "Engineering Manager",
  "Sales Representative",
  "Sales Manager",
  "Marketing Manager",
  "Content Marketing Specialist",
  "HR Manager",
  "Recruiter",
  "Financial Analyst",
  "Finance Manager",
  "Operations Manager",
  "Customer Support Specialist",
  "Support Manager",
  "Product Manager",
  "Senior Product Manager",
  "UX Designer",
  "UI Designer",
  "Legal Counsel",
  "Compliance Officer",
  "Intern",
  "Junior Developer",
  "Full Stack Developer",
];

// Generate random CPF (Brazilian format)
function generateCPF(): string {
  return Math.random().toString().slice(2, 13);
}

// Generate random email
function generateEmail(
  firstName: string,
  lastName: string,
  index: number
): string {
  const name = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${index > 0 ? index : ""}`;
  return `${name}@example.com`;
}

// Generate random date between 1 and 10 years ago
function generateHireDate(): string {
  const now = new Date();
  const pastDate = new Date(now);
  pastDate.setFullYear(pastDate.getFullYear() - Math.random() * 10);
  return pastDate.toISOString().split("T")[0];
}

// Generate random salary (BRL)
function generateSalary(): string {
  const salary = Math.floor(Math.random() * 20000) + 3000; // 3k - 23k BRL
  return salary.toFixed(2);
}

// Generate random phone
function generatePhone(): string {
  const areaCode = String(Math.floor(Math.random() * 90) + 11).padStart(2, "0");
  const firstPart = String(Math.floor(Math.random() * 9) + 9);
  const secondPart = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
  const thirdPart = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
  return `+55 ${areaCode} ${firstPart}${secondPart}-${thirdPart}`;
}

// Generate bank code (Brazilian banks)
function generateBankCode(): string {
  const codes = ["001", "033", "104", "237", "341", "389", "422", "477"];
  return codes[Math.floor(Math.random() * codes.length)];
}

// Generate random number for bank details
function generateBankAgency(): string {
  return String(Math.floor(Math.random() * 10000)).padStart(4, "0");
}

function generateBankAccount(): string {
  return (
    String(Math.floor(Math.random() * 1000000)).padStart(8, "0") +
    "-" +
    String(Math.floor(Math.random() * 9) + 1)
  );
}

async function seedEmployees() {
  try {
    console.log("🌱 Starting employee database seeding...");

    const employeeData = [];

    for (let i = 0; i < 100; i++) {
      const firstName =
        firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

      employeeData.push({
        cpf: generateCPF(),
        name: `${firstName} ${lastName}`,
        email: generateEmail(firstName, lastName, i),
        phone: Math.random() > 0.1 ? generatePhone() : null,
        hireDate: generateHireDate(),
        department: departments[Math.floor(Math.random() * departments.length)],
        position: positions[Math.floor(Math.random() * positions.length)],
        grossMonthlySalary: generateSalary(),
        bankCode: generateBankCode(),
        bankAgency: generateBankAgency(),
        bankAccount: generateBankAccount(),
      });
    }

    // Insert employees in batches of 10 to avoid overwhelming the database
    for (let i = 0; i < employeeData.length; i += 10) {
      const batch = employeeData.slice(i, i + 10);
      await db.insert(employees).values(batch);
      console.log(
        `✓ Inserted employees ${i + 1}-${Math.min(i + 10, employeeData.length)}`
      );
    }

    console.log("✅ Successfully seeded 100 employees!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding employees:", error);
    process.exit(1);
  }
}

// Run the seeding function
seedEmployees();
