"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"adolescente" | "padre">("adolescente");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
          role,
        },
      },
    });

    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
      return;
    }

    if (data.user) {
      router.push("/dashboard");
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Left panel - Visual */}
      <div className="hidden lg:flex lg:w-1/2 lg:items-center lg:justify-center bg-gradient-to-br from-primary-400 via-primary-500 to-primary-700">
        <div className="max-w-md px-12 text-center">
          <h2 className="text-4xl font-extrabold text-white">
            ¿Qué tan lejos quieres llegar?
          </h2>
          <p className="mt-4 text-lg text-white/80">
            3 días gratis para descubrir todo lo que puedes lograr.
            Sin tarjeta de crédito.
          </p>
        </div>
      </div>

      {/* Right panel - Form */}
      <div className="flex w-full flex-col justify-center px-8 sm:px-16 lg:w-1/2 lg:px-24">
        <div className="mx-auto w-full max-w-md">
          <Link href="/" className="mb-10 inline-block text-2xl font-bold text-primary-500">
            Teen Academy
          </Link>

          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Crea tu cuenta
          </h1>
          <p className="mt-2 text-muted-foreground">
            Empieza tu prueba gratuita de 3 días.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {error && (
              <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Role selector */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Soy...
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("adolescente")}
                  className={`rounded-xl border-2 px-4 py-3 text-sm font-medium transition-all ${
                    role === "adolescente"
                      ? "border-primary-500 bg-primary-50 text-primary-700"
                      : "border-border text-muted-foreground hover:border-primary-200"
                  }`}
                >
                  Adolescente
                </button>
                <button
                  type="button"
                  onClick={() => setRole("padre")}
                  className={`rounded-xl border-2 px-4 py-3 text-sm font-medium transition-all ${
                    role === "padre"
                      ? "border-primary-500 bg-primary-50 text-primary-700"
                      : "border-border text-muted-foreground hover:border-primary-200"
                  }`}
                >
                  Padre / Tutor
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="firstName" className="mb-1.5 block text-sm font-medium text-foreground">
                  Nombre
                </label>
                <input
                  id="firstName"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="mb-1.5 block text-sm font-medium text-foreground">
                  Apellido
                </label>
                <input
                  id="lastName"
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
                  placeholder="Tu apellido"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
                placeholder="tu@email.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-foreground">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
                placeholder="Mínimo 6 caracteres"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-primary-500 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-600 disabled:opacity-50"
            >
              {loading ? "Creando cuenta..." : "Crear cuenta gratis"}
            </button>

            <p className="text-center text-xs text-muted-foreground">
              Al crear tu cuenta aceptas nuestros términos y condiciones.
            </p>
          </form>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            ¿Ya tienes cuenta?{" "}
            <Link href="/login" className="font-semibold text-primary-500 hover:text-primary-600">
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
