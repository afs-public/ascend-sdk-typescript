import { expect, test } from "vitest";
import { sdk } from "../utils/sdk";

// The pre-IPO company the generated PreIpoCompanies tests already use in UAT.
const preIpoCompanyId =
  process.env["PRE_IPO_COMPANY_ID"] ?? "74c41a5b-b5e0-4509-964f-ca2de584c052";

let priceId: string | undefined;

test("Pre IPO Prices List Pre Ipo Company Prices", async () => {
  const result = await sdk.preIPOPrices.listPreIpoCompanyPrices(
    preIpoCompanyId,
    25,
  );
  expect(result.httpMeta.response.status).toBe(200);
  const prices = result.listPreIpoCompanyPricesResponse?.preIpoCompanyPrices ?? [];
  for (const price of prices) {
    expect(price.preIpoCompanyId).toBe(preIpoCompanyId);
  }
  priceId = prices[0]?.priceId;
});

test("Pre IPO Prices Get Pre Ipo Company Price", async (ctx) => {
  if (!priceId) {
    ctx.skip(`No prices are listed for pre-IPO company ${preIpoCompanyId} in UAT`);
  }
  const result = await sdk.preIPOPrices.getPreIpoCompanyPrice(
    preIpoCompanyId,
    priceId,
  );
  expect(result.httpMeta.response.status).toBe(200);
  expect(result.preIpoCompanyPrice?.priceId).toBe(priceId);
});
