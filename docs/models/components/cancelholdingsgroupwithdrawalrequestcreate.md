# CancelHoldingsGroupWithdrawalRequestCreate

Request to cancel an existing Holdings Group withdrawal

## Example Usage

```typescript
import { CancelHoldingsGroupWithdrawalRequestCreate } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: CancelHoldingsGroupWithdrawalRequestCreate = {
  name: "holdingsGroups/01H8FB90ZRRFWXB4XC2JPJ1D4Y/withdrawals/20260430000001",
};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      | Example                                                                                          |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `name`                                                                                           | *string*                                                                                         | :heavy_check_mark:                                                                               | Full name of the Holdings Group withdrawal resource, which contains account id and withdrawal id | holdingsGroups/01H8FB90ZRRFWXB4XC2JPJ1D4Y/withdrawals/20260430000001                             |
| `reason`                                                                                         | *string*                                                                                         | :heavy_minus_sign:                                                                               | Reason why the Holdings Group withdrawal is being canceled                                       | User Request                                                                                     |