type InfoCardProps = {
  title: string;
  body: string;
};

export function InfoCard({ title, body }: InfoCardProps) {
  return (
    <article className="rounded-3xl border border-[#e4d8c8] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <h3 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h3>

      <p className="mt-4 leading-7 text-[#4c4238]">{body}</p>
    </article>
  );
}
