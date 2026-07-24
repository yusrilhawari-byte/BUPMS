import { Factory } from "lucide-react";

import { SectionCard } from "@/components/ui/section-card";

type BoilerImageCardProps = {
  boilerName: string;
};

export function BoilerImageCard({ boilerName }: BoilerImageCardProps) {
  return (
    <SectionCard title="Boiler Image" description="Equipment visual reference">
      <div className="flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border/80 bg-muted/20">
        <div className="flex size-20 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
          <Factory className="size-10 text-primary" strokeWidth={1.25} />
        </div>
        <p className="text-sm font-medium">{boilerName}</p>
        <p className="text-xs text-muted-foreground">
          Image placeholder — future replacement with equipment photo
        </p>
      </div>
    </SectionCard>
  );
}
