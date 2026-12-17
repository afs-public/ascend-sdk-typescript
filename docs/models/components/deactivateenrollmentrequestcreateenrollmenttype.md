# DeactivateEnrollmentRequestCreateEnrollmentType

**Field Dependencies:**

Required if `enrollment_id` is not present.

Otherwise, must be empty.

## Example Usage

```typescript
import { DeactivateEnrollmentRequestCreateEnrollmentType } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: DeactivateEnrollmentRequestCreateEnrollmentType =
  DeactivateEnrollmentRequestCreateEnrollmentType.CashFdicCashSweep;
```

## Values

This is an open enum. Unrecognized values will be captured as the `Unrecognized<string>` branded type.

| Name                                     | Value                                    |
| ---------------------------------------- | ---------------------------------------- |
| `EnrollmentTypeUnspecified`              | ENROLLMENT_TYPE_UNSPECIFIED              |
| `RegistrationIndividual`                 | REGISTRATION_INDIVIDUAL                  |
| `LendingLimitedPurposeMargin`            | LENDING_LIMITED_PURPOSE_MARGIN           |
| `LendingFullyPaidStockLoan`              | LENDING_FULLY_PAID_STOCK_LOAN            |
| `BeneficiaryDesignation`                 | BENEFICIARY_DESIGNATION                  |
| `RegistrationJointWros`                  | REGISTRATION_JOINT_WROS                  |
| `RegistrationJointTic`                   | REGISTRATION_JOINT_TIC                   |
| `RegistrationJointTbe`                   | REGISTRATION_JOINT_TBE                   |
| `RegistrationJointCp`                    | REGISTRATION_JOINT_CP                    |
| `RegistrationEstate`                     | REGISTRATION_ESTATE                      |
| `RegistrationIraTraditional`             | REGISTRATION_IRA_TRADITIONAL             |
| `RegistrationIraSimple`                  | REGISTRATION_IRA_SIMPLE                  |
| `RegistrationIraSep`                     | REGISTRATION_IRA_SEP                     |
| `RegistrationIraRoth`                    | REGISTRATION_IRA_ROTH                    |
| `RegistrationIraRollover`                | REGISTRATION_IRA_ROLLOVER                |
| `RegistrationTrust`                      | REGISTRATION_TRUST                       |
| `RegistrationCorporation`                | REGISTRATION_CORPORATION                 |
| `RegistrationLlc`                        | REGISTRATION_LLC                         |
| `RegistrationPartnership`                | REGISTRATION_PARTNERSHIP                 |
| `CashFdicCashSweep`                      | CASH_FDIC_CASH_SWEEP                     |
| `RetirementBeneficiaryDesignation`       | RETIREMENT_BENEFICIARY_DESIGNATION       |
| `DividendReinvestmentPlan`               | DIVIDEND_REINVESTMENT_PLAN               |
| `RegistrationIraBeneficiaryTraditional`  | REGISTRATION_IRA_BENEFICIARY_TRADITIONAL |
| `RegistrationIraBeneficiaryRoth`         | REGISTRATION_IRA_BENEFICIARY_ROTH        |
| `RegistrationIndividualForeign`          | REGISTRATION_INDIVIDUAL_FOREIGN          |
| `RegistrationCustodial`                  | REGISTRATION_CUSTODIAL                   |
| `RegTMargin`                             | REG_T_MARGIN                             |
| `VirtualAccountNumber`                   | VIRTUAL_ACCOUNT_NUMBER                   |
| `RegistrationFutures`                    | REGISTRATION_FUTURES                     |
| `EventContractsKalshi`                   | EVENT_CONTRACTS_KALSHI                   |
| `RegistrationCustodialIraRoth`           | REGISTRATION_CUSTODIAL_IRA_ROTH          |
| `RegistrationHoldingsGroup`              | REGISTRATION_HOLDINGS_GROUP              |
| -                                        | `Unrecognized<string>`                   |