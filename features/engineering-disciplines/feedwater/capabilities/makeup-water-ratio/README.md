# Makeup Water Ratio

## Purpose

Makeup Water Dependency ratio for system water balance.

## Engineering Formula

```
MWR = (makeup water flow / feedwater flow) × 100
```

## Engineering Meaning

High makeup ratio indicates condensate loss or steam system leakage.

## Variables

Makeup Water Flow, Feedwater Flow, Condensate Return Flow, Steam Production

## Thresholds

Excellent ≤10%, Healthy ≤15%, Attention ≤18%, Warning ≤22%, Critical >22%

## Validation Rules

Simulation input must produce non-negative makeup ratio.

## Engineering References

ISO 50001 · Water Balance Standards

## Common Failure Modes

Condensate system leaks, blowdown excess, steam trap failures

## Business Impact

Water and chemical cost increase, energy waste

## Related Signals

makeup-water-high, steam-loss-risk

## Related Capabilities

condensate-return, feedwater-performance

## Future Extensions

Water treatment chemical dosing correlation
