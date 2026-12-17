# ForceApproveHoldingsGroupDepositRequestCreate

Request to simulate the approval of a Holdings Group deposit

## Example Usage

```typescript
import { ForceApproveHoldingsGroupDepositRequestCreate } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: ForceApproveHoldingsGroupDepositRequestCreate = {
  name: "holdingsGroups/01H8FB90ZRRFWXB4XC2JPJ1D4Y/deposits/20260430000001",
};
```

## Fields

| Field                                                                                                         | Type                                                                                                          | Required                                                                                                      | Description                                                                                                   | Example                                                                                                       |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                        | *string*                                                                                                      | :heavy_check_mark:                                                                                            | Full name of the Holdings Group deposit resource to force an approval on. Contains account id and deposit id. | holdingsGroups/01H8FB90ZRRFWXB4XC2JPJ1D4Y/deposits/20260430000001                                             |