type SectionHeadingProps = {
  children: string;
  size?: "standard" | "large";
  className?: string;
};

export function SectionHeading({
  children,
  size = "standard",
  className = "",
}: SectionHeadingProps) {
  const sizes = {
    standard: "text-3xl md:text-5xl",
    large: "text-4xl md:text-6xl",
  };

  return (
    <h2
      className={`font-semibold tracking-[-0.03em] ${sizes[size]} ${className}`}
    >
      {children}
    </h2>
  );
}
