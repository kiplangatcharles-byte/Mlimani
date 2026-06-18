interface CardProps {
  children: React.ReactNode;
  className?: string;
  /** Use "elevated" for a shadow, "flat" for border-only (default) */
  variant?: "flat" | "elevated";
  as?: "div" | "article" | "li";
}

/*
 * Base card shell used by PathwayCard, CourseCard, and any other card
 * variant. Provides white background, stroke border, and rounded corners
 * from the brand token. Compose by passing children — don't extend by
 * adding pathway/course-specific props here.
 */
export default function Card({
  children,
  className = "",
  variant = "flat",
  as: Tag = "div",
}: CardProps) {
  const variantClasses =
    variant === "elevated"
      ? "shadow-md hover:shadow-lg transition-shadow duration-200"
      : "border border-stroke";

  return (
    <Tag
      className={`bg-white rounded-[0.75rem] p-6 ${variantClasses} ${className}`}
    >
      {children}
    </Tag>
  );
}
