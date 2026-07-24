# Feedwater Temperature

## Purpose

Feedwater Thermal Index (FTI) at economizer outlet.

## Engineering Formula

```
FTI = economizer outlet feedwater temperature vs 110°C target
```

## Engineering Meaning

Feedwater temperature below target increases boiler fuel demand per ton steam.

## Variables

Feedwater Temperature, Economizer Outlet Temperature, Feedwater Flow

## Thresholds

Excellent ≥110°C, Healthy ≥105°C, Attention ≥102°C, Warning <102°C, Critical <98°C

## Validation Rules

Simulation input must produce temperature > 0.

## Engineering References

ASME PTC 4 · Economizer Outlet

## Common Failure Modes

Economizer fouling, low condensate return temperature, bypass flow

## Business Impact

Increased specific gas consumption per ton steam

## Related Signals

feedwater-temperature-low, heat-recovery-loss

## Related Capabilities

economizer-performance, condensate-return

## Future Extensions

Combustion cross-discipline fuel waste correlation
