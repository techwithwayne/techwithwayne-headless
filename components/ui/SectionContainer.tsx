type SectionContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export function SectionContainer({
  children,
  className = "",
}: SectionContainerProps) {
  return <div className={`mx-auto max-w-6xl ${className}`}>{children}</div>;
}
