# OrderServiceReportRejectedOrderRequest

## Example Usage

```typescript
import {
  AssetType,
  OrderCreateIdentifierType,
  OrderType,
  RejectInitiator,
  Side,
  TimeInForce,
} from "@apexfintechsolutions/ascend-sdk/models/components";
import { OrderServiceReportRejectedOrderRequest } from "@apexfintechsolutions/ascend-sdk/models/operations";

let value: OrderServiceReportRejectedOrderRequest = {
  accountId: "01HBRQ5BW6ZAY4BNWP4GWRD80X",
  reportRejectedOrderRequestCreate: {
    cancelConfirmedTime: new Date("2025-12-13T15:28:17.262732Z"),
    order: {
      assetType: AssetType.Equity,
      clientOrderId: "a6d5258b-6b23-478a-8145-98e79d60427a",
      identifier: "SBUX",
      identifierType: OrderCreateIdentifierType.Symbol,
      orderType: OrderType.Market,
      side: Side.Buy,
      timeInForce: TimeInForce.Day,
    },
    parent: "accounts/01HBRQ5BW6ZAY4BNWP4GWRD80X",
    rejectInitiator: RejectInitiator.Firm,
  },
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                | Example                                                                                                    |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `accountId`                                                                                                | *string*                                                                                                   | :heavy_check_mark:                                                                                         | The account id.                                                                                            | 01HBRQ5BW6ZAY4BNWP4GWRD80X                                                                                 |
| `reportRejectedOrderRequestCreate`                                                                         | [components.ReportRejectedOrderRequestCreate](../../models/components/reportrejectedorderrequestcreate.md) | :heavy_check_mark:                                                                                         | N/A                                                                                                        |                                                                                                            |