# Steam Production

## Purpose
Steam Production Index (SPI) at design capacity.

## Engineering Formula
```
SPI = (steam production / design capacity) × load factor
```

## Engineering Meaning
Evaluates steam generation vs boiler load.

## Variables
Steam Production, Steam Flow, Boiler Load, Boiler Pressure

## Thresholds
Excellent ≥95, Healthy ≥90, Warning ≥85

## Validation Rules
Simulation must produce positive SPI.

## Engineering References
ASME PTC 6

## Common Failure Modes
Steam side restriction, valve limitation, load imbalance

## Business Impact
Production capacity loss

## Related Signals
steam-production-low, steam-capacity-limit

## Related Capabilities
steam-demand, steam-distribution

## Future Extensions
Historian real-time SPI
