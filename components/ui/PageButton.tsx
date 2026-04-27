type PageButtonProps = {
  href: string;
  children: string;
  variant?: "dark" | "orange" | "outline";
};

export function PageButton({
  href,
  children,
  variant = "dark",
}: PageButtonProps) {
  const styles = {
    dark: "bg-[#171310] text-white hover:bg-[#ff6c00]",
    orange: "bg-[#ff6c00] text-white hover:bg-[#171310]",
    outline:
      "border border-[#d8c8b5] text-[#171310] hover:border-[#ff6c00] hover:text-[#ff6c00]",
  };

  return (
    <a
      href={href}
      className={`inline-flex rounded-full px-7 py-4 text-sm font-semibold transition ${styles[variant]}`}
    >
      {children}
    </a>
  );
}
