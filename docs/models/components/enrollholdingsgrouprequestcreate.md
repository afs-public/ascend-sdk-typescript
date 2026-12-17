# EnrollHoldingsGroupRequestCreate

The request for enrolling a holdings group.

## Example Usage

```typescript
import { EnrollHoldingsGroupRequestCreate, EnrollmentCreateType } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: EnrollHoldingsGroupRequestCreate = {
  enrollment: {
    type: EnrollmentCreateType.RegistrationIndividual,
  },
  name: "holdingsGroups/01HXYZ1234567890ABCDEFGHIJ",
};
```

## Fields

| Field                                                                             | Type                                                                              | Required                                                                          | Description                                                                       | Example                                                                           |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `enrollment`                                                                      | [components.EnrollmentCreate](../../models/components/enrollmentcreate.md)        | :heavy_check_mark:                                                                | An Enrollment represents programs the account may enroll in.                      |                                                                                   |
| `name`                                                                            | *string*                                                                          | :heavy_check_mark:                                                                | The name of the holdings group to enroll. Format: holdingsGroups/{holdings_group} | holdingsGroups/01HXYZ1234567890ABCDEFGHIJ                                         |