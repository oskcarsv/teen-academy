import Card, { CardIcon } from "@/components/ui/Card";

type CourseCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  tag?: string;
};

export default function CourseCard({ icon, title, description, tag }: CourseCardProps) {
  return (
    <Card className="group relative overflow-hidden">
      {tag && (
        <span className="absolute right-4 top-4 rounded-full bg-accent-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-700">
          {tag}
        </span>
      )}
      <CardIcon>{icon}</CardIcon>
      <h3 className="mb-3 text-lg font-bold text-card-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
    </Card>
  );
}
