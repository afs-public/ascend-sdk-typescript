# EstimatedNetAmount

The estimated net transaction amount for the given quantity, capacity, and limit price, including accrued interest and, for principal-capacity orders, mark-up/mark-down price adjustments. This total is rounded to two decimal places and already reflects the applicable principal-factor adjustment; do not apply the factor again.

## Example Usage

```typescript
import { EstimatedNetAmount } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: EstimatedNetAmount = {};
```

## Fields

| Field                                                                                                                                                                                                              | Type                                                                                                                                                                                                               | Required                                                                                                                                                                                                           | Description                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `value`                                                                                                                                                                                                            | *string*                                                                                                                                                                                                           | :heavy_minus_sign:                                                                                                                                                                                                 | The decimal value, as a string; Refer to [Google’s Decimal type protocol buffer](https://github.com/googleapis/googleapis/blob/40203ca1880849480bbff7b8715491060bbccdf1/google/type/decimal.proto#L33) for details |