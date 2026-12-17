# HoldingsGroupWithdrawalsForceApproveHoldingsGroupWithdrawalRequest

## Example Usage

```typescript
import { HoldingsGroupWithdrawalsForceApproveHoldingsGroupWithdrawalRequest } from "@apexfintechsolutions/ascend-sdk/models/operations";

let value: HoldingsGroupWithdrawalsForceApproveHoldingsGroupWithdrawalRequest =
  {
    holdingsGroupId: "01H8FB90ZRRFWXB4XC2JPJ1D4Y",
    withdrawalId: "20260430000001",
    forceApproveHoldingsGroupWithdrawalRequestCreate: {
      name:
        "holdingsGroups/01H8FB90ZRRFWXB4XC2JPJ1D4Y/withdrawals/20260430000001",
    },
  };
```

## Fields

| Field                                                                                                                                      | Type                                                                                                                                       | Required                                                                                                                                   | Description                                                                                                                                | Example                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `holdingsGroupId`                                                                                                                          | *string*                                                                                                                                   | :heavy_check_mark:                                                                                                                         | The holdingsGroup id.                                                                                                                      | 01H8FB90ZRRFWXB4XC2JPJ1D4Y                                                                                                                 |
| `withdrawalId`                                                                                                                             | *string*                                                                                                                                   | :heavy_check_mark:                                                                                                                         | The withdrawal id.                                                                                                                         | 20260430000001                                                                                                                             |
| `forceApproveHoldingsGroupWithdrawalRequestCreate`                                                                                         | [components.ForceApproveHoldingsGroupWithdrawalRequestCreate](../../models/components/forceapproveholdingsgroupwithdrawalrequestcreate.md) | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |                                                                                                                                            |