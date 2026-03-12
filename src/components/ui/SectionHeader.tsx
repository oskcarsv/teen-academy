import Badge from "./Badge";

type SectionHeaderProps = {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
};

export default function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
  dark = false,
}: SectionHeaderProps) {
  return (
    <div className={`mb-16 ${align === "center" ? "text-center" : ""}`}>
      {badge && (
        <Badge variant={dark ? "accent" : "accent"} className="mb-4">
          {badge}
        </Badge>
      )}
      <h2
        className={`text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl ${
          dark ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mx-auto mt-4 max-w-2xl text-lg ${
            dark ? "text-white/70" : "text-muted-foreground"
          } ${align === "center" ? "" : "mx-0"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
