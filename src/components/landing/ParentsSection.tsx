import Link from "next/link";

const benefits = [
  {
    emoji: "📊",
    title: "Dashboard de progreso",
    description:
      "Ve en tiempo real cómo avanza tu hijo en cada curso y módulo.",
  },
  {
    emoji: "🛡️",
    title: "Contenido curado y seguro",
    description:
      "Todo diseñado específicamente para adolescentes. Sin contenido inapropiado.",
  },
  {
    emoji: "🎯",
    title: "Habilidades para la vida",
    description:
      "No es otra materia escolar. Son herramientas reales que van a usar siempre.",
  },
];

export default function ParentsSection() {
  return (
    <section id="padres" className="bg-secondary-50 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Left */}
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-accent-600">
              Para padres y tutores
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              La mejor inversión para su futuro.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              Dale a tu hijo las herramientas que la escuela no le da. Tú puedes
              monitorear su progreso en tiempo real.
            </p>
            <Link
              href="/register"
              className="mt-8 inline-block rounded-lg bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
            >
              Registra a tu hijo
            </Link>
          </div>

          {/* Right */}
          <div className="space-y-4">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-xl border border-secondary-200 bg-white p-5"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-100 text-lg">
                    {benefit.emoji}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
