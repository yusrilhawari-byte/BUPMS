"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { InputField } from "@/components/ui/input-field";
import { InspectionStatusBadge } from "@/features/production-logsheet/components/inspection-status-badge";
import type { InspectionMissionItem } from "@/features/production-logsheet/types";

type InspectionItemCardProps = {
  item: InspectionMissionItem;
  onSubmit: (value: string | number | boolean | null) => void;
  onSkip: (reason: string) => void;
  disabled?: boolean;
};

export function InspectionItemCard({
  item,
  onSubmit,
  onSkip,
  disabled,
}: InspectionItemCardProps) {
  const [value, setValue] = useState(
    item.currentValue !== null ? String(item.currentValue) : ""
  );
  const [skipReason, setSkipReason] = useState("");
  const [showSkip, setShowSkip] = useState(false);

  const isDone = item.status === "completed" || item.status === "skipped";

  return (
    <Card
      className={`rounded-xl border-border/60 ${
        item.status === "overdue" ? "ring-1 ring-rose-200" : ""
      }`}
    >
      <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
        <div>
          <CardTitle className="text-sm font-medium">{item.variableName}</CardTitle>
          <p className="font-mono text-xs text-muted-foreground">{item.variableCode}</p>
        </div>
        <InspectionStatusBadge status={item.status} />
      </CardHeader>
      <CardContent className="space-y-2 text-xs">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <Meta label="Method" value={item.collectionMethod} />
          <Meta label="Frequency" value={item.collectionFrequency} />
          <Meta label="Sampling" value={item.samplingStrategy} />
          <Meta label="Target" value={item.target !== null ? `${item.target} ${item.unit}` : "—"} />
          <Meta label="Source" value={item.source.toUpperCase()} />
          <Meta label="Evidence" value={item.evidenceRequired ? "Required" : "—"} />
        </div>
        {item.validationMessage ? (
          <p className="rounded bg-amber-50 px-2 py-1 text-amber-800">{item.validationMessage}</p>
        ) : null}
        {!isDone && item.editable ? (
          <InputField
            id={`value-${item.id}`}
            label={`Value (${item.unit})`}
            placeholder={item.required ? "Required" : "Optional"}
            value={value}
            onChange={setValue}
          />
        ) : isDone ? (
          <p className="text-sm">
            Value: <span className="font-medium">{String(item.currentValue ?? "—")}</span>
            {item.unit ? ` ${item.unit}` : ""}
          </p>
        ) : (
          <p className="text-muted-foreground">Read-only — automatic collection</p>
        )}
        {showSkip && !isDone && !item.required ? (
          <InputField
            id={`skip-${item.id}`}
            label="Skip Reason"
            value={skipReason}
            onChange={setSkipReason}
          />
        ) : null}
      </CardContent>
      {!isDone ? (
        <CardFooter className="flex flex-wrap gap-2">
          {item.editable ? (
            <Button
              size="sm"
              disabled={disabled}
              onClick={() => {
                const parsed =
                  item.dataType === "number" || item.dataType === "percentage"
                    ? value === ""
                      ? null
                      : Number(value)
                    : value;
                onSubmit(parsed);
              }}
            >
              Submit
            </Button>
          ) : (
            <Button size="sm" variant="secondary" disabled={disabled} onClick={() => onSubmit(null)}>
              Mark Collected
            </Button>
          )}
          {!item.required ? (
            <>
              <Button
                size="sm"
                variant="outline"
                disabled={disabled}
                onClick={() => setShowSkip((v) => !v)}
              >
                Skip
              </Button>
              {showSkip ? (
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={disabled || !skipReason.trim()}
                  onClick={() => onSkip(skipReason)}
                >
                  Confirm Skip
                </Button>
              ) : null}
            </>
          ) : null}
        </CardFooter>
      ) : null}
    </Card>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
