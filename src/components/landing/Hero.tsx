import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-secondary-900 pt-24 pb-16 sm:pt-32 sm:pb-24 lg:min-h-[92vh] lg:flex lg:items-center lg:pb-0 lg:pt-0">
      <div className="mx-auto w-full max-w-6xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — copy */}
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent-500/30 bg-accent-500/10 px-3.5 py-1.5 text-xs font-semibold text-accent-400">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
              Prueba gratis 3 días
            </span>

            <h1 className="font-display text-[2.5rem] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Las habilidades
              <br />
              que la escuela{" "}
              <span className="relative">
                <span className="relative z-10 text-accent-400">no te enseña</span>
                <span className="absolute bottom-1 left-0 -z-0 h-3 w-full bg-accent-400/20 sm:bottom-2 sm:h-4" />
              </span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-secondary-400 sm:text-lg">
              Liderazgo, pensamiento crítico, emprendimiento y más. Cursos
              interactivos con un tutor AI que se adapta a tu ritmo.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="rounded-lg bg-primary-500 px-7 py-3.5 text-center text-sm font-bold text-white transition-colors hover:bg-primary-600"
              >
                Empieza gratis ahora
              </Link>
              <a
                href="#como-funciona"
                className="rounded-lg border border-secondary-600 px-7 py-3.5 text-center text-sm font-semibold text-secondary-300 transition-colors hover:border-secondary-400 hover:text-white"
              >
                Cómo funciona
              </a>
            </div>

            {/* Social proof */}
            <div className="mt-10 flex items-center gap-3">
              <div className="flex -space-x-2">
                {["🧑‍🎓", "👩‍💻", "🧑‍🚀", "👨‍🎨"].map((emoji, i) => (
                  <span
                    key={i}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-secondary-900 bg-secondary-700 text-sm"
                  >
                    {emoji}
                  </span>
                ))}
              </div>
              <p className="text-sm text-secondary-400">
                <span className="font-semibold text-white">500+</span>{" "}
                estudiantes ya están aprendiendo
              </p>
            </div>
          </div>

          {/* Right — platform preview mockup */}
          <div className="relative hidden lg:block">
            {/* Main card — course preview */}
            <div className="rounded-xl border border-secondary-700 bg-secondary-800 p-6 shadow-2xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-500/20 text-xl">
                  🧠
                </span>
                <div>
                  <p className="text-sm font-bold text-white">Pensamiento Crítico</p>
                  <p className="text-xs text-secondary-500">Módulo 3 de 8</p>
                </div>
                <span className="ml-auto rounded-full bg-accent-500/15 px-2.5 py-1 text-[10px] font-semibold text-accent-400">
                  En progreso
                </span>
              </div>

              {/* Progress bar */}
              <div className="mb-6 h-1.5 w-full rounded-full bg-secondary-700">
                <div className="h-1.5 w-[38%] rounded-full bg-accent-400" />
              </div>

              {/* AI chat preview */}
              <div className="space-y-3">
                <div className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-500/20 text-xs">
                    🤖
                  </span>
                  <div className="rounded-lg rounded-tl-none bg-secondary-700 px-4 py-2.5">
                    <p className="text-xs leading-relaxed text-secondary-300">
                      Buen trabajo en el quiz anterior. Ahora vamos con un reto:
                      ¿qué harías si tu equipo no está de acuerdo con tu idea?
                    </p>
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <div className="rounded-lg rounded-tr-none bg-primary-500/15 px-4 py-2.5">
                    <p className="text-xs leading-relaxed text-primary-300">
                      Escucharía sus razones y buscaría puntos en común...
                    </p>
                  </div>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary-700 text-xs">
                    😎
                  </span>
                </div>
              </div>

              {/* Action bar */}
              <div className="mt-5 flex items-center gap-2 border-t border-secondary-700 pt-4">
                <div className="h-8 flex-1 rounded-lg bg-secondary-700" />
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500 text-xs text-white">
                  ↑
                </span>
              </div>
            </div>

            {/* Floating badge — top right */}
            <div className="absolute -right-4 -top-4 rounded-lg border border-secondary-700 bg-secondary-800 px-4 py-3 shadow-xl">
              <p className="text-xs text-secondary-500">Racha</p>
              <p className="font-display text-xl font-extrabold text-accent-400">
                7 días 🔥
              </p>
            </div>

            {/* Floating badge — bottom left */}
            <div className="absolute -bottom-3 -left-4 rounded-lg border border-secondary-700 bg-secondary-800 px-4 py-3 shadow-xl">
              <p className="text-xs text-secondary-500">Último logro</p>
              <p className="text-sm font-bold text-white">
                Quiz perfecto ⭐
              </p>
            </div>
          </div>
        </div>

        {/* Topic pills */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-2 border-t border-secondary-800 pt-10 lg:mt-0 lg:pt-8">
          {[
            "Liderazgo",
            "Emprendimiento",
            "Pensamiento Crítico",
            "Hábitos",
            "Comunicación",
            "Administración del Tiempo",
          ].map((topic) => (
            <span
              key={topic}
              className="rounded-full border border-secondary-700 px-3.5 py-1.5 text-xs text-secondary-400"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
