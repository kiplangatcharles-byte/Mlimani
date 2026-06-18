interface StepListProps {
  steps: string[];
  className?: string;
}

export default function StepList({ steps, className = "" }: StepListProps) {
  return (
    <ol className={`space-y-3 ${className}`}>
      {steps.map((step, index) => (
        <li key={step} className="flex items-start gap-4">
          <span className="flex-shrink-0 w-7 h-7 rounded-full bg-sky-light text-ink text-xs font-bold flex items-center justify-center mt-0.5">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-copy leading-relaxed pt-1">{step}</span>
        </li>
      ))}
    </ol>
  );
}
