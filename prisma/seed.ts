import { PrismaClient } from "../lib/generated/prisma/client";
import bcrypt from "bcryptjs";
import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  connectionLimit: 5,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Starting Seeding Process...");

  // --- 1. Seed Departments ---
  const departments = [
    { name: "Astronomy, Astrophysics and Space Engineering", code: "DAASE" },
    { name: "Biosciences and Biomedical Engineering", code: "BSBE" },
    { name: "Chemistry", code: "DOC" },
    { name: "Civil Engineering", code: "CE" },
    { name: "Computer Science and Engineering", code: "CSE" },
    { name: "Electrical Engineering", code: "EE" },
    { name: "Humanities and Social Sciences", code: "HSS" },
    { name: "Mathematics", code: "DOM" },
    { name: "Mechanical Engineering", code: "ME" },
    { name: "Metallurgical Engineering and Materials Science", code: "MEMS" },
    { name: "Physics", code: "DOP" },
    { name: "Chemical Engineering", code: "CHE" },
  ];

  const deptMap: Record<string, string> = {};

  for (const dept of departments) {
    const upsertedDept = await prisma.department.upsert({
      where: { code: dept.code },
      update: {},
      create: dept,
    });
    deptMap[dept.code] = upsertedDept.id;
  }
  console.log(" Departments seeded.");

  // --- 2. Create Default Admin ---
  const adminEmail = "admin@iiti.ac.in";
  const hashedPassword = await bcrypt.hash("admin123", 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: "ADMIN" },
    create: {
      email: adminEmail,
      passwordHash: hashedPassword,
      role: "ADMIN",
      name: "System Administrator",
    },
  });
  console.log(` Admin ready: ${admin.email}`);

  // --- 3. Seed Job Openings ---
  const jobData = [
    {
      title: "Assistant Professor in Artificial Intelligence",
      deptCode: "CSE",
      position: "Assistant Professor",
      location: "IIT Indore, Simrol Campus",
      deadline: "2026-03-31",
      description:
        "We are seeking a highly motivated Assistant Professor in the area of Artificial Intelligence & Machine Learning.",
      qualifications: [
        "Ph.D. in Computer Science (AI/ML specialization preferred)",
        "Strong publication record in reputed journals",
        "Excellent communication skills",
      ],
      specialization: "Artificial Intelligence & Machine Learning",
      openPositions: 2,
    },
    {
      title: "Associate Professor in VLSI Design",
      deptCode: "EE",
      position: "Associate Professor",
      location: "IIT Indore, Simrol Campus",
      deadline: "2026-03-15",
      description:
        "The Department of Electrical Engineering invites applications for Associate Professor in VLSI Design.",
      qualifications: [
        "Ph.D. in Electrical Engineering",
        "Minimum 6 years post-PhD experience",
        "Publications in IEEE indexed journals",
      ],
      specialization: "VLSI Design & Embedded Systems",
      openPositions: 1,
    },
  ];

  console.log(" Seeding Job Openings...");
  for (const job of jobData) {
    const departmentId = deptMap[job.deptCode];
    if (!departmentId) continue;

    await prisma.jobOpening.create({
      data: {
        title: job.title,
        position: job.position,
        location: job.location,
        specialization: job.specialization,
        openPositions: job.openPositions,
        deadline: new Date(job.deadline),
        description: job.description,
        requirements: JSON.stringify(job.qualifications), // Mapped to qualifications in your interface
        status: "PUBLISHED",
        departmentId: departmentId,
        createdBy: admin.id,
      },
    });
  }

  console.log("🏁 Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
