type StepCardProps = {
  step: string;
  title: string;
  body: string;
};

export function StepCard({ step, title, body }: StepCardProps) {
  return (
    <article className="rounded-3xl bg-white/8 p-8">
      <p className="text-sm font-semibold text-[#ff6c00]">{step}</p>

      <h3 className="mt-4 text-2xl font-semibold">{title}</h3>

      <p className="mt-4 leading-7 text-white/75">{body}</p>
    </article>
  );
}
