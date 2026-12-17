# HoldingsGroupWithdrawalsCreateHoldingsGroupWithdrawalRequest

## Example Usage

```typescript
import { HoldingsGroupWithdrawalsCreateHoldingsGroupWithdrawalRequest } from "@apexfintechsolutions/ascend-sdk/models/operations";

let value: HoldingsGroupWithdrawalsCreateHoldingsGroupWithdrawalRequest = {
  holdingsGroupId: "01H8FB90ZRRFWXB4XC2JPJ1D4Y",
  holdingsGroupWithdrawalCreate: {
    clientTransferId: "ABC-123",
  },
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          | Example                                                                                              |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `holdingsGroupId`                                                                                    | *string*                                                                                             | :heavy_check_mark:                                                                                   | The holdingsGroup id.                                                                                | 01H8FB90ZRRFWXB4XC2JPJ1D4Y                                                                           |
| `holdingsGroupWithdrawalCreate`                                                                      | [components.HoldingsGroupWithdrawalCreate](../../models/components/holdingsgroupwithdrawalcreate.md) | :heavy_check_mark:                                                                                   | N/A                                                                                                  |                                                                                                      |