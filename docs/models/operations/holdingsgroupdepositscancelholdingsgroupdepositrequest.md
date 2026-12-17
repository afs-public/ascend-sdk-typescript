# HoldingsGroupDepositsCancelHoldingsGroupDepositRequest

## Example Usage

```typescript
import { HoldingsGroupDepositsCancelHoldingsGroupDepositRequest } from "@apexfintechsolutions/ascend-sdk/models/operations";

let value: HoldingsGroupDepositsCancelHoldingsGroupDepositRequest = {
  holdingsGroupId: "01H8FB90ZRRFWXB4XC2JPJ1D4Y",
  depositId: "20260430000001",
  cancelHoldingsGroupDepositRequestCreate: {
    name: "holdingsGroups/01H8FB90ZRRFWXB4XC2JPJ1D4Y/deposits/20260430000001",
  },
};
```

## Fields

| Field                                                                                                                    | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              | Example                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `holdingsGroupId`                                                                                                        | *string*                                                                                                                 | :heavy_check_mark:                                                                                                       | The holdingsGroup id.                                                                                                    | 01H8FB90ZRRFWXB4XC2JPJ1D4Y                                                                                               |
| `depositId`                                                                                                              | *string*                                                                                                                 | :heavy_check_mark:                                                                                                       | The deposit id.                                                                                                          | 20260430000001                                                                                                           |
| `cancelHoldingsGroupDepositRequestCreate`                                                                                | [components.CancelHoldingsGroupDepositRequestCreate](../../models/components/cancelholdingsgroupdepositrequestcreate.md) | :heavy_check_mark:                                                                                                       | N/A                                                                                                                      |                                                                                                                          |