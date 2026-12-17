# AccountsCloseHoldingsGroupRequest

## Example Usage

```typescript
import { AccountsCloseHoldingsGroupRequest } from "@apexfintechsolutions/ascend-sdk/models/operations";

let value: AccountsCloseHoldingsGroupRequest = {
  holdingsGroupId: "01HXYZ1234567890ABCDEFGHIJ",
  closeHoldingsGroupRequestCreate: {
    name: "holdingsGroups/01HXYZ1234567890ABCDEFGHIJ",
  },
};
```

## Fields

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              | Example                                                                                                  |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `holdingsGroupId`                                                                                        | *string*                                                                                                 | :heavy_check_mark:                                                                                       | The holdingsGroup id.                                                                                    | 01HXYZ1234567890ABCDEFGHIJ                                                                               |
| `closeHoldingsGroupRequestCreate`                                                                        | [components.CloseHoldingsGroupRequestCreate](../../models/components/closeholdingsgrouprequestcreate.md) | :heavy_check_mark:                                                                                       | N/A                                                                                                      |                                                                                                          |