export function StepLoop({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className="relative grid gap-8 md:grid-cols-5 md:gap-6">
      <span aria-hidden className="absolute left-[19px] top-5 h-[calc(100%-40px)] w-0.5 bg-jade/40 md:left-5 md:right-5 md:top-[19px] md:h-0.5 md:w-auto" />
      {steps.map((step, i) => (
        <li key={step.title} className="relative flex gap-5 md:block">
          <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-jade bg-white font-display text-sm font-semibold text-neelam-deep">
            {i + 1}
          </span>
          <div className="md:mt-5">
            <h3 className="font-display text-xl font-semibold tracking-tight text-ink">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
