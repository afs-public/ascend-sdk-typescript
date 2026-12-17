# ListRestrictionsResponse

The response to list Restrictions on an Account.

## Example Usage

```typescript
import { ListRestrictionsResponse } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: ListRestrictionsResponse = {};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    | Example                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `nextPageToken`                                                                                                                | *string*                                                                                                                       | :heavy_minus_sign:                                                                                                             | A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. | 4ZHd3wAaMD1IQ0ZKS2BKV0FSRVdLW4VLWkY1R1B3MU4                                                                                    |
| `restrictions`                                                                                                                 | [components.Restriction](../../models/components/restriction.md)[]                                                             | :heavy_minus_sign:                                                                                                             | The list of restrictions.                                                                                                      |                                                                                                                                |