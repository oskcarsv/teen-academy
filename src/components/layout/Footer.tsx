import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-secondary-800 bg-secondary-900">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="font-display text-lg font-extrabold text-white tracking-tight">
              Teen<span className="text-accent-400">Academy</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-secondary-400">
              Transformamos adolescentes en líderes del mañana. Habilidades
              reales, tecnología AI y un camino claro hacia tu mejor versión.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-secondary-500">
              Plataforma
            </h4>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href="#cursos" className="text-sm text-secondary-400 transition-colors hover:text-white">
                  Cursos
                </a>
              </li>
              <li>
                <Link href="/register" className="text-sm text-secondary-400 transition-colors hover:text-white">
                  Crear cuenta
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-sm text-secondary-400 transition-colors hover:text-white">
                  Iniciar sesión
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-secondary-500">
              Contacto
            </h4>
            <ul className="mt-4 space-y-2.5">
              <li className="text-sm text-secondary-400">info@teenacademy.io</li>
              <li className="text-sm text-secondary-400">(502) 3929-1317</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-secondary-800 pt-6 text-center text-xs text-secondary-600">
          © {new Date().getFullYear()} Teen Academy. Todos los derechos
          reservados.
        </div>
      </div>
    </footer>
  );
}
