import path from "path";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const rawUrl = process.env.DATABASE_URL;
if (!rawUrl) throw new Error("DATABASE_URL must be set");

const dbUrl = rawUrl.startsWith("file:")
  ? "file://" + path.resolve(process.cwd(), rawUrl.slice(5))
  : rawUrl;

const adapter = new PrismaLibSql({ url: dbUrl });
const prisma = new PrismaClient({ adapter });

async function main() {
  const existing = await prisma.testimonial.findFirst();
  if (existing) {
    console.log("Testimonial table already has rows — skipping.");
    return;
  }

  const row = await prisma.testimonial.create({
    data: {
      quote:
        "I went from finishing my exams to starting a role in the UK in under a year. Mlimani made every step feel manageable.",
      name: "Amara O.",
      role: "Registered Nurse",
      route: "Lagos → Manchester",
    },
  });

  console.log(`✅ Testimonial migrated: "${row.name}" (id: ${row.id})`);
}

main()
  .catch((e) => {
    console.error("Migration failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
