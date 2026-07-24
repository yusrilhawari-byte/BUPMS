# Feedwater Pump

## Purpose

Feedwater Pump Performance Index (PPI) for hydraulic delivery reliability.

## Engineering Formula

```
PPI = f(frequency, current, differential pressure)
```

## Engineering Meaning

Evaluates pump hydraulic efficiency and delivery capacity to the boiler.

## Variables

Pump Current, Pump Frequency, Pump RPM, Pump Differential Pressure, Pump Discharge Pressure

## Thresholds

Excellent ≥90, Healthy ≥84, Attention ≥78, Warning ≥70, Critical <70

## Validation Rules

Simulation input must produce positive pump performance index.

## Engineering References

HI 14.6 · ASME Section VIII

## Common Failure Modes

Pump fouling, cavitation, impeller wear, VFD instability

## Business Impact

Feedwater delivery risk, boiler trip on low flow

## Related Signals

pump-performance-low, pump-overload, feedwater-instability

## Related Capabilities

feedwater-pressure, feedwater-performance

## Future Extensions

Pump curve digital twin overlay
