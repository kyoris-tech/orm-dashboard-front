import { HOW_IT_WORKS_STEPS } from '../content';

export function HowItWorksSection() {
  return (
    <div className="flex flex-col items-center gap-16 w-full max-w-6xl mx-auto">
      <div className="flex flex-col items-center gap-3 text-center max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-bold">Como funciona</h2>
        <p className="text-white/60">Da publicação da vaga à contratação em quatro passos, sem sair da plataforma.</p>
      </div>

      <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {HOW_IT_WORKS_STEPS.map((step, index) => (
          <li key={step.title} className="relative flex flex-col gap-4 rounded-3xl border border-white/15 bg-white/[0.03] p-6 text-left">
            <span className="absolute top-5 right-6 text-5xl font-bold text-white/10">{index + 1}</span>
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">
              <step.icon size={24} />
            </span>
            <h3 className="text-xl font-bold text-white">{step.title}</h3>
            <p className="text-sm text-white/60 leading-relaxed">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
