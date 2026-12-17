# IndicationOfInterestsCreateIndicationOfInterestRequest

## Example Usage

```typescript
import { OfferingType } from "@apexfintechsolutions/ascend-sdk/models/components";
import { IndicationOfInterestsCreateIndicationOfInterestRequest } from "@apexfintechsolutions/ascend-sdk/models/operations";

let value: IndicationOfInterestsCreateIndicationOfInterestRequest = {
  accountId: "01JR8YQT40WAQT8S95ZQGS1QN0",
  indicationOfInterestCreate: {
    amount: {},
    companyId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    offeringType: OfferingType.PreIpoCompany,
  },
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    | Example                                                                                        |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `accountId`                                                                                    | *string*                                                                                       | :heavy_check_mark:                                                                             | The account id.                                                                                | 01JR8YQT40WAQT8S95ZQGS1QN0                                                                     |
| `indicationOfInterestCreate`                                                                   | [components.IndicationOfInterestCreate](../../models/components/indicationofinterestcreate.md) | :heavy_check_mark:                                                                             | N/A                                                                                            |                                                                                                |