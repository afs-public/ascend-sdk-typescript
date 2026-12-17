# OptionOrderServiceReportRejectedOptionOrderRequest

## Example Usage

```typescript
import {
  OptionOrderCreateBrokerCapacity,
  OptionOrderCreateOrderType,
  OptionOrderCreateTimeInForce,
  PriceDirection,
  ReportRejectedOptionOrderRequestCreateRejectInitiator,
} from "@apexfintechsolutions/ascend-sdk/models/components";
import { OptionOrderServiceReportRejectedOptionOrderRequest } from "@apexfintechsolutions/ascend-sdk/models/operations";

let value: OptionOrderServiceReportRejectedOptionOrderRequest = {
  accountId: "01HBRQ5BW6ZAY4BNWP4GWRD80X",
  reportRejectedOptionOrderRequestCreate: {
    cancelConfirmedTime: new Date("2026-08-11T14:30:00.900Z"),
    optionOrder: {
      brokerCapacity: OptionOrderCreateBrokerCapacity.Agency,
      clientOrderId: "a6d5258b-6b23-478a-8145-98e79d60427a",
      currencyCode: "USD",
      legs: [],
      orderDate: {},
      orderType: OptionOrderCreateOrderType.Limit,
      priceDirection: PriceDirection.Credit,
      quantity: {},
      timeInForce: OptionOrderCreateTimeInForce.Day,
    },
    parent: "accounts/01HBRQ5BW6ZAY4BNWP4GWRD80X",
    rejectInitiator: ReportRejectedOptionOrderRequestCreateRejectInitiator.Firm,
  },
};
```

## Fields

| Field                                                                                                                  | Type                                                                                                                   | Required                                                                                                               | Description                                                                                                            | Example                                                                                                                |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `accountId`                                                                                                            | *string*                                                                                                               | :heavy_check_mark:                                                                                                     | The account id.                                                                                                        | 01HBRQ5BW6ZAY4BNWP4GWRD80X                                                                                             |
| `reportRejectedOptionOrderRequestCreate`                                                                               | [components.ReportRejectedOptionOrderRequestCreate](../../models/components/reportrejectedoptionorderrequestcreate.md) | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |                                                                                                                        |