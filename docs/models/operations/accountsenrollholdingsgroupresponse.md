# AccountsEnrollHoldingsGroupResponse

## Example Usage

```typescript
import { AccountsEnrollHoldingsGroupResponse } from "@apexfintechsolutions/ascend-sdk/models/operations";

let value: AccountsEnrollHoldingsGroupResponse = {};
```

## Fields

| Field                                                                                                        | Type                                                                                                         | Required                                                                                                     | Description                                                                                                  |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `httpMeta`                                                                                                   | [components.HTTPMetadata](../../models/components/httpmetadata.md)                                           | :heavy_check_mark:                                                                                           | N/A                                                                                                          |
| `enrollHoldingsGroupResponse`                                                                                | [components.EnrollHoldingsGroupResponse](../../models/components/enrollholdingsgroupresponse.md)             | :heavy_minus_sign:                                                                                           | OK                                                                                                           |
| `status`                                                                                                     | [components.Status](../../models/components/status.md)                                                       | :heavy_minus_sign:                                                                                           | INVALID_ARGUMENT: The request is not valid, additional information may be present in the BadRequest details. |