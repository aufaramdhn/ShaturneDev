import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  index: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      <div
        className={cn(
          "font-label flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-saturn-cyan",
          align === "center" && "justify-center",
        )}
      >
        <span className="h-px w-8 bg-saturn-cyan" />
        <span>{index}</span>
        <span className="text-muted-gray">{"//"}</span>
        <span>{eyebrow}</span>
        {align === "center" && <span className="h-px w-8 bg-saturn-cyan" />}
      </div>
      <div className="space-y-4">
        <h2 className="font-display text-4xl font-semibold uppercase leading-tight tracking-[0.04em] text-star-white md:text-5xl">
          {title}
        </h2>
        {description ? (
          <p className="font-body text-base leading-7 text-muted-gray md:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
