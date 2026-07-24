# Deaerator Performance

## Purpose

Deaerator Performance Index for oxygen removal and feedwater conditioning.

## Engineering Formula

```
DPI = f(deaerator temperature, pressure, tank level)
```

## Engineering Meaning

Confirms adequate deaeration before feedwater enters economizer.

## Variables

Deaerator Temperature, Deaerator Pressure, Feedwater Tank Level

## Thresholds

Excellent ≥92, Healthy ≥88, Attention ≥82, Warning ≥75, Critical <75

## Validation Rules

Simulation input must produce positive deaerator index.

## Engineering References

ASME Section VIII · EPRI Deaerator Guidelines

## Common Failure Modes

Spray valve fouling, steam supply loss, level control failure

## Business Impact

Oxygen corrosion, boiler water chemistry degradation

## Related Signals

deaerator-performance-low, feedwater-conditioning-risk

## Related Capabilities

feedwater-temperature, makeup-water-ratio

## Future Extensions

Dissolved oxygen sensor integration
