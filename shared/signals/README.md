# Engineering Signal Bus

**Status:** Single Integration Layer — BUPMS-016  
**Architecture:** FROZEN — contracts and publishing only

## Purpose

The Engineering Signal Bus is the **single source of engineering communication** across BUPMS. Engineering Capabilities publish standardized `EngineeringSignal` objects. All consumers subscribe to signals — never to capability internals directly.

## Signal Flow

```
Engineering Capability (calculation only)
        ↓
Signal Builder / Capability Provider
        ↓
Engineering Signal Bus (publish)
        ↓
┌───────────────────────────────────────────────────┐
│  Correlation Engine · JARVIS · Mission Control    │
│  Evidence Builder · Timeline · Alarm · Reports    │
│  API · Digital Twin · Notification · AI           │
└───────────────────────────────────────────────────┘
        ↓ (subscribe via SignalConsumer contract)
```

## Publishing

```typescript
import { publishSignals } from "@/shared/signals";

const signals = publishSignals({
  signalInputs: [/* SignalBuilderInput[] */],
  equipmentId: "BLR-B-002",
  timestamp: "11 Jul 2026, 17:45",
});
```

Feature-layer bridge (full pipeline):

```typescript
import { runSignalBusPipeline } from "@/features/engineering-correlation/signal-bus-bridge";

const result = runSignalBusPipeline();
// result.signals → EngineeringSignal[]
// result.correlation → Correlation from signals
// result.recommendation → JARVIS IRecommendation
```

## Subscribing

Every consumer implements `SignalConsumer`:

```typescript
import { registerSignalConsumer, createConsumerRegistration } from "@/shared/signals";

registerSignalConsumer(createConsumerRegistration({
  consumer: { id: "jarvis", title: "JARVIS Recommendation" },
}));
```

## EngineeringSignal Fields

| Field | Purpose |
| --- | --- |
| `id` | Unique signal identifier |
| `equipmentId` | Equipment reference |
| `capabilityId` | Source capability |
| `category` | Signal category (efficiency, gas, etc.) |
| `signalCode` | Registry code (e.g. `boiler-efficiency-low`) |
| `severity` | NORMAL / LOW / MEDIUM / HIGH / CRITICAL |
| `status` | ACTIVE / CLEARED / SUPPRESSED / ACKNOWLEDGED |
| `currentValue` / `targetValue` / `deviation` | Engineering metrics |
| `correlationTags` | Cross-capability correlation hooks |

## Registry

Signals register in `signal-registry.ts`. Future capabilities add entries only — no engine changes.

Current signals: `boiler-efficiency-low`, `specific-gas-high`, `feedwater-temp-low`, `o2-high`, `correlation-detected`, etc.

## Architecture Principles

| Layer | Owns |
| --- | --- |
| Engineering Capability | Engineering calculation |
| Signal Bus | Engineering communication |
| Correlation Engine | Engineering reasoning |
| Evidence Builder | Engineering explanation |
| JARVIS | Engineering recommendation |
| Dashboard | Visualization only |

## Future Consumers

Timeline · Alarm · Notification · Digital Twin · REST API · GraphQL · AI Assistant · Predictive Maintenance · PDF · Excel · Audit · History

All consume `EngineeringSignal` via `SignalConsumer` contract.

## Future Providers

New capabilities:
1. Perform engineering calculations
2. Map output to `SignalBuilderInput[]`
3. Publish via `publishSignals()`
4. Register signal codes in `signal-registry.ts`

No consumer modification required.
