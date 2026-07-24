# Condensate Return

## Purpose

Condensate Recovery Ratio (CRR) for steam system closure.

## Engineering Formula

```
CRR = (condensate return flow / steam production) × 100
```

## Engineering Meaning

Low condensate return increases makeup water and fuel demand.

## Variables

Condensate Return Flow, Condensate Return Temperature, Steam Production, Makeup Water Flow

## Thresholds

Excellent ≥90%, Healthy ≥85%, Attention ≥80%, Warning ≥75%, Critical <75%

## Validation Rules

Simulation input must produce positive recovery ratio.

## Engineering References

ISO 50001 · Steam System Best Practices

## Common Failure Modes

Steam trap failure, condensate line blockage, flash loss

## Business Impact

Steam loss, increased makeup water and chemical treatment

## Related Signals

condensate-return-low, steam-loss-risk, makeup-water-high

## Related Capabilities

makeup-water-ratio, feedwater-temperature

## Future Extensions

Steam trap health integration
