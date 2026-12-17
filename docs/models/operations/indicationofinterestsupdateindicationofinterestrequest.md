# IndicationOfInterestsUpdateIndicationOfInterestRequest

## Example Usage

```typescript
import { IndicationOfInterestsUpdateIndicationOfInterestRequest } from "@apexfintechsolutions/ascend-sdk/models/operations";

let value: IndicationOfInterestsUpdateIndicationOfInterestRequest = {
  accountId: "01JR8YQT40WAQT8S95ZQGS1QN0",
  indicationOfInterestId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  indicationOfInterestUpdate: {},
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    | Example                                                                                        |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `accountId`                                                                                    | *string*                                                                                       | :heavy_check_mark:                                                                             | The account id.                                                                                | 01JR8YQT40WAQT8S95ZQGS1QN0                                                                     |
| `indicationOfInterestId`                                                                       | *string*                                                                                       | :heavy_check_mark:                                                                             | The indicationOfInterest id.                                                                   | 3fa85f64-5717-4562-b3fc-2c963f66afa6                                                           |
| `updateMask`                                                                                   | *string*                                                                                       | :heavy_minus_sign:                                                                             | The list of fields to update. The only updatable field is `amount`.                            | {<br/>"update_mask": "amount"<br/>}                                                            |
| `indicationOfInterestUpdate`                                                                   | [components.IndicationOfInterestUpdate](../../models/components/indicationofinterestupdate.md) | :heavy_check_mark:                                                                             | N/A                                                                                            |                                                                                                |