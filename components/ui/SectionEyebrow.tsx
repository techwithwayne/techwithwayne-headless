type SectionEyebrowProps = {
  children: string;
  className?: string;
};

export function SectionEyebrow({ children, className = "" }: SectionEyebrowProps) {
  return (
    <p
      className={`mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#ff6c00] ${className}`}
    >
      {children}
    </p>
  );
}
