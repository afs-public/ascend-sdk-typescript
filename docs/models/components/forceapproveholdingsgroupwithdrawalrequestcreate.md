# ForceApproveHoldingsGroupWithdrawalRequestCreate

Request to simulate the approval of a Holdings Group withdrawal

## Example Usage

```typescript
import { ForceApproveHoldingsGroupWithdrawalRequestCreate } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: ForceApproveHoldingsGroupWithdrawalRequestCreate = {
  name: "holdingsGroups/01H8FB90ZRRFWXB4XC2JPJ1D4Y/withdrawals/20260430000001",
};
```

## Fields

| Field                                                                                                               | Type                                                                                                                | Required                                                                                                            | Description                                                                                                         | Example                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                              | *string*                                                                                                            | :heavy_check_mark:                                                                                                  | Full name of the Holdings Group withdrawal resource to force an approval on. Contains account id and withdrawal id. | holdingsGroups/01H8FB90ZRRFWXB4XC2JPJ1D4Y/withdrawals/20260430000001                                                |