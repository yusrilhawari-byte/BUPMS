# Feedwater Pressure

## Purpose

Pressure Stability Index for feedwater header and pump discharge.

## Engineering Formula

```
PSI = f(feedwater pressure stability, pump discharge pressure)
```

## Engineering Meaning

Detects hydraulic instability and delivery pressure degradation.

## Variables

Feedwater Pressure, Pump Discharge Pressure, Pump Differential Pressure

## Thresholds

Excellent ≥90, Healthy ≥85, Attention ≥78, Warning ≥70, Critical <70

## Validation Rules

Simulation input must produce positive stability index.

## Engineering References

HI 14.6 · Hydraulic Stability Guidelines

## Common Failure Modes

Control valve hunting, pump cavitation, header restriction

## Business Impact

Boiler feedwater flow instability, level control issues

## Related Signals

feedwater-pressure-low, feedwater-instability

## Related Capabilities

feedwater-pump, feedwater-performance

## Future Extensions

Real-time pressure oscillation detection
