import Link from "next/link";

export default function CTASection() {
  return (
    <section className="bg-secondary-900 py-24">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          ¿Qué tan lejos quieres llegar?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base text-secondary-400">
          3 días gratis. Sin compromisos. Sin tarjeta. Solo tú decidiendo
          apostar por ti.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/register"
            className="w-full rounded-lg bg-primary-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-600 sm:w-auto"
          >
            Empieza gratis ahora
          </Link>
          <Link
            href="/login"
            className="w-full rounded-lg border border-secondary-600 px-6 py-3 text-sm font-semibold text-secondary-300 transition-colors hover:border-secondary-400 hover:text-white sm:w-auto"
          >
            Ya tengo cuenta
          </Link>
        </div>
      </div>
    </section>
  );
}
