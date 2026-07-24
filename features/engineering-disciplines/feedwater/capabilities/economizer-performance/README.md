# Economizer Performance

## Purpose

Economizer Performance Index for flue gas heat recovery.

## Engineering Formula

```
EPI = economizer effectiveness × thermal contribution factor
```

## Engineering Meaning

Quantifies heat recovery from flue gas to feedwater.

## Variables

Economizer Inlet/Outlet Temperature, Economizer Effectiveness, Feedwater Temperature

## Thresholds

Excellent ≥90, Healthy ≥85, Attention ≥80, Warning ≥75, Critical <75

## Validation Rules

Simulation input must produce positive economizer index.

## Engineering References

ASME PTC 4 · Economizer Design Standards

## Common Failure Modes

Tube fouling, gas bypass, low flue gas temperature differential

## Business Impact

Fuel waste, increased stack loss

## Related Signals

economizer-performance-low, heat-recovery-loss

## Related Capabilities

feedwater-temperature, feedwater-performance

## Future Extensions

Stack loss cross-correlation
