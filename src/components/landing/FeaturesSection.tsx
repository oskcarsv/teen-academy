const features = [
  {
    number: "01",
    title: "Un tutor AI que se adapta a ti",
    description:
      "No es un bot genérico. Nuestro agente AI entiende tu nivel, tu ritmo y tu estilo. Te hace preguntas, te reta y te guía como un mentor real. Disponible 24/7.",
  },
  {
    number: "02",
    title: "Aprende haciendo, no leyendo",
    description:
      "Cada módulo tiene ejercicios prácticos, quizzes interactivos, retos de memoria y conversaciones con AI. Nada de solo leer texto aburrido.",
  },
  {
    number: "03",
    title: "15 minutos al día cambian todo",
    description:
      "Sin horarios fijos. Desde tu cel o compu, avanza cuando quieras. Módulos cortos diseñados para que no pierdas el ritmo.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="como-funciona" className="bg-secondary-900 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-start gap-14 lg:grid-cols-2">
          {/* Left */}
          <div className="lg:sticky lg:top-32">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-accent-400">
              Cómo funciona
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              No somos una escuela más.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-secondary-400">
              Somos el espacio donde descubres de lo que eres capaz. Tecnología +
              contenido real = resultados reales.
            </p>
          </div>

          {/* Right */}
          <div className="space-y-5">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="rounded-xl border border-secondary-700 bg-secondary-800 p-7"
              >
                <span className="mb-2 block text-xs font-bold text-accent-400">
                  {feature.number}
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
