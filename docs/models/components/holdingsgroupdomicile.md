# HoldingsGroupDomicile

Indicates if the holdings group is DOMESTIC or FOREIGN.

## Example Usage

```typescript
import { HoldingsGroupDomicile } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: HoldingsGroupDomicile = HoldingsGroupDomicile.Foreign;
```

## Values

This is an open enum. Unrecognized values will be captured as the `Unrecognized<string>` branded type.

| Name                   | Value                  |
| ---------------------- | ---------------------- |
| `DomicileUnspecified`  | DOMICILE_UNSPECIFIED   |
| `Domestic`             | DOMESTIC               |
| `Foreign`              | FOREIGN                |
| -                      | `Unrecognized<string>` |