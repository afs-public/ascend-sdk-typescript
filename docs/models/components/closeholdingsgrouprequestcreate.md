# CloseHoldingsGroupRequestCreate

The request to close a Holdings Group.

## Example Usage

```typescript
import { CloseHoldingsGroupRequestCreate } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: CloseHoldingsGroupRequestCreate = {
  name: "holdingsGroups/01HXYZ1234567890ABCDEFGHIJ",
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      | Example                                                                          |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `name`                                                                           | *string*                                                                         | :heavy_check_mark:                                                               | The name of the holdings group to close. Format: holdingsGroups/{holdings_group} | holdingsGroups/01HXYZ1234567890ABCDEFGHIJ                                        |