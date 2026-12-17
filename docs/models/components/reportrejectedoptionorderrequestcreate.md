# ReportRejectedOptionOrderRequestCreate

The request message for reporting a rejected option order.

## Example Usage

```typescript
import {
  OptionOrderCreateBrokerCapacity,
  OptionOrderCreateOrderType,
  OptionOrderCreateTimeInForce,
  PriceDirection,
  ReportRejectedOptionOrderRequestCreate,
  ReportRejectedOptionOrderRequestCreateRejectInitiator,
} from "@apexfintechsolutions/ascend-sdk/models/components";

let value: ReportRejectedOptionOrderRequestCreate = {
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
};
```

## Fields

| Field                                                                                                                                                                                                    | Type                                                                                                                                                                                                     | Required                                                                                                                                                                                                 | Description                                                                                                                                                                                              | Example                                                                                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cancelConfirmedTime`                                                                                                                                                                                    | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                                                                                            | :heavy_check_mark:                                                                                                                                                                                       | Correspondent-side timestamp when the rejection was confirmed. Maps to CAT CANCEL_CONFIRM_TIME. Must satisfy: option_order.client_received_time < option_order.client_sent_time < cancel_confirmed_time. | 2026-08-11T14:30:00.900Z                                                                                                                                                                                 |
| `optionOrder`                                                                                                                                                                                            | [components.OptionOrderCreate](../../models/components/optionordercreate.md)                                                                                                                             | :heavy_check_mark:                                                                                                                                                                                       | The message describing an option order                                                                                                                                                                   |                                                                                                                                                                                                          |
| `parent`                                                                                                                                                                                                 | *string*                                                                                                                                                                                                 | :heavy_check_mark:                                                                                                                                                                                       | The parent resource for this rejected option order report. Format: accounts/{account_id}                                                                                                                 | accounts/01HBRQ5BW6ZAY4BNWP4GWRD80X                                                                                                                                                                      |
| `rejectInitiator`                                                                                                                                                                                        | [components.ReportRejectedOptionOrderRequestCreateRejectInitiator](../../models/components/reportrejectedoptionorderrequestcreaterejectinitiator.md)                                                     | :heavy_check_mark:                                                                                                                                                                                       | Who initiated the rejection. Maps to CAT MOOC initiator field. FIRM = the correspondent rejected the option order. CLIENT = the end investor or introducing broker-dealer cancelled.                     | FIRM                                                                                                                                                                                                     |
| `rejectReason`                                                                                                                                                                                           | *string*                                                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                                                       | The reason the option order was rejected. If the option order reached Apex, use the reason from the error response to correlate with Apex's records. Not required for CAT filing.                        | AGGRESSIVE_LIMIT_PRICE                                                                                                                                                                                   |