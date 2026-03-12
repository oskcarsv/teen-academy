import Link from "next/link";

const courses = [
  {
    emoji: "🕐",
    title: "Administración del Tiempo",
    description:
      "Deja de procrastinar. Aprende a priorizar y a sacarle jugo a cada día.",
    tag: "Popular",
  },
  {
    emoji: "💪",
    title: "Hábitos y Valores",
    description:
      "Elimina lo que te frena y construye la disciplina que necesitas.",
  },
  {
    emoji: "🧭",
    title: "Pasión y Propósito",
    description:
      "¿No sabes qué quieres hacer con tu vida? Descúbrelo aquí.",
    tag: "Nuevo",
  },
  {
    emoji: "🧠",
    title: "Pensamiento Crítico",
    description:
      "Resuelve problemas como un pro con Design Thinking y retos reales.",
  },
  {
    emoji: "🚀",
    title: "Liderazgo",
    description: "Inspira, comunica e influye. Lidera con el ejemplo.",
  },
  {
    emoji: "💡",
    title: "Emprendimiento",
    description:
      "Transforma tus ideas en proyectos reales. Mentalidad de creador.",
  },
];

export default function CoursesSection() {
  return (
    <section id="cursos" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-14">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary-500">
            Cursos
          </p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Lo que la escuela no te enseña
          </h2>
          <p className="mt-3 max-w-lg text-base text-muted-foreground">
            Cada curso desarrolla una habilidad que vas a usar toda la vida.
            Módulos cortos, quizzes interactivos y un tutor AI que se adapta a
            ti.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <div
              key={course.title}
              className="group rounded-xl border border-secondary-200 bg-white p-6 transition-colors hover:border-secondary-300"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-3xl">{course.emoji}</span>
                {course.tag && (
                  <span className="rounded-full bg-secondary-100 px-2.5 py-0.5 text-[11px] font-semibold text-secondary-600">
                    {course.tag}
                  </span>
                )}
              </div>
              <h3 className="font-display text-lg font-bold text-foreground">
                {course.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {course.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/register"
            className="text-sm font-semibold text-primary-500 hover:text-primary-600"
          >
            Ver todos los cursos &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
