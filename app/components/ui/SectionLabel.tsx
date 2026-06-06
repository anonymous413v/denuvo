interface SectionLabelProps {
  children: string;
  className?: string;
}

export default function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <span
      className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-primary-50 text-primary-600 border border-primary-100 mb-4 ${className}`}
    >
      {children}
    </span>
  );
}
