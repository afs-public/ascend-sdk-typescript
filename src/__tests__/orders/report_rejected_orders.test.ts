import crypto from "crypto";
import { expect, test } from "vitest";
import * as components from "@apexfintechsolutions/ascend-sdk/models/components";
import { sdk } from "../utils/sdk";
import { alts_account_id } from "../alts";

// ReportRejectedOrder and ReportRejectedOptionOrder ask Apex to file a CAT
// report for an order the correspondent rejected before Apex assigned an order
// ID. They create no order. They run only when REPORT_REJECTED_ORDER_TESTS is
// "true", so a test run never files CAT reports unless asked to.
const enabled = process.env["REPORT_REJECTED_ORDER_TESTS"] === "true";
const account_id = process.env["REPORT_REJECTED_ORDER_ACCOUNT_ID"] ?? alts_account_id;

// The handler requires client_received_time < client_sent_time <
// cancel_confirmed_time, all within the last 7 days and not in the future.
function rejectionTimes() {
  const now = Date.now();
  return {
    received: new Date(now - 3 * 60 * 1000),
    sent: new Date(now - 2 * 60 * 1000),
    confirmed: new Date(now - 60 * 1000),
  };
}

function today(): { year: number; month: number; day: number } {
  const d = new Date();
  return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() };
}

test.skipIf(!enabled)("Orders Report Rejected Order", async () => {
  const times = rejectionTimes();
  const result = await sdk.orders.reportRejectedOrder(
    {
      parent: `accounts/${account_id}`,
      order: {
        assetType: components.AssetType.Equity,
        clientOrderId: crypto.randomUUID(),
        identifier: "SBUX",
        identifierType: components.IdentifierType.Symbol,
        side: components.Side.Buy,
        orderType: components.OrderType.Market,
        quantity: { value: "1" },
        timeInForce: components.TimeInForce.Day,
        orderDate: today(),
        clientReceivedTime: times.received,
        clientSentTime: times.sent,
      },
      cancelConfirmedTime: times.confirmed,
      rejectInitiator: components.RejectInitiator.Firm,
      rejectReason: "SDK test",
    },
    account_id,
  );
  expect(result.httpMeta.response.status).toBe(200);
});

test.skipIf(!enabled)("Option Orders Report Rejected Option Order", async () => {
  const times = rejectionTimes();
  const result = await sdk.optionOrders.reportRejectedOptionOrder(
    {
      parent: `accounts/${account_id}`,
      optionOrder: {
        brokerCapacity: components.OptionOrderCreateBrokerCapacity.Agency,
        clientOrderId: crypto.randomUUID(),
        currencyCode: "USD",
        legs: [
          {
            assetType: components.OptionOrderLegCreateAssetType.Option,
            identifier: "SBUX250221C00084000",
            identifierType: components.OptionOrderLegCreateIdentifierType.Osi,
            ratioQuantity: 1,
            side: components.OptionOrderLegCreateSide.Buy,
            sideModifier: components.SideModifier.Open,
          },
        ],
        limitPrice: { value: "5.00" },
        orderDate: today(),
        orderType: components.OptionOrderCreateOrderType.Limit,
        priceDirection: components.PriceDirection.Debit,
        quantity: { value: "1" },
        timeInForce: components.OptionOrderCreateTimeInForce.Day,
        clientReceivedTime: times.received,
        clientSentTime: times.sent,
      },
      cancelConfirmedTime: times.confirmed,
      rejectInitiator:
        components.ReportRejectedOptionOrderRequestCreateRejectInitiator.Firm,
      rejectReason: "SDK test",
    },
    account_id,
  );
  expect(result.httpMeta.response.status).toBe(200);
});
