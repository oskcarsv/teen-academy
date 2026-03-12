type CardProps = {
  children: React.ReactNode;
  variant?: "default" | "glass" | "accent";
  hover?: boolean;
  className?: string;
};

const variants = {
  default: "border border-border bg-card",
  glass: "bg-white/10 backdrop-blur-sm border border-white/20",
  accent: "bg-accent-50 border border-accent-200",
};

export default function Card({
  children,
  variant = "default",
  hover = true,
  className = "",
}: CardProps) {
  return (
    <div
      className={`rounded-2xl p-8 ${variants[variant]} ${
        hover ? "transition-all duration-300 hover:shadow-lg hover:-translate-y-1" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

type CardIconProps = {
  children: React.ReactNode;
  variant?: "accent" | "primary" | "white";
};

const iconVariants = {
  accent: "bg-accent-100 text-accent-600 group-hover:bg-accent-500 group-hover:text-white",
  primary: "bg-primary-100 text-primary-600 group-hover:bg-primary-500 group-hover:text-white",
  white: "bg-white text-accent-600",
};

export function CardIcon({ children, variant = "accent" }: CardIconProps) {
  return (
    <div
      className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl transition-colors ${iconVariants[variant]}`}
    >
      {children}
    </div>
  );
}
