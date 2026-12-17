# NoLeverageAvailableCashToWithdrawAmount

The account's real-time available cash to withdraw without margin borrowing, in USD. Cash deposit holds are applied to this balance. This value can be negative. Returned for accounts eligible for live balances when fully leveraged withdrawal calculations are enabled. Otherwise, this field is omitted.

## Example Usage

```typescript
import { NoLeverageAvailableCashToWithdrawAmount } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: NoLeverageAvailableCashToWithdrawAmount = {};
```

## Fields

| Field                                                                                                                                                                                                              | Type                                                                                                                                                                                                               | Required                                                                                                                                                                                                           | Description                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `value`                                                                                                                                                                                                            | *string*                                                                                                                                                                                                           | :heavy_minus_sign:                                                                                                                                                                                                 | The decimal value, as a string; Refer to [Google’s Decimal type protocol buffer](https://github.com/googleapis/googleapis/blob/40203ca1880849480bbff7b8715491060bbccdf1/google/type/decimal.proto#L33) for details |