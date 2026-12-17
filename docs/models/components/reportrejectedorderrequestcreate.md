# ReportRejectedOrderRequestCreate

The request message for reporting a rejected order.

## Example Usage

```typescript
import {
  AssetType,
  OrderCreateIdentifierType,
  OrderType,
  RejectInitiator,
  ReportRejectedOrderRequestCreate,
  Side,
  TimeInForce,
} from "@apexfintechsolutions/ascend-sdk/models/components";

let value: ReportRejectedOrderRequestCreate = {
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
};
```

## Fields

| Field                                                                                                                                                                                      | Type                                                                                                                                                                                       | Required                                                                                                                                                                                   | Description                                                                                                                                                                                | Example                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `cancelConfirmedTime`                                                                                                                                                                      | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                                                                              | :heavy_check_mark:                                                                                                                                                                         | Correspondent-side timestamp when the rejection was confirmed. Must satisfy: Order.client_received_time < Order.client_sent_time < cancel_confirmed_time. Maps to CAT CANCEL_CONFIRM_TIME. | 2025-12-13T15:28:17.262732Z                                                                                                                                                                |
| `order`                                                                                                                                                                                    | [components.OrderCreate](../../models/components/ordercreate.md)                                                                                                                           | :heavy_check_mark:                                                                                                                                                                         | The message describing an order                                                                                                                                                            |                                                                                                                                                                                            |
| `parent`                                                                                                                                                                                   | *string*                                                                                                                                                                                   | :heavy_check_mark:                                                                                                                                                                         | The parent resource for this rejected order report. Format: accounts/{account_id}                                                                                                          | accounts/01HBRQ5BW6ZAY4BNWP4GWRD80X                                                                                                                                                        |
| `rejectInitiator`                                                                                                                                                                          | [components.RejectInitiator](../../models/components/rejectinitiator.md)                                                                                                                   | :heavy_check_mark:                                                                                                                                                                         | Who initiated the rejection. Maps to CAT MEOC initiator field. FIRM = the correspondent rejected the order. CLIENT = the end investor or introducing broker-dealer cancelled.              | FIRM                                                                                                                                                                                       |
| `rejectReason`                                                                                                                                                                             | *string*                                                                                                                                                                                   | :heavy_minus_sign:                                                                                                                                                                         | The reason the order was rejected. If the order reached Apex, use the reason from the error response to correlate with Apex's records. Not required for CAT filing.                        | AGGRESSIVE_LIMIT_PRICE                                                                                                                                                                     |