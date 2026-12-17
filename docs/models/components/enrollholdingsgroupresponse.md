# EnrollHoldingsGroupResponse

The response for enrolling a holdings group.

## Example Usage

```typescript
import { EnrollHoldingsGroupResponse } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: EnrollHoldingsGroupResponse = {};
```

## Fields

| Field                                                                                                  | Type                                                                                                   | Required                                                                                               | Description                                                                                            |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `agreements`                                                                                           | [components.Agreement](../../models/components/agreement.md)[]                                         | :heavy_minus_sign:                                                                                     | The collection of legal agreements that require affirmation to enroll the holdings group in a program. |