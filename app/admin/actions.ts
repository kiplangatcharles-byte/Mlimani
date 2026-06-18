"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export type FormState = {
  error?: string;
  success?: boolean;
};

// ── Create ────────────────────────────────────────────────────────────────────

export async function createEvent(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const title = (formData.get("title") as string)?.trim();
  const dateStr = (formData.get("date") as string)?.trim();
  const description = (formData.get("description") as string)?.trim();
  const link = (formData.get("link") as string)?.trim() || null;
  const countryCode = (formData.get("countryCode") as string)?.trim() || null;

  if (!title || !dateStr || !description) {
    return { error: "All fields are required." };
  }

  // datetime-local returns "YYYY-MM-DDTHH:MM" — treat as UTC
  const raw = dateStr.includes("T") ? dateStr : dateStr + "T00:00:00";
  const date = new Date(raw + ":00Z");
  if (isNaN(date.getTime())) {
    return { error: "Invalid date." };
  }

  const audience       = (formData.get("audience")       as string)?.trim() || null;
  const keyTakeaways   = (formData.get("keyTakeaways")   as string)?.trim() || null;
  const speakerName    = (formData.get("speakerName")    as string)?.trim() || null;
  const speakerTitle   = (formData.get("speakerTitle")   as string)?.trim() || null;
  const speakerPhotoUrl = (formData.get("speakerPhotoUrl") as string)?.trim() || null;
  const speakerBio     = (formData.get("speakerBio")     as string)?.trim() || null;

  await prisma.event.create({ data: { title, date: date.toISOString(), description, link, countryCode, audience, keyTakeaways, speakerName, speakerTitle, speakerPhotoUrl, speakerBio } });
  revalidatePath("/admin");
  revalidatePath("/webinars");
  return { success: true };
}

// ── Update ────────────────────────────────────────────────────────────────────

export async function updateEvent(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const id = (formData.get("id") as string)?.trim();
  const title = (formData.get("title") as string)?.trim();
  const dateStr = (formData.get("date") as string)?.trim();
  const description = (formData.get("description") as string)?.trim();
  const link = (formData.get("link") as string)?.trim() || null;
  const countryCode = (formData.get("countryCode") as string)?.trim() || null;

  if (!id || !title || !dateStr || !description) {
    return { error: "All fields are required." };
  }

  const raw = dateStr.includes("T") ? dateStr : dateStr + "T00:00:00";
  const date = new Date(raw + ":00Z");
  if (isNaN(date.getTime())) {
    return { error: "Invalid date." };
  }

  const audience       = (formData.get("audience")       as string)?.trim() || null;
  const keyTakeaways   = (formData.get("keyTakeaways")   as string)?.trim() || null;
  const speakerName    = (formData.get("speakerName")    as string)?.trim() || null;
  const speakerTitle   = (formData.get("speakerTitle")   as string)?.trim() || null;
  const speakerPhotoUrl = (formData.get("speakerPhotoUrl") as string)?.trim() || null;
  const speakerBio     = (formData.get("speakerBio")     as string)?.trim() || null;

  await prisma.event.update({ where: { id }, data: { title, date: date.toISOString(), description, link, countryCode, audience, keyTakeaways, speakerName, speakerTitle, speakerPhotoUrl, speakerBio } });
  revalidatePath("/admin");
  revalidatePath("/webinars");
  return { success: true };
}

// ── Delete ────────────────────────────────────────────────────────────────────

export async function deleteEvent(id: string): Promise<void> {
  await prisma.event.delete({ where: { id } });
  revalidatePath("/admin");
  revalidatePath("/webinars");
}

// ═══════════════════════════════════════════════════════════════════════════════
// Jobs
// ═══════════════════════════════════════════════════════════════════════════════

export async function createJob(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const title                = (formData.get("title")          as string)?.trim();
  const location             = (formData.get("location")       as string)?.trim();
  const employmentType       = (formData.get("employmentType") as string)?.trim();
  const pay                  = (formData.get("pay")            as string)?.trim();
  const registrationRequired = formData.get("registrationRequired") === "on";
  const visaSponsorship      = formData.get("visaSponsorship")      === "on";
  const department           = (formData.get("department")     as string)?.trim() || null;
  const industry             = (formData.get("industry")       as string)?.trim() || null;
  const experienceLevel      = (formData.get("experienceLevel") as string)?.trim() || null;
  const workModel            = (formData.get("workModel")      as string)?.trim() || null;
  const description          = (formData.get("description")    as string)?.trim();
  const link                 = (formData.get("link")           as string)?.trim() || null;

  if (!title || !location || !employmentType || !pay || !description) {
    return { error: "Title, location, employment type, pay, and description are required." };
  }

  // Auto-generate a human-readable reference code: JOB-YYYYMM-NNN
  const now = new Date();
  const ym = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}`;
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const count = await prisma.job.count({ where: { createdAt: { gte: startOfMonth } } });
  const jobRef = `JOB-${ym}-${String(count + 1).padStart(3, "0")}`;

  await prisma.job.create({
    data: { jobRef, title, location, employmentType, pay, registrationRequired, visaSponsorship, department, industry, experienceLevel, workModel, description, link },
  });
  revalidatePath("/admin");
  revalidatePath("/jobs");
  return { success: true };
}

export async function updateJob(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const id                   = (formData.get("id")             as string)?.trim();
  const title                = (formData.get("title")          as string)?.trim();
  const location             = (formData.get("location")       as string)?.trim();
  const employmentType       = (formData.get("employmentType") as string)?.trim();
  const pay                  = (formData.get("pay")            as string)?.trim();
  const registrationRequired = formData.get("registrationRequired") === "on";
  const visaSponsorship      = formData.get("visaSponsorship")      === "on";
  const department           = (formData.get("department")     as string)?.trim() || null;
  const industry             = (formData.get("industry")       as string)?.trim() || null;
  const experienceLevel      = (formData.get("experienceLevel") as string)?.trim() || null;
  const workModel            = (formData.get("workModel")      as string)?.trim() || null;
  const description          = (formData.get("description")    as string)?.trim();
  const link                 = (formData.get("link")           as string)?.trim() || null;

  if (!id || !title || !location || !employmentType || !pay || !description) {
    return { error: "Title, location, employment type, pay, and description are required." };
  }

  await prisma.job.update({
    where: { id },
    data: { title, location, employmentType, pay, registrationRequired, visaSponsorship, department, industry, experienceLevel, workModel, description, link },
  });
  revalidatePath("/admin");
  revalidatePath("/jobs");
  return { success: true };
}

export async function deleteJob(id: string): Promise<void> {
  await prisma.job.delete({ where: { id } });
  revalidatePath("/admin");
  revalidatePath("/jobs");
}

// ═══════════════════════════════════════════════════════════════════════════════
// Testimonials
// ═══════════════════════════════════════════════════════════════════════════════

export async function createTestimonial(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const quote    = (formData.get("quote")    as string)?.trim();
  const name     = (formData.get("name")     as string)?.trim();
  const role     = (formData.get("role")     as string)?.trim();
  const route    = (formData.get("route")    as string)?.trim();
  const photoUrl = (formData.get("photoUrl") as string)?.trim() || null;

  if (!quote || !name || !role || !route) {
    return { error: "Quote, name, role, and route are required." };
  }

  await prisma.testimonial.create({ data: { quote, name, role, route, photoUrl } });
  revalidatePath("/admin");
  revalidatePath("/");
  return { success: true };
}

export async function updateTestimonial(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const id       = (formData.get("id")       as string)?.trim();
  const quote    = (formData.get("quote")    as string)?.trim();
  const name     = (formData.get("name")     as string)?.trim();
  const role     = (formData.get("role")     as string)?.trim();
  const route    = (formData.get("route")    as string)?.trim();
  const photoUrl = (formData.get("photoUrl") as string)?.trim() || null;

  if (!id || !quote || !name || !role || !route) {
    return { error: "Quote, name, role, and route are required." };
  }

  await prisma.testimonial.update({ where: { id }, data: { quote, name, role, route, photoUrl } });
  revalidatePath("/admin");
  revalidatePath("/");
  return { success: true };
}

export async function deleteTestimonial(id: string): Promise<void> {
  await prisma.testimonial.delete({ where: { id } });
  revalidatePath("/admin");
  revalidatePath("/");
}
