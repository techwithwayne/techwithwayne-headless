type PageShellProps = {
  children: React.ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return (
    <main className="min-h-screen bg-[#f7f1e8] text-[#171310]">
      {children}
    </main>
  );
}
