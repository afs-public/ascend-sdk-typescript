# ListHoldingsGroupsResponse

The response for listing Holdings Groups.

## Example Usage

```typescript
import { ListHoldingsGroupsResponse } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: ListHoldingsGroupsResponse = {};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            | Example                                                                |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `holdingsGroups`                                                       | [components.HoldingsGroup](../../models/components/holdingsgroup.md)[] | :heavy_minus_sign:                                                     | The holdings groups matching the request.                              |                                                                        |
| `nextPageToken`                                                        | *string*                                                               | :heavy_minus_sign:                                                     | A token to retrieve the next page of results.                          | eyJvZmZzZXQiOjEwMH0=                                                   |