import { expect, test } from "vitest";
import * as components from "@apexfintechsolutions/ascend-sdk/models/components";
import { sdk } from "../utils/sdk";
import { alts_account_id } from "../alts";

let offeringId: string | undefined;
let preIpoCompanyId: string | undefined;
let indicationOfInterestId: string | undefined;

test("Alternative Prospective Offerings List Alternative Prospective Offerings", async () => {
  const result = await sdk.alternativeProspectiveOfferings
    .listAlternativeProspectiveOfferings(25);
  expect(result.httpMeta.response.status).toBe(200);
  const offerings = result.listAlternativeProspectiveOfferingsResponse
    ?.alternativeProspectiveOfferings ?? [];
  const offering = offerings.find((o) =>
    o.alternativeProspectiveOfferingId && o.preIpoCompanyId
  );
  offeringId = offering?.alternativeProspectiveOfferingId;
  preIpoCompanyId = offering?.preIpoCompanyId;
});

test("Alternative Prospective Offerings Get Alternative Prospective Offering", async (ctx) => {
  if (!offeringId) {
    ctx.skip("No prospective offerings are listed in UAT");
  }
  const result = await sdk.alternativeProspectiveOfferings
    .getAlternativeProspectiveOffering(offeringId);
  expect(result.httpMeta.response.status).toBe(200);
  expect(result.alternativeProspectiveOffering?.alternativeProspectiveOfferingId)
    .toBe(offeringId);
});

// A prospective offering's indication of interest targets the offering's
// pre-IPO company (IndicationOfInterestServiceImpl maps PROSPECTIVE_OFFERING
// to the PRE_IPO_COMPANY target asset type).
test("Indication Of Interests Create Indication Of Interest", async (ctx) => {
  if (!preIpoCompanyId) {
    ctx.skip("No prospective offering with a pre-IPO company is listed in UAT");
  }
  const request: components.IndicationOfInterestCreate = {
    amount: { value: "10000.00" },
    companyId: preIpoCompanyId,
    offeringType: components.OfferingType.ProspectiveOffering,
  };
  const result = await sdk.indicationOfInterests.createIndicationOfInterest(
    request,
    alts_account_id,
  );
  expect(result.httpMeta.response.status).toBe(200);
  expect(result.indicationOfInterest?.companyId).toBe(preIpoCompanyId);
  indicationOfInterestId = result.indicationOfInterest?.indicationOfInterestId;
  expect(indicationOfInterestId).toBeTruthy();
});

test("Indication Of Interests Get Indication Of Interest", async (ctx) => {
  if (!indicationOfInterestId) {
    ctx.skip("No indication of interest was created");
  }
  const result = await sdk.indicationOfInterests.getIndicationOfInterest(
    alts_account_id,
    indicationOfInterestId,
  );
  expect(result.httpMeta.response.status).toBe(200);
  expect(result.indicationOfInterest?.indicationOfInterestId).toBe(
    indicationOfInterestId,
  );
});

test("Indication Of Interests List Indication Of Interests", async (ctx) => {
  if (!indicationOfInterestId) {
    ctx.skip("No indication of interest was created");
  }
  const result = await sdk.indicationOfInterests.listIndicationOfInterests(
    alts_account_id,
    100,
  );
  expect(result.httpMeta.response.status).toBe(200);
  const ids = (result.listIndicationOfInterestsResponse?.indicationOfInterests ?? [])
    .map((ioi) => ioi.indicationOfInterestId);
  expect(ids).toContain(indicationOfInterestId);
});

test("Indication Of Interests Update Indication Of Interest", async (ctx) => {
  if (!indicationOfInterestId) {
    ctx.skip("No indication of interest was created");
  }
  const result = await sdk.indicationOfInterests.updateIndicationOfInterest(
    { amount: { value: "15000.00" } },
    alts_account_id,
    indicationOfInterestId,
    "amount",
  );
  expect(result.httpMeta.response.status).toBe(200);
  expect(Number(result.indicationOfInterest?.amount?.value)).toBe(15000);
});

test("Indication Of Interests Delete Indication Of Interest", async (ctx) => {
  if (!indicationOfInterestId) {
    ctx.skip("No indication of interest was created");
  }
  const result = await sdk.indicationOfInterests.deleteIndicationOfInterest(
    alts_account_id,
    indicationOfInterestId,
  );
  expect(result.httpMeta.response.status).toBe(200);
});
