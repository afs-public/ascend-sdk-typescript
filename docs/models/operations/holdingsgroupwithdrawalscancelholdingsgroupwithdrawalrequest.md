# HoldingsGroupWithdrawalsCancelHoldingsGroupWithdrawalRequest

## Example Usage

```typescript
import { HoldingsGroupWithdrawalsCancelHoldingsGroupWithdrawalRequest } from "@apexfintechsolutions/ascend-sdk/models/operations";

let value: HoldingsGroupWithdrawalsCancelHoldingsGroupWithdrawalRequest = {
  holdingsGroupId: "01H8FB90ZRRFWXB4XC2JPJ1D4Y",
  withdrawalId: "20260430000001",
  cancelHoldingsGroupWithdrawalRequestCreate: {
    name:
      "holdingsGroups/01H8FB90ZRRFWXB4XC2JPJ1D4Y/withdrawals/20260430000001",
  },
};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    | Example                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `holdingsGroupId`                                                                                                              | *string*                                                                                                                       | :heavy_check_mark:                                                                                                             | The holdingsGroup id.                                                                                                          | 01H8FB90ZRRFWXB4XC2JPJ1D4Y                                                                                                     |
| `withdrawalId`                                                                                                                 | *string*                                                                                                                       | :heavy_check_mark:                                                                                                             | The withdrawal id.                                                                                                             | 20260430000001                                                                                                                 |
| `cancelHoldingsGroupWithdrawalRequestCreate`                                                                                   | [components.CancelHoldingsGroupWithdrawalRequestCreate](../../models/components/cancelholdingsgroupwithdrawalrequestcreate.md) | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |                                                                                                                                |