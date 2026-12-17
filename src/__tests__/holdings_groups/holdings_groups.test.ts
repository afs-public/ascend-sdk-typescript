import crypto from "crypto";
import { describe, expect, test } from "vitest";
import * as components from "@apexfintechsolutions/ascend-sdk/models/components";
import * as errors from "@apexfintechsolutions/ascend-sdk/models/errors";
import { sdk } from "../utils/sdk";

// A holdings group can only be created under a parent Foreign Consolidated
// Account (FCA) that is on the correspondent's HoldingsGroupParentAccounts
// allow-list, for a correspondent with RegistrationHoldingsGroup enabled, with
// a legal entity that belongs to the same correspondent (see
// accounts/docs/holdings-groups-reference.md, "Create a HoldingsGroup in a
// lower environment"). The SDK test correspondent is not set up for this yet,
// so these tests run only when that setup is supplied.
const parentAccountId = process.env["HOLDINGS_GROUP_PARENT_ACCOUNT_ID"] ?? "";
const legalEntityId = process.env["HOLDINGS_GROUP_LEGAL_ENTITY_ID"] ?? "";
const accountGroupId = process.env["ACCOUNT_GROUP_ID"] ?? "";
const correspondentId = process.env["CORRESPONDENT_ID"] ?? "";
const configured = !!(parentAccountId && legalEntityId && accountGroupId);

const NOT_FOUND = 5;

function lastSegment(name: string | undefined): string {
  return name?.split("/").pop() ?? "";
}

describe.skipIf(!configured)("Holdings Groups", () => {
  let holdingsGroupId = "";
  let holdingsGroupName = "";

  async function createDeposit(): Promise<components.HoldingsGroupDeposit> {
    const result = await sdk.holdingsGroupTransfers.createHoldingsGroupDeposit(
      { amount: { value: "100.00" }, clientTransferId: crypto.randomUUID() },
      holdingsGroupId,
    );
    expect(result.httpMeta.response.status).toBe(200);
    expect(result.holdingsGroupDeposit?.name).toBeTruthy();
    return result.holdingsGroupDeposit!;
  }

  async function createWithdrawal(): Promise<components.HoldingsGroupWithdrawal> {
    const result = await sdk.holdingsGroupTransfers.createHoldingsGroupWithdrawal(
      { amount: { value: "1.00" }, clientTransferId: crypto.randomUUID() },
      holdingsGroupId,
    );
    expect(result.httpMeta.response.status).toBe(200);
    expect(result.holdingsGroupWithdrawal?.name).toBeTruthy();
    return result.holdingsGroupWithdrawal!;
  }

  test("Holdings Group Management Create Holdings Group", async () => {
    const result = await sdk.holdingsGroupManagement.createHoldingsGroup({
      holdingsGroup: { accountGroupId },
      legalEntityId,
      parentAccountId,
    });
    expect(result.httpMeta.response.status).toBe(200);
    holdingsGroupId = result.holdingsGroup?.holdingsGroupId ?? "";
    holdingsGroupName = result.holdingsGroup?.name ?? "";
    expect(holdingsGroupId).toBeTruthy();
    expect(holdingsGroupName).toBe(`holdingsGroups/${holdingsGroupId}`);
  });

  test("Holdings Group Management Get Holdings Group", async () => {
    const result = await sdk.holdingsGroupManagement.getHoldingsGroup(
      holdingsGroupId,
    );
    expect(result.httpMeta.response.status).toBe(200);
    expect(result.holdingsGroup?.holdingsGroupId).toBe(holdingsGroupId);
  });

  test("Holdings Group Management List Holdings Groups", async () => {
    const result = await sdk.holdingsGroupManagement.listHoldingsGroups(25);
    expect(result.httpMeta.response.status).toBe(200);
    expect(result.listHoldingsGroupsResponse?.holdingsGroups?.length ?? 0)
      .toBeGreaterThan(0);
  });

  // Create applies the HOLDINGS_GROUP_PENDING_TREATY_BENEFITS restriction;
  // enrolling with the tax metadata lifts it.
  test("Holdings Group Management Enroll Holdings Group", async () => {
    const result = await sdk.holdingsGroupManagement.enrollHoldingsGroup(
      {
        name: holdingsGroupName,
        enrollment: {
          type: components.EnrollmentCreateType.RegistrationHoldingsGroup,
          holdingsGroupEnrollmentMetadata: {
            legalTaxRegionCode: "GB",
            treatyRegionCode: "GB",
            treatyBenefitsRequested: true,
            w8Certified: true,
          },
        },
      },
      holdingsGroupId,
    );
    expect(result.httpMeta.response.status).toBe(200);
  });

  test("Holdings Group Management List Restrictions", async () => {
    const result = await sdk.holdingsGroupManagement.listRestrictions({
      holdingsGroupId,
      pageSize: 50,
    });
    expect(result.httpMeta.response.status).toBe(200);
  });

  test("Holdings Group Transfers Deposit Create, Get and Cancel", async () => {
    const deposit = await createDeposit();
    const depositId = lastSegment(deposit.name);

    const got = await sdk.holdingsGroupTransfers.getHoldingsGroupDeposit(
      holdingsGroupId,
      depositId,
    );
    expect(got.httpMeta.response.status).toBe(200);
    expect(got.holdingsGroupDeposit?.name).toBe(deposit.name);

    const canceled = await sdk.holdingsGroupTransfers.cancelHoldingsGroupDeposit(
      { name: deposit.name!, reason: "SDK test" },
      holdingsGroupId,
      depositId,
    );
    expect(canceled.httpMeta.response.status).toBe(200);
  });

  test("Test Simulation Force Approve Holdings Group Deposit", async () => {
    const deposit = await createDeposit();
    const result = await sdk.testSimulation.forceApproveHoldingsGroupDeposit(
      { name: deposit.name! },
      holdingsGroupId,
      lastSegment(deposit.name),
    );
    expect(result.httpMeta.response.status).toBe(200);
  });

  test("Test Simulation Force Reject Holdings Group Deposit", async () => {
    const deposit = await createDeposit();
    const result = await sdk.testSimulation.forceRejectHoldingsGroupDeposit(
      { name: deposit.name!, reason: "SDK test" },
      holdingsGroupId,
      lastSegment(deposit.name),
    );
    expect(result.httpMeta.response.status).toBe(200);
  });

  // The force-approved deposit above funds these withdrawals.
  test("Holdings Group Transfers Withdrawal Create, Get and Cancel", async () => {
    const withdrawal = await createWithdrawal();
    const withdrawalId = lastSegment(withdrawal.name);

    const got = await sdk.holdingsGroupTransfers.getHoldingsGroupWithdrawal(
      holdingsGroupId,
      withdrawalId,
    );
    expect(got.httpMeta.response.status).toBe(200);
    expect(got.holdingsGroupWithdrawal?.name).toBe(withdrawal.name);

    const canceled = await sdk.holdingsGroupTransfers.cancelHoldingsGroupWithdrawal(
      { name: withdrawal.name!, reason: "SDK test" },
      holdingsGroupId,
      withdrawalId,
    );
    expect(canceled.httpMeta.response.status).toBe(200);
  });

  test("Test Simulation Force Approve Holdings Group Withdrawal", async () => {
    const withdrawal = await createWithdrawal();
    const result = await sdk.testSimulation.forceApproveHoldingsGroupWithdrawal(
      { name: withdrawal.name! },
      holdingsGroupId,
      lastSegment(withdrawal.name),
    );
    expect(result.httpMeta.response.status).toBe(200);
  });

  test("Test Simulation Force Reject Holdings Group Withdrawal", async () => {
    const withdrawal = await createWithdrawal();
    const result = await sdk.testSimulation.forceRejectHoldingsGroupWithdrawal(
      { name: withdrawal.name!, reason: "SDK test" },
      holdingsGroupId,
      lastSegment(withdrawal.name),
    );
    expect(result.httpMeta.response.status).toBe(200);
  });

  // A report exists only once the holdings group batch for that date has run,
  // so NOT_FOUND is an expected answer for an arbitrary date.
  test("Holdings Group Transfers Locate Holdings Group Report", async (ctx) => {
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
    try {
      const result = await sdk.holdingsGroupTransfers.locateHoldingsGroupReport({
        correspondentId,
        processDateYear: yesterday.getFullYear(),
        processDateMonth: yesterday.getMonth() + 1,
        processDateDay: yesterday.getDate(),
      });
      expect(result.httpMeta.response.status).toBe(200);
    } catch (err) {
      if (err instanceof errors.Status && err.code === NOT_FOUND) {
        ctx.skip("No holdings group report exists for yesterday's process date");
      }
      throw err;
    }
  });

  test("Holdings Group Management List Available Enrollments", async () => {
    const result = await sdk.holdingsGroupManagement.listAvailableEnrollments(
      holdingsGroupId,
      50,
    );
    expect(result.httpMeta.response.status).toBe(200);
    expect(result.listAvailableEnrollmentsResponse).toBeDefined();
  });

  test("Holdings Group Management List Enrollments", async () => {
    const result = await sdk.holdingsGroupManagement.listEnrollments(
      holdingsGroupId,
      50,
    );
    expect(result.httpMeta.response.status).toBe(200);
    // The Enroll test above added the REGISTRATION_HOLDINGS_GROUP enrollment.
    const types = (result.listEnrollmentsResponse?.enrollments ?? []).map(
      (e) => e.type,
    );
    expect(types).toContain(components.EnrollmentType1.RegistrationHoldingsGroup);
  });

  test("Holdings Group Management List Entitlements", async () => {
    const result = await sdk.holdingsGroupManagement.listEntitlements(
      holdingsGroupId,
      50,
    );
    expect(result.httpMeta.response.status).toBe(200);
    expect(result.listEntitlementsResponse).toBeDefined();
  });

  // Uses the same integrator-administered code as the account restriction
  // tests, and ends it straight away so it does not affect the close below.
  test("Holdings Group Management Create and End Restriction", async () => {
    const created = await sdk.holdingsGroupManagement.createRestriction(
      {
        createReason: "SDK test: create holdings group restriction",
        restrictionCode: "TRADING_LIQUIDATION_ONLY_BY_CORRESPONDENT",
      },
      holdingsGroupId,
    );
    expect(created.httpMeta.response.status).toBe(200);
    // A restriction is identified by its code.
    const restrictionId = created.restriction?.restrictionCode ?? "";
    expect(restrictionId).toBe("TRADING_LIQUIDATION_ONLY_BY_CORRESPONDENT");
    expect(created.restriction?.active).toBe(true);

    const ended = await sdk.holdingsGroupManagement.endRestriction(
      { reason: "SDK test: end holdings group restriction" },
      holdingsGroupId,
      restrictionId,
    );
    expect(ended.httpMeta.response.status).toBe(200);
  });

  // The REGISTRATION_HOLDINGS_GROUP enrollment is what makes the group usable,
  // so only another active enrollment is safe to deactivate. A new group
  // usually has none, in which case the test skips.
  test("Holdings Group Management Deactivate Enrollment", async (ctx) => {
    const listed = await sdk.holdingsGroupManagement.listEnrollments(
      holdingsGroupId,
      50,
    );
    const candidate = (listed.listEnrollmentsResponse?.enrollments ?? []).find(
      (e) =>
        e.state === components.EnrollmentState.Active &&
        e.type !== components.EnrollmentType1.RegistrationHoldingsGroup &&
        !!e.enrollmentId,
    );
    if (!candidate) {
      ctx.skip(
        "The holdings group has no active enrollment other than REGISTRATION_HOLDINGS_GROUP to deactivate",
      );
      return;
    }
    const result = await sdk.holdingsGroupManagement.deactivateEnrollment(
      { enrollmentId: candidate.enrollmentId },
      holdingsGroupId,
    );
    expect(result.httpMeta.response.status).toBe(200);
    expect(result.enrollment?.enrollmentId).toBe(candidate.enrollmentId);
  });

  test("Holdings Group Management Close Holdings Group", async () => {
    const result = await sdk.holdingsGroupManagement.closeHoldingsGroup(
      { name: holdingsGroupName },
      holdingsGroupId,
    );
    expect(result.httpMeta.response.status).toBe(200);
  });
});

if (!configured) {
  test.skip(
    "Holdings group tests need HOLDINGS_GROUP_PARENT_ACCOUNT_ID, HOLDINGS_GROUP_LEGAL_ENTITY_ID and ACCOUNT_GROUP_ID for a correspondent set up for holdings groups",
    () => {},
  );
}
