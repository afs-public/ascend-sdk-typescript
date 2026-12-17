# ForceRejectHoldingsGroupDepositRequestCreate

Request to simulate the rejection of a Holdings Group deposit

## Example Usage

```typescript
import { ForceRejectHoldingsGroupDepositRequestCreate } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: ForceRejectHoldingsGroupDepositRequestCreate = {
  name: "holdingsGroups/01H8FB90ZRRFWXB4XC2JPJ1D4Y/deposits/20260430000001",
};
```

## Fields

| Field                                                                                                         | Type                                                                                                          | Required                                                                                                      | Description                                                                                                   | Example                                                                                                       |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                        | *string*                                                                                                      | :heavy_check_mark:                                                                                            | Full name of the Holdings Group deposit resource to force a rejection on. Contains account id and deposit id. | holdingsGroups/01H8FB90ZRRFWXB4XC2JPJ1D4Y/deposits/20260430000001                                             |
| `reason`                                                                                                      | *string*                                                                                                      | :heavy_minus_sign:                                                                                            | Reason why the Holdings Group deposit is being rejected                                                       | Simulate a rejected transfer                                                                                  |