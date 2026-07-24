# Steam Pressure

## Purpose
Steam Pressure Stability Index.

## Engineering Formula
```
PSI = 100 - pressure deviation coefficient
```

## Engineering Meaning
Detects pressure control instability.

## Variables
Steam Pressure, Boiler Pressure, Steam Header Pressure

## Thresholds
Excellent ≥95, Healthy ≥90

## Validation Rules
Positive stability index required.

## Engineering References
ASME PTC 6

## Common Failure Modes
Control valve hunting, header restriction

## Business Impact
Process control degradation

## Related Signals
steam-pressure-low

## Related Capabilities
steam-header, steam-distribution

## Future Extensions
Pressure oscillation detection
