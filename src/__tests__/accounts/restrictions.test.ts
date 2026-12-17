import { expect, test } from "vitest";
import { sdk } from "../utils/sdk";
import { alts_account_id } from "../alts";

test("Account Management List Restrictions", async () => {
  const result = await sdk.accountManagement.listRestrictions({
    accountId: alts_account_id,
    pageSize: 50,
    filter: "active == true",
  });
  expect(result.httpMeta.response.status).toBe(200);
  for (const restriction of result.listRestrictionsResponse?.restrictions ?? []) {
    expect(restriction.active).toBe(true);
  }
});
