export interface Pathway {
  name: string;
  slug: string;
  steps: string[];
  related_courses: string[];  /* Course slugs */
  cta_label: string;
}

export interface Course {
  name: string;
  slug: string;
  features: string[];
  stat_highlight: string | null;
  related_pathways: string[];  /* Pathway slugs */
  cta_label: string;
}

export interface TeamMember {
  name: string;
  role: string | null;  /* null = pending, render name-only */
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  route: string;  /* e.g. "Lagos → Manchester" */
}

export interface Stat {
  value: string;
  label: string;
}

export interface Event {
  title: string;
  date: string;          /* ISO 8601 */
  format: string;        /* e.g. "Online Webinar" */
  description: string;
}

export interface CrossLink {
  pathway_slug: string;
  course_slugs: string[];
}
