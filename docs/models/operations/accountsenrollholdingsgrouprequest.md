# AccountsEnrollHoldingsGroupRequest

## Example Usage

```typescript
import { EnrollmentCreateType } from "@apexfintechsolutions/ascend-sdk/models/components";
import { AccountsEnrollHoldingsGroupRequest } from "@apexfintechsolutions/ascend-sdk/models/operations";

let value: AccountsEnrollHoldingsGroupRequest = {
  holdingsGroupId: "01HXYZ1234567890ABCDEFGHIJ",
  enrollHoldingsGroupRequestCreate: {
    enrollment: {
      type: EnrollmentCreateType.RegistrationIndividual,
    },
    name: "holdingsGroups/01HXYZ1234567890ABCDEFGHIJ",
  },
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                | Example                                                                                                    |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `holdingsGroupId`                                                                                          | *string*                                                                                                   | :heavy_check_mark:                                                                                         | The holdingsGroup id.                                                                                      | 01HXYZ1234567890ABCDEFGHIJ                                                                                 |
| `enrollHoldingsGroupRequestCreate`                                                                         | [components.EnrollHoldingsGroupRequestCreate](../../models/components/enrollholdingsgrouprequestcreate.md) | :heavy_check_mark:                                                                                         | N/A                                                                                                        |                                                                                                            |