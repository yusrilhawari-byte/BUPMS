# Volume 02 — Process Flow Digital Twin

**Standard:** DTS-1.0 · **Ticket:** APP-005A.4

---

## Primary Process Flow (Plant A)

```
Natural Gas (Utility Main)
    ↓ [Material — Fuel]
Gas Regulator (GR-001) + Dresser G650 Meter
    ↓ [Material — Fuel]
Boiler Burner (Riello RLS-EV + FGR) × 3
    ↓ [Energy — Combustion]
Boiler (BLR-001/002/003) + Economizer (ECON-001)
    ↓ [Material — Steam]
Steam Header (SH-001)
    ↓ [Material — Steam]
Process Load (External)
    ↓ [Material — Condensate]
Condensate Tank (CT-001) → Flash Tank (FT-001)
    ↓ [Material — Condensate/Flash]
Deaerator (DA-001)
    ↑ [Material — Makeup]
Softener (SFT-001) ← Raw Makeup
    ↑ [Material — Makeup]
Make-Up Water Tank (MUT-001)
    ↓ [Material — Feedwater]
Feedwater Pump (FWP-001)
    ↓ [Material — Feedwater]
Economizer (ECON-001) → Boiler Feedwater Inlet
    ↓ [Energy — Flue Gas]
Stack (STK-001) → Atmosphere
```

---

## Flow Types

| Flow | Medium | Path |
| --- | --- | --- |
| **Fuel** | Natural gas (Sm³ base volume) | Utility main → GR-001 → Burners |
| **Combustion** | Heat release | Burner → Furnace → Steam/water side |
| **Steam** | Saturated/superheated steam | Boilers → SH-001 → Process |
| **Condensate** | Returned hot water | Process → CT → DA |
| **Makeup** | Treated water | Raw → SFT → MUT → DA |
| **Feedwater** | Deaerated water | DA → FWP → ECON → Boiler |
| **Flue Gas** | Combustion products | Furnace → ECON → Stack |
| **Blowdown** | Boiler water | Boiler → Blowdown system |

---

## EDPM Process Flow (Implemented)

From `shared/plant-model/plant-registry.ts`:

```
Softener → Make-Up Tank → Deaerator Pump → Deaerator → Feedwater Header
  → Boiler B → Steam Header → Process → Condensate Tank → Deaerator
```

DTS aligns EDPM with master-data tags (BLR-001/002/003, SFT-001, DA-001, SH-001).

---

## Energy Flow Summary

| Source | Sink | Recovery |
| --- | --- | --- |
| Fuel HHV | Steam enthalpy | Boiler efficiency |
| Flue gas heat | Feedwater (economizer) | Heat recovery |
| Condensate heat | Deaerator | Condensate return |
| Blowdown enthalpy | Lost | Blowdown optimization |

---

## Material Balance Nodes

| Node | Philosophy | Knowledge |
| --- | --- | --- |
| Gas Totalizer | Cumulative Vb delta only | KN-KB-PA-GAS-001 |
| Water Mainline | Makeup + regeneration in balance | KN-PE-002, VI-011 |
| Softener regeneration | Included in mainline accounting | KN-PE-002 |
