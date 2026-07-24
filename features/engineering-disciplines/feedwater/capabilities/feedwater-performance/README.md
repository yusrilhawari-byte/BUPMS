# Feedwater Performance

## Purpose

Composite Feedwater Performance Index (FPI) across thermal, hydraulic, and recovery subsystems.

## Engineering Formula

```
FPI = weighted(thermal × 0.30 + condensate recovery × 0.35 + economizer effectiveness × 0.35)
```

## Engineering Meaning

Single index representing overall feedwater path health from makeup to boiler entry.

## Variables

Feedwater Temperature, Condensate Return Flow, Steam Production, Economizer Effectiveness

## Thresholds

Excellent ≥90, Healthy ≥80, Attention ≥70, Warning ≥60, Critical <60

## Validation Rules

Simulation input must produce positive performance index.

## Engineering References

ASME PTC 4 · ISO 50001

## Common Failure Modes

Low economizer recovery, condensate loss, pump delivery degradation

## Business Impact

Fuel and water cost increase, boiler thermal stress

## Related Signals

feedwater-flow-low, feedwater-healthy, feedwater-warning

## Related Capabilities

feedwater-temperature, economizer-performance, condensate-return

## Future Extensions

Historian integration, real-time FPI trending
