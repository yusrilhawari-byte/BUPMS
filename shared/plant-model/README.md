# Engineering Digital Plant Model (EDPM)

**Status:** Final Foundation Sprint — BUPMS-017  
**Purpose:** Single source of engineering context across BUPMS

## What EDPM Is

The EDPM is the **engineering representation** of the physical utility plant:

- Assets and equipment hierarchy
- Connections and flow directions
- Process relationships
- Engineering topology

It is **NOT** a Digital Twin. It does not simulate, calculate, or visualize. It provides **context** — WHERE data originates and HOW equipment is connected.

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Plant Registry                        │
│   Assets · Connections · Process Flows                   │
└──────────────────────────┬──────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────┐
│                  Topology Builder / Query                │
│   Upstream · Downstream · Neighbors · Paths            │
└──────────────────────────┬──────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────┐
│               Engineering Context                        │
│   Current Asset → Related Assets → Capabilities/Signals  │
└──────────────────────────┬──────────────────────────────┘
                           ↓
        ┌──────────────────┼──────────────────┐
        ▼                  ▼                  ▼
  Capabilities      Correlation Engine    Signal Bus
  (optional)         (optional)          (optional)
        ▼                  ▼                  ▼
     Evidence            JARVIS          Mission Control
```

## Folder Structure

```
shared/plant-model/
├── asset.ts                  # PlantAsset model
├── asset-type.ts             # 25+ supported asset types
├── asset-status.ts           # Operational status
├── asset-registry.ts         # Single asset registry
├── connection.ts             # PlantConnection model
├── connection-type.ts        # Water, Steam, Gas, etc.
├── process-flow.ts           # Process flow steps
├── topology.ts               # Graph types
├── topology-builder.ts       # Build topology graph
├── topology-query.ts         # findUpstream, findDownstream, etc.
├── engineering-context.ts    # EngineeringContext builder
├── plant-registry.ts         # Full plant topology data
├── integration.ts            # Optional extension contracts
├── index.ts                  # Public API
└── README.md
```

## Engineering Context Flow

```typescript
import { requestEngineeringContextByEquipmentId } from "@/shared/plant-model";

const context = requestEngineeringContextByEquipmentId("BLR-B-002");
// context.currentAsset → Boiler B
// context.upstreamAssets → Feedwater Header, Economizer, etc.
// context.downstreamAssets → Steam Header, Blowdown Tank, etc.
// context.relatedCapabilities → boiler-efficiency, specific-gas
```

## Topology Query

```typescript
import { findUpstream, findDownstream, findPath } from "@/shared/plant-model";

findUpstream("asset-boiler-b-002", 2);
findDownstream("asset-boiler-b-002", 2);
findPath("asset-softener-001", "asset-process-001");
findNeighbors("asset-boiler-b-002");
findRelatedAssets("asset-boiler-b-002");
```

## Process Flow

Primary cycle registered:
```
Softener → Make-Up Tank → Deaerator Pump → Deaerator → Feedwater Header
  → Boiler B → Steam Header → Process → Condensate Tank → Deaerator
```

## Extension Points (Optional)

| Consumer | Extension Type | Location |
| --- | --- | --- |
| Engineering Capability | `CapabilityPlantContextExtension` | `integration.ts` |
| Signal Bus | `SignalPlantContextExtension` | `integration.ts` |
| Correlation Engine | `CorrelationPlantContextExtension` | `integration.ts` |
| Evidence Engine | `EvidencePlantContextExtension` | `integration.ts` |

No mandatory integration. Existing engines unchanged.

## Future Expansion

### New Utility System (Cooling Tower, HVAC, Compressed Air)

1. Define assets in `registerPlant()` or new `PlantModel`
2. Add connections and process flows
3. Call `initializePlantRegistry(plant)`
4. All topology queries work automatically

### New Asset Type

1. Add to `ASSET_TYPES` in `asset-type.ts`
2. Register asset in plant registry
3. No topology engine changes

## Rules

- NO React · NO UI · NO calculations
- NO hardcoded boiler logic in query engines
- Generic across Boiler, Cooling Tower, Compressed Air, HVAC, Thermal Oil, Power Plant

## Architecture Freeze

This is the **final foundation sprint**. After BUPMS-017, architecture is permanently frozen. Future work focuses on Engineering Capabilities, Backend, AI, Reporting, and Production Readiness only.
