# ReportRejectedOptionOrderRequestCreateRejectInitiator

Who initiated the rejection. Maps to CAT MOOC initiator field. FIRM = the correspondent rejected the option order. CLIENT = the end investor or introducing broker-dealer cancelled.

## Example Usage

```typescript
import { ReportRejectedOptionOrderRequestCreateRejectInitiator } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: ReportRejectedOptionOrderRequestCreateRejectInitiator =
  ReportRejectedOptionOrderRequestCreateRejectInitiator.Firm;
```

## Values

This is an open enum. Unrecognized values will be captured as the `Unrecognized<string>` branded type.

| Name                   | Value                  |
| ---------------------- | ---------------------- |
| `InitiatorUnspecified` | INITIATOR_UNSPECIFIED  |
| `Firm`                 | FIRM                   |
| `Client`               | CLIENT                 |
| -                      | `Unrecognized<string>` |