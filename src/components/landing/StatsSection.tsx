const stats = [
  { value: "500+", label: "Estudiantes activos" },
  { value: "12", label: "Cursos disponibles" },
  { value: "95%", label: "Tasa de finalización" },
  { value: "4.9", label: "Calificación promedio" },
];

export default function StatsSection() {
  return (
    <section className="border-b border-secondary-100 bg-white py-14">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-5 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
