"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VariableBadge } from "@/features/engineering-variable-registry/components/variable-badge";
import {
  COLLECTION_FREQUENCY_LABELS,
  COLLECTION_METHOD_LABELS,
  DATA_TYPE_LABELS,
  DEPENDENCY_DOMAIN_LABELS,
  RESPONSIBLE_ROLE_LABELS,
  SAMPLING_STRATEGY_LABELS,
  SOURCE_LABELS,
} from "@/features/engineering-variable-registry/constants";
import type { EngineeringVariableDetailView } from "@/features/engineering-variable-registry/types";

type VariableDetailProps = {
  variable: EngineeringVariableDetailView;
  canManage?: boolean;
  onArchive?: () => void;
  onRestore?: () => void;
  onClone?: () => void;
};

export function VariableDetail({
  variable,
  canManage = false,
  onArchive,
  onRestore,
  onClone,
}: VariableDetailProps) {
  const dependencyEntries = Object.entries(variable.dependencies).filter(
    ([, ids]) => ids.length > 0
  );

  return (
    <div className="space-y-6">
      <Card className="rounded-2xl border-border/60 shadow-sm">
        <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
          <div>
            <CardTitle className="text-xl">{variable.name}</CardTitle>
            <p className="font-mono text-sm text-muted-foreground">{variable.code}</p>
          </div>
          <VariableBadge category={variable.category} />
        </CardHeader>
        <CardContent className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Description" value={variable.description || "—"} />
          <Field label="Plant" value={variable.plantName} />
          <Field label="Equipment" value={`${variable.equipmentName} (${variable.equipmentTag})`} />
          <Field label="Sub Category" value={variable.subCategory} />
          <Field label="Discipline" value={variable.discipline} />
          <Field label="Unit" value={variable.unit} />
          <Field label="Data Type" value={DATA_TYPE_LABELS[variable.dataType]} />
          <Field label="Source" value={SOURCE_LABELS[variable.source]} />
          <Field label="Formula" value={variable.formula ?? "—"} />
          <Field label="Target" value={formatLimit(variable.limits.target)} />
          <Field label="Alarm Low / High" value={`${formatLimit(variable.limits.alarmLow)} / ${formatLimit(variable.limits.alarmHigh)}`} />
          <Field label="Sampling" value={`${variable.samplingIntervalSeconds}s`} />
          <Field label="Editable" value={variable.editable ? "Yes" : "No"} />
          <Field label="Required" value={variable.required ? "Yes" : "No"} />
          <Field label="Status" value={variable.status} />
        </CardContent>
      </Card>

      {dependencyEntries.length > 0 ? (
        <Card className="rounded-xl border-border/60">
          <CardHeader>
            <CardTitle className="text-sm">Dependencies</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {dependencyEntries.map(([domain, ids]) => (
              <div key={domain}>
                <p className="mb-1 text-xs font-medium uppercase text-muted-foreground">
                  {DEPENDENCY_DOMAIN_LABELS[domain as keyof typeof DEPENDENCY_DOMAIN_LABELS] ?? domain}
                </p>
                <div className="flex flex-wrap gap-1">
                  {ids.map((id) => (
                    <span key={id} className="rounded bg-muted px-2 py-0.5 font-mono text-xs">
                      {id}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : null}

      <Card className="rounded-xl border-border/60">
        <CardHeader>
          <CardTitle className="text-sm">Collection Strategy</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
          <Field
            label="Method"
            value={COLLECTION_METHOD_LABELS[variable.collectionStrategy.collectionMethod]}
          />
          <Field
            label="Frequency"
            value={COLLECTION_FREQUENCY_LABELS[variable.collectionStrategy.collectionFrequency]}
          />
          <Field
            label="Sampling"
            value={SAMPLING_STRATEGY_LABELS[variable.collectionStrategy.samplingStrategy]}
          />
          <Field
            label="Responsible Role"
            value={RESPONSIBLE_ROLE_LABELS[variable.collectionStrategy.responsibleRole]}
          />
          <Field
            label="Est. Collection"
            value={`${variable.collectionStrategy.estimatedCollectionMinutes} min`}
          />
          <Field
            label="Display Order"
            value={String(variable.collectionStrategy.displayOrder)}
          />
        </CardContent>
      </Card>

      {canManage ? (
        <div className="flex gap-2">
          {onClone ? (
            <Button type="button" variant="secondary" onClick={onClone}>
              Clone
            </Button>
          ) : null}
          {variable.status === "archived" ? (
            <Button type="button" variant="outline" onClick={onRestore}>
              Restore
            </Button>
          ) : (
            <Button type="button" variant="outline" onClick={onArchive}>
              Archive
            </Button>
          )}
        </div>
      ) : null}
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted/30 px-3 py-2">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}

function formatLimit(value: number | null): string {
  return value === null ? "—" : String(value);
}
