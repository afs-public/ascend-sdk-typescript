# CheckType

The type of the simulated check

## Example Usage

```typescript
import { CheckType } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: CheckType = CheckType.Business;
```

## Values

This is an open enum. Unrecognized values will be captured as the `Unrecognized<string>` branded type.

| Name                   | Value                  |
| ---------------------- | ---------------------- |
| `CheckTypeUnspecified` | CHECK_TYPE_UNSPECIFIED |
| `Business`             | BUSINESS               |
| `Certified`            | CERTIFIED              |
| `Corporate`            | CORPORATE              |
| `Foreign`              | FOREIGN                |
| `Official`             | OFFICIAL               |
| `Other`                | OTHER                  |
| `Personal`             | PERSONAL               |
| `Treasury`             | TREASURY               |
| -                      | `Unrecognized<string>` |