# HoldingsGroupDepositsCreateHoldingsGroupDepositRequest

## Example Usage

```typescript
import { HoldingsGroupDepositsCreateHoldingsGroupDepositRequest } from "@apexfintechsolutions/ascend-sdk/models/operations";

let value: HoldingsGroupDepositsCreateHoldingsGroupDepositRequest = {
  holdingsGroupId: "01H8FB90ZRRFWXB4XC2JPJ1D4Y",
  holdingsGroupDepositCreate: {
    amount: {},
    clientTransferId: "ABC-123",
  },
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    | Example                                                                                        |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `holdingsGroupId`                                                                              | *string*                                                                                       | :heavy_check_mark:                                                                             | The holdingsGroup id.                                                                          | 01H8FB90ZRRFWXB4XC2JPJ1D4Y                                                                     |
| `holdingsGroupDepositCreate`                                                                   | [components.HoldingsGroupDepositCreate](../../models/components/holdingsgroupdepositcreate.md) | :heavy_check_mark:                                                                             | N/A                                                                                            |                                                                                                |