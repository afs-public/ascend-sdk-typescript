# EstimatedGrossCreditAmount

Customer disclosure of the estimated gross credit (fee / markup) retained by the broker under the price adjustment schedule for a principal-capacity order of the given quantity and limit price. This dollar amount already reflects the applicable principal factor. Do not apply the factor again or add this disclosure amount to estimated_net_amount as an additional charge.

## Example Usage

```typescript
import { EstimatedGrossCreditAmount } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: EstimatedGrossCreditAmount = {};
```

## Fields

| Field                                                                                                                                                                                                              | Type                                                                                                                                                                                                               | Required                                                                                                                                                                                                           | Description                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `value`                                                                                                                                                                                                            | *string*                                                                                                                                                                                                           | :heavy_minus_sign:                                                                                                                                                                                                 | The decimal value, as a string; Refer to [Google’s Decimal type protocol buffer](https://github.com/googleapis/googleapis/blob/40203ca1880849480bbff7b8715491060bbccdf1/google/type/decimal.proto#L33) for details |