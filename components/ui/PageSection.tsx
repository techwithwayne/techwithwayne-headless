type PageSectionProps = {
  children: React.ReactNode;
  className?: string;
};

export function PageSection({ children, className = "" }: PageSectionProps) {
  return <section className={`px-6 py-20 ${className}`}>{children}</section>;
}
