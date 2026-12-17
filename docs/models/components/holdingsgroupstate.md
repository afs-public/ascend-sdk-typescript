# HoldingsGroupState

Indicates the state of the holdings group.

## Example Usage

```typescript
import { HoldingsGroupState } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: HoldingsGroupState = HoldingsGroupState.Open;
```

## Values

This is an open enum. Unrecognized values will be captured as the `Unrecognized<string>` branded type.

| Name                   | Value                  |
| ---------------------- | ---------------------- |
| `StateUnspecified`     | STATE_UNSPECIFIED      |
| `Pending`              | PENDING                |
| `Open`                 | OPEN                   |
| `Closed`               | CLOSED                 |
| -                      | `Unrecognized<string>` |