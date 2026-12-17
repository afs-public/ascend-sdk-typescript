# HoldingsGroupDepositsForceApproveHoldingsGroupDepositRequest

## Example Usage

```typescript
import { HoldingsGroupDepositsForceApproveHoldingsGroupDepositRequest } from "@apexfintechsolutions/ascend-sdk/models/operations";

let value: HoldingsGroupDepositsForceApproveHoldingsGroupDepositRequest = {
  holdingsGroupId: "01H8FB90ZRRFWXB4XC2JPJ1D4Y",
  depositId: "20260430000001",
  forceApproveHoldingsGroupDepositRequestCreate: {
    name: "holdingsGroups/01H8FB90ZRRFWXB4XC2JPJ1D4Y/deposits/20260430000001",
  },
};
```

## Fields

| Field                                                                                                                                | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          | Example                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `holdingsGroupId`                                                                                                                    | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | The holdingsGroup id.                                                                                                                | 01H8FB90ZRRFWXB4XC2JPJ1D4Y                                                                                                           |
| `depositId`                                                                                                                          | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | The deposit id.                                                                                                                      | 20260430000001                                                                                                                       |
| `forceApproveHoldingsGroupDepositRequestCreate`                                                                                      | [components.ForceApproveHoldingsGroupDepositRequestCreate](../../models/components/forceapproveholdingsgroupdepositrequestcreate.md) | :heavy_check_mark:                                                                                                                   | N/A                                                                                                                                  |                                                                                                                                      |