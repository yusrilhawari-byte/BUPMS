# Steam Demand

## Purpose
Steam Demand Matching Index.

## Engineering Formula
```
DMI = 100 - |demand - production| / production × 100
```

## Engineering Meaning
Demand exceeding production indicates capacity limit.

## Variables
Steam Demand, Steam Consumption, Steam Production

## Thresholds
Excellent ≥95, Healthy ≥90

## Validation Rules
Positive DMI required.

## Engineering References
Plant Load Matching Benchmark

## Common Failure Modes
Load surge, production restriction

## Business Impact
Process curtailment risk

## Related Signals
steam-demand-high, steam-capacity-limit

## Related Capabilities
steam-production

## Future Extensions
Demand forecasting integration
