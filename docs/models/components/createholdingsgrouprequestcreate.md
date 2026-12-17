# CreateHoldingsGroupRequestCreate

The request to create a Holdings Group.

## Example Usage

```typescript
import { CreateHoldingsGroupRequestCreate } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: CreateHoldingsGroupRequestCreate = {
  holdingsGroup: {
    accountGroupId: "01ARZ3NDEKTSV4RRFFQ69G5FAV",
  },
  legalEntityId: "42567868-9373-4872-9d24-2e33f6c19b75",
  parentAccountId: "01HXYZ1234567890ABCDEFGHIJ",
};
```

## Fields

| Field                                                                                                                                 | Type                                                                                                                                  | Required                                                                                                                              | Description                                                                                                                           | Example                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `holdingsGroup`                                                                                                                       | [components.HoldingsGroupCreate](../../models/components/holdingsgroupcreate.md)                                                      | :heavy_check_mark:                                                                                                                    | A Holdings Group represents an FCA subledger record.                                                                                  |                                                                                                                                       |
| `legalEntityId`                                                                                                                       | *string*                                                                                                                              | :heavy_check_mark:                                                                                                                    | The legal entity to associate with the holdings group as its primary owner. Minimum party info needed to resolve other party details. | 42567868-9373-4872-9d24-2e33f6c19b75                                                                                                  |
| `parentAccountId`                                                                                                                     | *string*                                                                                                                              | :heavy_check_mark:                                                                                                                    | The parent account ID that this holdings group will be associated with.                                                               | 01HXYZ1234567890ABCDEFGHIJ                                                                                                            |