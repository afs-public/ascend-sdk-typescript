# Introducing the Apex Typescript SDK

In today's fast-paced digital ecosystem, developers need tools that not only streamline the development process but also unlock new possibilities for innovation and efficiency.

Enter the Apex Typescript SDK, a cutting-edge software development kit designed to empower fintech app developers like never before.
With our SDK, you can more easily integrate new account creation, optimize trading, and elevate your applications with realtime buying power, all through a seamless SDK interface.

Whether you're building complex, data-driven platforms or simplified, user-centric applications, Apex Typescript SDK was created to offer the flexibility, power, and ease of use to bring your visions to life faster and more effectively.
Join us in redefining the boundaries of what your applications can achieve.
Start your journey with Apex today.

## SDK Installation

### NPM

```bash
npm add @apexfintechsolutions/ascend-sdk
```

### PNPM

```bash
pnpm add @apexfintechsolutions/ascend-sdk
```

### Bun

```bash
bun add @apexfintechsolutions/ascend-sdk
```

### Yarn

```bash
yarn add @apexfintechsolutions/ascend-sdk zod

# Note that Yarn does not install peer dependencies automatically. You will need
# to install zod as shown above.
```

<!-- No SDK Installation [installation] -->

## Supported JavaScript Runtimes

This SDK is intended to be used in JavaScript runtimes that support the following features:

* [Web Fetch API][web-fetch]
* [Web Streams API](web-streams) and in particular `ReadableStream`
* [Async iterables][async-iter] using `Symbol.asyncIterator`

[web-fetch]: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API
[web-streams]: https://developer.mozilla.org/en-US/docs/Web/API/Streams_API
[async-iter]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols#the_async_iterator_and_async_iterable_protocols

Runtime environments that are explicitly supported are:

- Evergreen browsers which include: Chrome, Safari, Edge, Firefox
- Node.js active and maintenance LTS releases
    - Currently, this is v18 and v20
- Bun v1 and above
- Deno v1.39
    - Note that Deno does not currently have native support for streaming file uploads backed by the filesystem ([issue link][deno-file-streaming])

[deno-file-streaming]: https://github.com/denoland/deno/issues/11018

<!-- No Requirements [requirements] -->

## Initializing the SDK

The following sample shows how to initialise the SDK, using the API Key and Service Account Credentials you received during sign-up:
```typescript
import {Apexascend} from "@apexfintechsolutions/ascend-sdk";

const apexascend = new Apexascend({
    security: {
        apiKey: "ABCDEFGHIJ0123456789abcdefghij0123456789",
        serviceAccountCreds: {
            privateKey: "-----BEGIN PRIVATE KEY--{OMITTED FOR BREVITY}",
            name: "FinFirm",
            organization: "correspondents/00000000-0000-0000-0000-000000000000",
            type: "serviceAccount",
        },
    },
});

async function run() {
    // With an instance of the SDK, invoke any operation e.g.
    let resp = await apexascend.accountCreation.getAccount("VALID_ACCOUNT_ID");
    console.log(resp);
}

run();
```

<!-- No SDK Example Usage [usage] -->

<!-- Start Error Handling [errors] -->
## Error Handling

[`ApexascendError`](./src/models/errors/apexascenderror.ts) is the base class for all HTTP error responses. It has the following properties:

| Property                  | Type       | Description                                                                             |
| ------------------------- | ---------- | --------------------------------------------------------------------------------------- |
| `error.message`           | `string`   | Error message                                                                           |
| `error.httpMeta.response` | `Response` | HTTP response. Access to headers and more.                                              |
| `error.httpMeta.request`  | `Request`  | HTTP request. Access to headers and more.                                               |
| `error.data$`             |            | Optional. Some errors may contain structured data. [See Error Classes](#error-classes). |

### Example
```typescript
import { Apexascend } from "@apexfintechsolutions/ascend-sdk";
import * as errors from "@apexfintechsolutions/ascend-sdk/models/errors";

const apexascend = new Apexascend({
  security: {
    apiKey: "ABCDEFGHIJ0123456789abcdefghij0123456789",
    serviceAccountCreds: {
      privateKey: "-----BEGIN PRIVATE KEY--{OMITTED FOR BREVITY}",
      name: "FinFirm",
      organization: "correspondents/00000000-0000-0000-0000-000000000000",
      type: "serviceAccount",
    },
  },
});

async function run() {
  try {
    const result = await apexascend.accountCreation.getAccount(
      "01HC3MAQ4DR9QN1V8MJ4CN1HMK",
    );

    console.log(result);
  } catch (error) {
    // The base class for HTTP error responses
    if (error instanceof errors.ApexascendError) {
      console.log(error.message);
      console.log(error.httpMeta.response.status);
      console.log(error.httpMeta.response.headers);
      console.log(error.httpMeta.request);

      // Depending on the method different errors may be thrown
      if (error instanceof errors.Status) {
        console.log(error.data$.code); // number
        console.log(error.data$.details); // Any[]
        console.log(error.data$.message); // string
      }
    }
  }
}

run();

```

### Error Classes
**Primary errors:**
* [`ApexascendError`](./src/models/errors/apexascenderror.ts): The base class for HTTP error responses.
  * [`Status`](./src/models/errors/status.ts): The status message serves as the general-purpose service error message. Each status message includes a gRPC error code, error message, and error details. *

<details><summary>Less common errors (6)</summary>

<br />

**Network errors:**
* [`ConnectionError`](./src/models/errors/httpclienterrors.ts): HTTP client was unable to make a request to a server.
* [`RequestTimeoutError`](./src/models/errors/httpclienterrors.ts): HTTP request timed out due to an AbortSignal signal.
* [`RequestAbortedError`](./src/models/errors/httpclienterrors.ts): HTTP request was aborted by the client.
* [`InvalidRequestError`](./src/models/errors/httpclienterrors.ts): Any input used to create a request is invalid.
* [`UnexpectedClientError`](./src/models/errors/httpclienterrors.ts): Unrecognised or unexpected error.


**Inherit from [`ApexascendError`](./src/models/errors/apexascenderror.ts)**:
* [`ResponseValidationError`](./src/models/errors/responsevalidationerror.ts): Type mismatch between the data returned from the server and the structure expected by the SDK. See `error.rawValue` for the raw value and `error.pretty()` for a nicely formatted multi-line string.

</details>

\* Check [the method documentation](#available-resources-and-operations) to see if the error is applicable.
<!-- End Error Handling [errors] -->

<!-- Start Server Selection [server] -->
## Server Selection

### Select Server by Name

You can override the default server globally by passing a server name to the `server: keyof typeof ServerList` optional parameter when initializing the SDK client instance. The selected server will then be used as the default on the operations that use it. This table lists the names associated with the available servers:

| Name   | Server                     | Description                |
| ------ | -------------------------- | -------------------------- |
| `uat`  | `https://uat.apexapis.com` | our uat environment        |
| `prod` | `https://api.apexapis.com` | our production environment |
| `sbx`  | `https://sbx.apexapis.com` | our sandbox environment    |

#### Example

```typescript
import { Apexascend } from "@apexfintechsolutions/ascend-sdk";

const apexascend = new Apexascend({
  server: "sbx",
  security: {
    apiKey: "ABCDEFGHIJ0123456789abcdefghij0123456789",
    serviceAccountCreds: {
      privateKey: "-----BEGIN PRIVATE KEY--{OMITTED FOR BREVITY}",
      name: "FinFirm",
      organization: "correspondents/00000000-0000-0000-0000-000000000000",
      type: "serviceAccount",
    },
  },
});

async function run() {
  const result = await apexascend.accountCreation.getAccount(
    "01HC3MAQ4DR9QN1V8MJ4CN1HMK",
  );

  console.log(result);
}

run();

```

### Override Server URL Per-Client

The default server can also be overridden globally by passing a URL to the `serverURL: string` optional parameter when initializing the SDK client instance. For example:
```typescript
import { Apexascend } from "@apexfintechsolutions/ascend-sdk";

const apexascend = new Apexascend({
  serverURL: "https://uat.apexapis.com",
  security: {
    apiKey: "ABCDEFGHIJ0123456789abcdefghij0123456789",
    serviceAccountCreds: {
      privateKey: "-----BEGIN PRIVATE KEY--{OMITTED FOR BREVITY}",
      name: "FinFirm",
      organization: "correspondents/00000000-0000-0000-0000-000000000000",
      type: "serviceAccount",
    },
  },
});

async function run() {
  const result = await apexascend.accountCreation.getAccount(
    "01HC3MAQ4DR9QN1V8MJ4CN1HMK",
  );

  console.log(result);
}

run();

```
<!-- End Server Selection [server] -->

<!-- Start Custom HTTP Client [http-client] -->
## Custom HTTP Client

The TypeScript SDK makes API calls using an `HTTPClient` that wraps the native
[Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API). This
client is a thin wrapper around `fetch` and provides the ability to attach hooks
around the request lifecycle that can be used to modify the request or handle
errors and response.

The `HTTPClient` constructor takes an optional `fetcher` argument that can be
used to integrate a third-party HTTP client or when writing tests to mock out
the HTTP client and feed in fixtures.

The following example shows how to use the `"beforeRequest"` hook to to add a
custom header and a timeout to requests and how to use the `"requestError"` hook
to log errors:

```typescript
import { Apexascend } from "@apexfintechsolutions/ascend-sdk";
import { HTTPClient } from "@apexfintechsolutions/ascend-sdk/lib/http";

const httpClient = new HTTPClient({
  // fetcher takes a function that has the same signature as native `fetch`.
  fetcher: (request) => {
    return fetch(request);
  }
});

httpClient.addHook("beforeRequest", (request) => {
  const nextRequest = new Request(request, {
    signal: request.signal || AbortSignal.timeout(5000)
  });

  nextRequest.headers.set("x-custom-header", "custom value");

  return nextRequest;
});

httpClient.addHook("requestError", (error, request) => {
  console.group("Request Error");
  console.log("Reason:", `${error}`);
  console.log("Endpoint:", `${request.method} ${request.url}`);
  console.groupEnd();
});

const sdk = new Apexascend({ httpClient });
```
<!-- End Custom HTTP Client [http-client] -->

<!-- No Authentication [security] -->

<!-- No Summary [summary] -->

<!-- No Table of Contents [toc] -->

<!-- Start Available Resources and Operations [operations] -->
## Available Resources and Operations

<details open>
<summary>Available methods</summary>

### [accountCreation](docs/sdks/accountcreation/README.md)

* [createAccount](docs/sdks/accountcreation/README.md#createaccount) - Create Account
* [getAccount](docs/sdks/accountcreation/README.md#getaccount) - Get Account

### [accountManagement](docs/sdks/accountmanagement/README.md)

* [listAccounts](docs/sdks/accountmanagement/README.md#listaccounts) - List Accounts
* [updateAccount](docs/sdks/accountmanagement/README.md#updateaccount) - Update Account
* [updateAccountGroup](docs/sdks/accountmanagement/README.md#updateaccountgroup) - Update Account Group
* [addParty](docs/sdks/accountmanagement/README.md#addparty) - Add Party
* [updateParty](docs/sdks/accountmanagement/README.md#updateparty) - Update Party
* [replaceParty](docs/sdks/accountmanagement/README.md#replaceparty) - Replace Party
* [removeParty](docs/sdks/accountmanagement/README.md#removeparty) - Remove Party
* [closeAccount](docs/sdks/accountmanagement/README.md#closeaccount) - Close Account
* [createTrustedContact](docs/sdks/accountmanagement/README.md#createtrustedcontact) - Create Trusted Contact
* [updateTrustedContact](docs/sdks/accountmanagement/README.md#updatetrustedcontact) - Update Trusted Contact
* [deleteTrustedContact](docs/sdks/accountmanagement/README.md#deletetrustedcontact) - Delete Trusted Contact
* [createInterestedParty](docs/sdks/accountmanagement/README.md#createinterestedparty) - Create Interested Party
* [updateInterestedParty](docs/sdks/accountmanagement/README.md#updateinterestedparty) - Update Interested Party
* [deleteInterestedParty](docs/sdks/accountmanagement/README.md#deleteinterestedparty) - Delete Interested Party
* [listAvailableRestrictions](docs/sdks/accountmanagement/README.md#listavailablerestrictions) - List Available Restrictions
* [listRestrictions](docs/sdks/accountmanagement/README.md#listrestrictions) - List Restrictions
* [createRestriction](docs/sdks/accountmanagement/README.md#createrestriction) - Create Restriction
* [endRestriction](docs/sdks/accountmanagement/README.md#endrestriction) - End Restriction
* [createNote](docs/sdks/accountmanagement/README.md#createnote) - Create Note (Account)
* [listNotes](docs/sdks/accountmanagement/README.md#listnotes) - List Notes (Account)
* [getNote](docs/sdks/accountmanagement/README.md#getnote) - Get Note (Account)

### [accountTransfers](docs/sdks/accounttransfers/README.md)

* [createTransfer](docs/sdks/accounttransfers/README.md#createtransfer) - Create Transfer
* [listTransfers](docs/sdks/accounttransfers/README.md#listtransfers) - List Transfers
* [acceptTransfer](docs/sdks/accounttransfers/README.md#accepttransfer) - Accept Transfer
* [rejectTransfer](docs/sdks/accounttransfers/README.md#rejecttransfer) - Reject Transfer
* [getTransfer](docs/sdks/accounttransfers/README.md#gettransfer) - Get Transfer
* [previewTransfer](docs/sdks/accounttransfers/README.md#previewtransfer) - Preview Transfer

### [achTransfers](docs/sdks/achtransfers/README.md)

* [createAchDeposit](docs/sdks/achtransfers/README.md#createachdeposit) - Create ACH Deposit
* [getAchDeposit](docs/sdks/achtransfers/README.md#getachdeposit) - Get ACH Deposit
* [cancelAchDeposit](docs/sdks/achtransfers/README.md#cancelachdeposit) - Cancel ACH Deposit
* [createAchWithdrawal](docs/sdks/achtransfers/README.md#createachwithdrawal) - Create ACH Withdrawal
* [getAchWithdrawal](docs/sdks/achtransfers/README.md#getachwithdrawal) - Get ACH Withdrawal
* [cancelAchWithdrawal](docs/sdks/achtransfers/README.md#cancelachwithdrawal) - Cancel ACH Withdrawal

### [alternativeAccountAccreditation](docs/sdks/alternativeaccountaccreditation/README.md)

* [getAccountAccreditation](docs/sdks/alternativeaccountaccreditation/README.md#getaccountaccreditation) - Get Account Accreditation
* [setAccountAccreditationType](docs/sdks/alternativeaccountaccreditation/README.md#setaccountaccreditationtype) - Set Account Accreditation

### [alternativeInvestmentDocuments](docs/sdks/alternativeinvestmentdocuments/README.md)

* [listAlternativeInvestmentDocuments](docs/sdks/alternativeinvestmentdocuments/README.md#listalternativeinvestmentdocuments) - List Alternative Investment Documents
* [getAlternativeInvestmentDocument](docs/sdks/alternativeinvestmentdocuments/README.md#getalternativeinvestmentdocument) - Get Alternative Investment Document
* [downloadAlternativeInvestmentDocument](docs/sdks/alternativeinvestmentdocuments/README.md#downloadalternativeinvestmentdocument) - Download Alternative Investment Documents

### [alternativeInvestments](docs/sdks/alternativeinvestments/README.md)

* [listAlternativeInvestments](docs/sdks/alternativeinvestments/README.md#listalternativeinvestments) - List Alternative Investment Assets
* [getAlternativeInvestment](docs/sdks/alternativeinvestments/README.md#getalternativeinvestment) - Get Alternative Investment Asset

### [alternativeOrders](docs/sdks/alternativeorders/README.md)

* [createAlternativeOrder](docs/sdks/alternativeorders/README.md#createalternativeorder) - Create Alternative Order
* [listAlternativeOrders](docs/sdks/alternativeorders/README.md#listalternativeorders) - List Alternative Orders
* [getAlternativeOrder](docs/sdks/alternativeorders/README.md#getalternativeorder) - Get Alternative Order
* [retrievePendingInvestorActions](docs/sdks/alternativeorders/README.md#retrievependinginvestoractions) - Get Pending Investor Actions
* [settleAlternativeOrder](docs/sdks/alternativeorders/README.md#settlealternativeorder) - Simulate Alternative Order Booking

### [alternativeProspectiveOfferings](docs/sdks/alternativeprospectiveofferings/README.md)

* [listAlternativeProspectiveOfferings](docs/sdks/alternativeprospectiveofferings/README.md#listalternativeprospectiveofferings) - List Prospective Offerings
* [getAlternativeProspectiveOffering](docs/sdks/alternativeprospectiveofferings/README.md#getalternativeprospectiveoffering) - Get Prospective Offering


### [assets](docs/sdks/assets/README.md)

* [listAssets](docs/sdks/assets/README.md#listassets) - List Assets
* [getAsset](docs/sdks/assets/README.md#getasset) - Get Asset
* [listAssetsCorrespondent](docs/sdks/assets/README.md#listassetscorrespondent) - List Assets (By Correspondent)
* [getAssetCorrespondent](docs/sdks/assets/README.md#getassetcorrespondent) - Get Asset (By Correspondent)

### [assetTradingConfig](docs/sdks/assettradingconfig/README.md)

* [getAssetTradingConfig](docs/sdks/assettradingconfig/README.md#getassettradingconfig) - Get Asset Trading Config
* [listAssetTradingConfigs](docs/sdks/assettradingconfig/README.md#listassettradingconfigs) - List Asset Trading Configs

### [authentication](docs/sdks/authentication/README.md)

* [generateServiceAccountToken](docs/sdks/authentication/README.md#generateserviceaccounttoken) - Generate Service Account Token
* [listSigningKeys](docs/sdks/authentication/README.md#listsigningkeys) - List Signing Keys

### [bankRelationships](docs/sdks/bankrelationships/README.md)

* [createBankRelationship](docs/sdks/bankrelationships/README.md#createbankrelationship) - Create Bank Relationship
* [listBankRelationships](docs/sdks/bankrelationships/README.md#listbankrelationships) - List Bank Relationships
* [getBankRelationship](docs/sdks/bankrelationships/README.md#getbankrelationship) - Get Bank Relationship
* [updateBankRelationship](docs/sdks/bankrelationships/README.md#updatebankrelationship) - Update Bank Relationship
* [cancelBankRelationship](docs/sdks/bankrelationships/README.md#cancelbankrelationship) - Cancel Bank Relationship
* [verifyMicroDeposits](docs/sdks/bankrelationships/README.md#verifymicrodeposits) - Verify Micro Deposits
* [reissueMicroDeposits](docs/sdks/bankrelationships/README.md#reissuemicrodeposits) - Reissue Micro Deposits
* [reuseBankRelationship](docs/sdks/bankrelationships/README.md#reusebankrelationship) - Reuse Bank Relationship

### [basketOrders](docs/sdks/basketorders/README.md)

* [createBasket](docs/sdks/basketorders/README.md#createbasket) - Create Basket
* [addOrders](docs/sdks/basketorders/README.md#addorders) - Add Orders
* [getBasket](docs/sdks/basketorders/README.md#getbasket) - Get Basket
* [submitBasket](docs/sdks/basketorders/README.md#submitbasket) - Submit Basket
* [listBasketOrders](docs/sdks/basketorders/README.md#listbasketorders) - List Basket Orders
* [listCompressedOrders](docs/sdks/basketorders/README.md#listcompressedorders) - List Compressed Orders
* [removeOrders](docs/sdks/basketorders/README.md#removeorders) - Remove Basket Orders
* [setExtraReportingData](docs/sdks/basketorders/README.md#setextrareportingdata) - Set Extra Reporting Data

### [buyingPower](docs/sdks/buyingpower/README.md)

* [getBuyingPower](docs/sdks/buyingpower/README.md#getbuyingpower) - Get Buying Power
* [getAssetBuyingPower](docs/sdks/buyingpower/README.md#getassetbuyingpower) - Get Asset Buying Power

### [cashBalances](docs/sdks/cashbalances/README.md)

* [calculateCashBalance](docs/sdks/cashbalances/README.md#calculatecashbalance) - Get Cash Balance

### [checks](docs/sdks/checks/README.md)

* [getCheckDeposit](docs/sdks/checks/README.md#getcheckdeposit) - Get Check Deposit

### [costBasisService](docs/sdks/costbasisservice/README.md)

* [searchClosedLots](docs/sdks/costbasisservice/README.md#searchclosedlots) - Search Closed Lots
* [searchOpenLots](docs/sdks/costbasisservice/README.md#searchopenlots) - Search Open Lots

### [dataRetrieval](docs/sdks/dataretrieval/README.md)

* [listSnapshots](docs/sdks/dataretrieval/README.md#listsnapshots) - List Snapshots

### [enrollmentsAndAgreements](docs/sdks/enrollmentsandagreements/README.md)

* [enrollAccount](docs/sdks/enrollmentsandagreements/README.md#enrollaccount) - Enroll Account
* [listAvailableEnrollments](docs/sdks/enrollmentsandagreements/README.md#listavailableenrollments) - List Available Enrollments
* [accountsListAvailableEnrollmentsByAccountGroup](docs/sdks/enrollmentsandagreements/README.md#accountslistavailableenrollmentsbyaccountgroup) - List Available Enrollments (by Account Group)
* [deactivateEnrollment](docs/sdks/enrollmentsandagreements/README.md#deactivateenrollment) - Deactivate Enrollment
* [listEnrollments](docs/sdks/enrollmentsandagreements/README.md#listenrollments) - List Account Enrollments
* [affirmAgreements](docs/sdks/enrollmentsandagreements/README.md#affirmagreements) - Affirm Agreements
* [listAgreements](docs/sdks/enrollmentsandagreements/README.md#listagreements) - List Account Agreements
* [listEntitlements](docs/sdks/enrollmentsandagreements/README.md#listentitlements) - List Account Entitlements

### [feesAndCredits](docs/sdks/feesandcredits/README.md)

* [createFee](docs/sdks/feesandcredits/README.md#createfee) - Create Fee
* [getFee](docs/sdks/feesandcredits/README.md#getfee) - Get Fee
* [cancelFee](docs/sdks/feesandcredits/README.md#cancelfee) - Cancel Fee
* [createCredit](docs/sdks/feesandcredits/README.md#createcredit) - Create Credit
* [getCredit](docs/sdks/feesandcredits/README.md#getcredit) - Get Credit
* [cancelCredit](docs/sdks/feesandcredits/README.md#cancelcredit) - Cancel Credit

### [fixedIncomePricing](docs/sdks/fixedincomepricing/README.md)

* [previewOrderCost](docs/sdks/fixedincomepricing/README.md#previewordercost) - Preview Order Cost
* [retrieveQuote](docs/sdks/fixedincomepricing/README.md#retrievequote) - Retrieve Quote
* [retrieveFixedIncomeMarks](docs/sdks/fixedincomepricing/README.md#retrievefixedincomemarks) - Retrieve Fixed Income Marks

### [holdingsGroupManagement](docs/sdks/holdingsgroupmanagement/README.md)

* [createHoldingsGroup](docs/sdks/holdingsgroupmanagement/README.md#createholdingsgroup) - Create Holdings Group
* [listHoldingsGroups](docs/sdks/holdingsgroupmanagement/README.md#listholdingsgroups) - List Holdings Groups
* [getHoldingsGroup](docs/sdks/holdingsgroupmanagement/README.md#getholdingsgroup) - Get Holdings Group
* [enrollHoldingsGroup](docs/sdks/holdingsgroupmanagement/README.md#enrollholdingsgroup) - Enroll Holdings Group
* [listEntitlements](docs/sdks/holdingsgroupmanagement/README.md#listentitlements) - List Holdings Group Entitlements
* [listRestrictions](docs/sdks/holdingsgroupmanagement/README.md#listrestrictions) - List Holdings Group Restrictions
* [createRestriction](docs/sdks/holdingsgroupmanagement/README.md#createrestriction) - Create Holdings Group Restriction
* [endRestriction](docs/sdks/holdingsgroupmanagement/README.md#endrestriction) - End Holdings Group Restriction
* [closeHoldingsGroup](docs/sdks/holdingsgroupmanagement/README.md#closeholdingsgroup) - Close Holdings Group
* [listAvailableEnrollments](docs/sdks/holdingsgroupmanagement/README.md#listavailableenrollments) - List Available Enrollments (by Holdings Group)
* [listEnrollments](docs/sdks/holdingsgroupmanagement/README.md#listenrollments) - List Holdings Group Enrollments
* [deactivateEnrollment](docs/sdks/holdingsgroupmanagement/README.md#deactivateenrollment) - Deactivate Enrollment (Holdings Group)

### [holdingsGroupTransfers](docs/sdks/holdingsgrouptransfers/README.md)

* [createHoldingsGroupDeposit](docs/sdks/holdingsgrouptransfers/README.md#createholdingsgroupdeposit) - Create Holdings Group Deposit
* [getHoldingsGroupDeposit](docs/sdks/holdingsgrouptransfers/README.md#getholdingsgroupdeposit) - Get Holdings Group Deposit
* [cancelHoldingsGroupDeposit](docs/sdks/holdingsgrouptransfers/README.md#cancelholdingsgroupdeposit) - Cancel Holdings Group Deposit
* [createHoldingsGroupWithdrawal](docs/sdks/holdingsgrouptransfers/README.md#createholdingsgroupwithdrawal) - Create Holdings Group Withdrawal
* [getHoldingsGroupWithdrawal](docs/sdks/holdingsgrouptransfers/README.md#getholdingsgroupwithdrawal) - Get Holdings Group Withdrawal
* [cancelHoldingsGroupWithdrawal](docs/sdks/holdingsgrouptransfers/README.md#cancelholdingsgroupwithdrawal) - Cancel Holdings Group Withdrawal
* [locateHoldingsGroupReport](docs/sdks/holdingsgrouptransfers/README.md#locateholdingsgroupreport) - Locate Holdings Group Report

### [indicationOfInterests](docs/sdks/indicationofinterests/README.md)

* [createIndicationOfInterest](docs/sdks/indicationofinterests/README.md#createindicationofinterest) - Create Indication of Interest
* [listIndicationOfInterests](docs/sdks/indicationofinterests/README.md#listindicationofinterests) - List Indication of Interests
* [getIndicationOfInterest](docs/sdks/indicationofinterests/README.md#getindicationofinterest) - Get Indication of Interest
* [updateIndicationOfInterest](docs/sdks/indicationofinterests/README.md#updateindicationofinterest) - Update Indication of Interest
* [deleteIndicationOfInterest](docs/sdks/indicationofinterests/README.md#deleteindicationofinterest) - Delete Indication of Interest

### [instantCashTransferICT](docs/sdks/instantcashtransferict/README.md)

* [createIctDeposit](docs/sdks/instantcashtransferict/README.md#createictdeposit) - Create ICT Deposit
* [getIctDeposit](docs/sdks/instantcashtransferict/README.md#getictdeposit) - Get ICT Deposit
* [cancelIctDeposit](docs/sdks/instantcashtransferict/README.md#cancelictdeposit) - Cancel ICT Deposit
* [createIctWithdrawal](docs/sdks/instantcashtransferict/README.md#createictwithdrawal) - Create ICT Withdrawal
* [getIctWithdrawal](docs/sdks/instantcashtransferict/README.md#getictwithdrawal) - Get ICT Withdrawal
* [cancelIctWithdrawal](docs/sdks/instantcashtransferict/README.md#cancelictwithdrawal) - Cancel ICT Withdrawal
* [locateIctReport](docs/sdks/instantcashtransferict/README.md#locateictreport) - Locate ICT Report

### [investigations](docs/sdks/investigations/README.md)

* [getInvestigation](docs/sdks/investigations/README.md#getinvestigation) - Get Investigations
* [updateInvestigation](docs/sdks/investigations/README.md#updateinvestigation) - Update Investigation 
* [listInvestigations](docs/sdks/investigations/README.md#listinvestigations) - List Investigations
* [linkDocuments](docs/sdks/investigations/README.md#linkdocuments) - Link Documents
* [getWatchlistItem](docs/sdks/investigations/README.md#getwatchlistitem) - Get Watchlist Item
* [linkCustomerIdentification](docs/sdks/investigations/README.md#linkcustomeridentification) - Link Customer Identification to an Investigation
* [getCustomerIdentification](docs/sdks/investigations/README.md#getcustomeridentification) - Get Identity Verification
* [createCustomerIdentification](docs/sdks/investigations/README.md#createcustomeridentification) - Create Identity Verification
* [createIdentityLookup](docs/sdks/investigations/README.md#createidentitylookup) - Create Identity Lookup
* [verifyIdentityLookup](docs/sdks/investigations/README.md#verifyidentitylookup) - Verify Identity Lookup

### [investorDocs](docs/sdks/investordocs/README.md)

* [batchCreateUploadLinks](docs/sdks/investordocs/README.md#batchcreateuploadlinks) - Batch Create Upload Links
* [listDocuments](docs/sdks/investordocs/README.md#listdocuments) - List Documents

### [journals](docs/sdks/journals/README.md)

* [retrieveCashJournalConstraints](docs/sdks/journals/README.md#retrievecashjournalconstraints) - Retrieve Cash Journal Constraints
* [createCashJournal](docs/sdks/journals/README.md#createcashjournal) - Create Cash Journal
* [getCashJournal](docs/sdks/journals/README.md#getcashjournal) - Get Cash Journal
* [cancelCashJournal](docs/sdks/journals/README.md#cancelcashjournal) - Cancel Cash Journal
* [checkPartyType](docs/sdks/journals/README.md#checkpartytype) - Retrieve Cash Journal Party

### [ledger](docs/sdks/ledger/README.md)

* [listEntries](docs/sdks/ledger/README.md#listentries) - List Entries
* [listActivities](docs/sdks/ledger/README.md#listactivities) - List Activities
* [listPositions](docs/sdks/ledger/README.md#listpositions) - List Positions
* [getActivity](docs/sdks/ledger/README.md#getactivity) - Get Activity
* [getEntry](docs/sdks/ledger/README.md#getentry) - Get Entry

### [optionInstructions](docs/sdks/optioninstructions/README.md)

* [createOptionInstruction](docs/sdks/optioninstructions/README.md#createoptioninstruction) - Create Option Instruction
* [listOptionInstructions](docs/sdks/optioninstructions/README.md#listoptioninstructions) - List Option Instructions
* [getOptionInstruction](docs/sdks/optioninstructions/README.md#getoptioninstruction) - Get Option Instruction
* [cancelOptionInstruction](docs/sdks/optioninstructions/README.md#canceloptioninstruction) - Cancel Option Instruction

### [optionOrders](docs/sdks/optionorders/README.md)

* [createOptionOrder](docs/sdks/optionorders/README.md#createoptionorder) - Create Option Order
* [getOptionOrder](docs/sdks/optionorders/README.md#getoptionorder) - Get Option Order
* [cancelOptionOrder](docs/sdks/optionorders/README.md#canceloptionorder) - Cancel Option Order
* [setOptionExtraReportingData](docs/sdks/optionorders/README.md#setoptionextrareportingdata) - Set Option Extra Reporting Data
* [reportRejectedOptionOrder](docs/sdks/optionorders/README.md#reportrejectedoptionorder) - Report Rejected Option Order

### [orders](docs/sdks/orders/README.md)

* [createOrder](docs/sdks/orders/README.md#createorder) - Create Order
* [listAccountOrders](docs/sdks/orders/README.md#listaccountorders) - List Account Orders
* [getOrder](docs/sdks/orders/README.md#getorder) - Get Order
* [cancelOrder](docs/sdks/orders/README.md#cancelorder) - Cancel Order
* [setExtraReportingData](docs/sdks/orders/README.md#setextrareportingdata) - Set Extra Reporting Data
* [reportRejectedOrder](docs/sdks/orders/README.md#reportrejectedorder) - Report Rejected Order
* [listCorrespondentOrders](docs/sdks/orders/README.md#listcorrespondentorders) - List Correspondent Orders

### [personManagement](docs/sdks/personmanagement/README.md)

* [createLegalNaturalPerson](docs/sdks/personmanagement/README.md#createlegalnaturalperson) - Create Legal Natural Person
* [listLegalNaturalPersons](docs/sdks/personmanagement/README.md#listlegalnaturalpersons) - List Legal Natural Persons
* [getLegalNaturalPerson](docs/sdks/personmanagement/README.md#getlegalnaturalperson) - Get Legal Natural Persons
* [updateLegalNaturalPerson](docs/sdks/personmanagement/README.md#updatelegalnaturalperson) - Update Legal Natural Person
* [assignLargeTrader](docs/sdks/personmanagement/README.md#assignlargetrader) - Assign Large Trader
* [endLargeTraderLegalNaturalPerson](docs/sdks/personmanagement/README.md#endlargetraderlegalnaturalperson) - End Large Trader
* [createLegalEntity](docs/sdks/personmanagement/README.md#createlegalentity) - Create Legal Entity
* [listLegalEntities](docs/sdks/personmanagement/README.md#listlegalentities) - List Legal Entity
* [getLegalEntity](docs/sdks/personmanagement/README.md#getlegalentity) - Get Legal Entity
* [updateLegalEntity](docs/sdks/personmanagement/README.md#updatelegalentity) - Update Legal Entity
* [assignLargeTraderLegalEntity](docs/sdks/personmanagement/README.md#assignlargetraderlegalentity) - Assign Entity Large Trader
* [endLargeTrader](docs/sdks/personmanagement/README.md#endlargetrader) - End Entity Large Trader

### [positionJournals](docs/sdks/positionjournals/README.md)

* [createPositionJournal](docs/sdks/positionjournals/README.md#createpositionjournal) - Create Position Journal
* [getPositionJournal](docs/sdks/positionjournals/README.md#getpositionjournal) - Get Position Journal
* [cancelPositionJournal](docs/sdks/positionjournals/README.md#cancelpositionjournal) - Cancel Position Journal

### [preIPOCompanies](docs/sdks/preipocompanies/README.md)

* [listPreIpoCompanies](docs/sdks/preipocompanies/README.md#listpreipocompanies) - List Pre IPO Company
* [getPreIpoCompany](docs/sdks/preipocompanies/README.md#getpreipocompany) - Get Pre IPO Company

### [preIPOFundingRounds](docs/sdks/preipofundingrounds/README.md)

* [listPreIpoCompanyFundingRounds](docs/sdks/preipofundingrounds/README.md#listpreipocompanyfundingrounds) - List Pre IPO Company Funding Rounds
* [getPreIpoCompanyFundingRound](docs/sdks/preipofundingrounds/README.md#getpreipocompanyfundinground) - Get Pre IPO Company Funding Round

### [preIPONewsEvents](docs/sdks/preiponewsevents/README.md)

* [listPreIpoCompanyNewsEvents](docs/sdks/preiponewsevents/README.md#listpreipocompanynewsevents) - List Pre IPO Company News Events

### [preIPOPrices](docs/sdks/preipoprices/README.md)

* [listPreIpoCompanyPrices](docs/sdks/preipoprices/README.md#listpreipocompanyprices) - List Pre IPO Company Prices
* [getPreIpoCompanyPrice](docs/sdks/preipoprices/README.md#getpreipocompanyprice) - Get Pre IPO Company Price

### [preIPOResearchDocuments](docs/sdks/preiporesearchdocuments/README.md)

* [listPreIpoCompanyResearchDocuments](docs/sdks/preiporesearchdocuments/README.md#listpreipocompanyresearchdocuments) - List Pre IPO Company Research Documents

### [reader](docs/sdks/reader/README.md)

* [listEventMessages](docs/sdks/reader/README.md#listeventmessages) - List Event Messages
* [getEventMessage](docs/sdks/reader/README.md#geteventmessage) - Get Event Message

### [retirements](docs/sdks/retirements/README.md)

* [listContributionSummaries](docs/sdks/retirements/README.md#listcontributionsummaries) - List Contribution Summaries
* [retrieveContributionConstraints](docs/sdks/retirements/README.md#retrievecontributionconstraints) - Retrieve Contribution Constraints
* [listDistributionSummaries](docs/sdks/retirements/README.md#listdistributionsummaries) - List Distribution Summaries
* [retrieveDistributionConstraints](docs/sdks/retirements/README.md#retrievedistributionconstraints) - Retrieve Distribution Constraints

### [scheduleTransfers](docs/sdks/scheduletransfers/README.md)

* [listScheduleSummaries](docs/sdks/scheduletransfers/README.md#listschedulesummaries) - List Schedule Summaries
* [createAchDepositSchedule](docs/sdks/scheduletransfers/README.md#createachdepositschedule) - Create ACH Deposit Schedule
* [listAchDepositSchedules](docs/sdks/scheduletransfers/README.md#listachdepositschedules) - List ACH Deposit Schedules
* [getAchDepositSchedule](docs/sdks/scheduletransfers/README.md#getachdepositschedule) - Get ACH Deposit Schedule
* [updateAchDepositSchedule](docs/sdks/scheduletransfers/README.md#updateachdepositschedule) - Update ACH Deposit Schedules
* [cancelAchDepositSchedule](docs/sdks/scheduletransfers/README.md#cancelachdepositschedule) - Cancel ACH Deposit Schedule
* [createAchWithdrawalSchedule](docs/sdks/scheduletransfers/README.md#createachwithdrawalschedule) - Create ACH Withdrawal Schedule
* [listAchWithdrawalSchedules](docs/sdks/scheduletransfers/README.md#listachwithdrawalschedules) - List ACH Withdrawal Schedules
* [getAchWithdrawalSchedule](docs/sdks/scheduletransfers/README.md#getachwithdrawalschedule) - Get ACH Withdrawal Schedule
* [updateAchWithdrawalSchedule](docs/sdks/scheduletransfers/README.md#updateachwithdrawalschedule) - Update ACH Withdrawal Schedule
* [cancelAchWithdrawalSchedule](docs/sdks/scheduletransfers/README.md#cancelachwithdrawalschedule) - Cancel ACH Withdrawal Schedule
* [createCashJournalSchedule](docs/sdks/scheduletransfers/README.md#createcashjournalschedule) - Create Cash Journal Schedule
* [getCashJournalSchedule](docs/sdks/scheduletransfers/README.md#getcashjournalschedule) - Get Cash Journal Schedule
* [updateCashJournalSchedule](docs/sdks/scheduletransfers/README.md#updatecashjournalschedule) - Update Cash Journal Schedule
* [cancelCashJournalSchedule](docs/sdks/scheduletransfers/README.md#cancelcashjournalschedule) - Cancel Cash Journal Schedule
* [searchCashJournalSchedules](docs/sdks/scheduletransfers/README.md#searchcashjournalschedules) - Search Cash Journal Schedules
* [createCheckWithdrawalSchedule](docs/sdks/scheduletransfers/README.md#createcheckwithdrawalschedule) - Create Check Withdrawal Schedule
* [listCheckWithdrawalSchedules](docs/sdks/scheduletransfers/README.md#listcheckwithdrawalschedules) - List Check Withdrawal Schedules
* [getCheckWithdrawalSchedule](docs/sdks/scheduletransfers/README.md#getcheckwithdrawalschedule) - Get Check Withdrawal Schedule
* [updateCheckWithdrawalSchedule](docs/sdks/scheduletransfers/README.md#updatecheckwithdrawalschedule) - Update Check Withdrawal Schedule
* [cancelCheckWithdrawalSchedule](docs/sdks/scheduletransfers/README.md#cancelcheckwithdrawalschedule) - Cancel Check Withdrawal Schedule
* [createWireWithdrawalSchedule](docs/sdks/scheduletransfers/README.md#createwirewithdrawalschedule) - Create Wire Withdrawal Schedule
* [listWireWithdrawalSchedules](docs/sdks/scheduletransfers/README.md#listwirewithdrawalschedules) - List Wire Withdrawal Schedules
* [getWireWithdrawalSchedule](docs/sdks/scheduletransfers/README.md#getwirewithdrawalschedule) - Get Wire Withdrawal Schedule
* [updateWireWithdrawalSchedule](docs/sdks/scheduletransfers/README.md#updatewirewithdrawalschedule) - Update Wire Withdrawal Schedule
* [cancelWireWithdrawalSchedule](docs/sdks/scheduletransfers/README.md#cancelwirewithdrawalschedule) - Cancel Wire Withdrawal Schedule

### [subscriber](docs/sdks/subscriber/README.md)

* [createPushSubscription](docs/sdks/subscriber/README.md#createpushsubscription) - Create Push Subscription
* [listPushSubscriptions](docs/sdks/subscriber/README.md#listpushsubscriptions) - List Push Subscriptions
* [getPushSubscription](docs/sdks/subscriber/README.md#getpushsubscription) - Get Push Subscription
* [updatePushSubscription](docs/sdks/subscriber/README.md#updatepushsubscription) - Update Subscription
* [deletePushSubscription](docs/sdks/subscriber/README.md#deletepushsubscription) - Delete Subscription
* [getPushSubscriptionDelivery](docs/sdks/subscriber/README.md#getpushsubscriptiondelivery) - Get Subscription Event Delivery
* [listPushSubscriptionDeliveries](docs/sdks/subscriber/README.md#listpushsubscriptiondeliveries) - List Push Subscription Event Deliveries

### [testSimulation](docs/sdks/testsimulation/README.md)

* [forceApproveHoldingsGroupDeposit](docs/sdks/testsimulation/README.md#forceapproveholdingsgroupdeposit) - Force Approve Holdings Group Deposit
* [forceRejectHoldingsGroupDeposit](docs/sdks/testsimulation/README.md#forcerejectholdingsgroupdeposit) - Force Reject Holdings Group Deposit
* [forceApproveHoldingsGroupWithdrawal](docs/sdks/testsimulation/README.md#forceapproveholdingsgroupwithdrawal) - Force Approve Holdings Group Withdrawal
* [forceRejectHoldingsGroupWithdrawal](docs/sdks/testsimulation/README.md#forcerejectholdingsgroupwithdrawal) - Force Reject Holdings Group Withdrawal
* [simulateCreateCheckDeposit](docs/sdks/testsimulation/README.md#simulatecreatecheckdeposit) - Simulate Check Deposit Creation
* [forceApproveCheckDeposit](docs/sdks/testsimulation/README.md#forceapprovecheckdeposit) - Check Deposit Approval
* [forceApproveAchDeposit](docs/sdks/testsimulation/README.md#forceapproveachdeposit) - ACH Deposit Approval
* [forceNocAchDeposit](docs/sdks/testsimulation/README.md#forcenocachdeposit) - NOC for a Deposit
* [forceRejectAchDeposit](docs/sdks/testsimulation/README.md#forcerejectachdeposit) - ACH Deposit Rejection
* [forceReturnAchDeposit](docs/sdks/testsimulation/README.md#forcereturnachdeposit) - ACH Deposit Return
* [forceApproveAchWithdrawal](docs/sdks/testsimulation/README.md#forceapproveachwithdrawal) - ACH Withdrawal Approval
* [forceNocAchWithdrawal](docs/sdks/testsimulation/README.md#forcenocachwithdrawal) - ACH Withdrawal NOC
* [forceRejectAchWithdrawal](docs/sdks/testsimulation/README.md#forcerejectachwithdrawal) - ACH Withdrawal Rejection
* [forceReturnAchWithdrawal](docs/sdks/testsimulation/README.md#forcereturnachwithdrawal) - ACH Withdrawal Return
* [getMicroDepositAmounts](docs/sdks/testsimulation/README.md#getmicrodepositamounts) - Get Relationship Micro Deposit Verification
* [forceApproveIctDeposit](docs/sdks/testsimulation/README.md#forceapproveictdeposit) - Force Approve ICT Deposit
* [forceRejectIctDeposit](docs/sdks/testsimulation/README.md#forcerejectictdeposit) - Force Reject ICT Deposit
* [forceApproveIctWithdrawal](docs/sdks/testsimulation/README.md#forceapproveictwithdrawal) - Force Approve ICT Withdrawal
* [forceRejectIctWithdrawal](docs/sdks/testsimulation/README.md#forcerejectictwithdrawal) - Force Reject ICT Withdrawal
* [forceApproveWireWithdrawal](docs/sdks/testsimulation/README.md#forceapprovewirewithdrawal) - Force Approve Wire Withdrawal
* [forceRejectWireWithdrawal](docs/sdks/testsimulation/README.md#forcerejectwirewithdrawal) - Force Reject Wire Withdrawal
* [simulateWireDeposit](docs/sdks/testsimulation/README.md#simulatewiredeposit) - Simulate Wire Deposit
* [forceApproveWireDeposit](docs/sdks/testsimulation/README.md#forceapprovewiredeposit) - Force Approve Wire Deposit
* [forceRejectWireDeposit](docs/sdks/testsimulation/README.md#forcerejectwiredeposit) - Force Reject Wire Deposit
* [forceApproveCashJournal](docs/sdks/testsimulation/README.md#forceapprovecashjournal) - Force Approve Cash Journal
* [forceRejectCashJournal](docs/sdks/testsimulation/README.md#forcerejectcashjournal) - Force Reject Cash Journal
* [forceApprovePositionJournal](docs/sdks/testsimulation/README.md#forceapprovepositionjournal) - Force Approve Position Journal
* [forceRejectPositionJournal](docs/sdks/testsimulation/README.md#forcerejectpositionjournal) - Force Reject Position Journal

### [tradeAllocation](docs/sdks/tradeallocation/README.md)

* [createTradeAllocation](docs/sdks/tradeallocation/README.md#createtradeallocation) - Create Trade Allocation
* [getTradeAllocation](docs/sdks/tradeallocation/README.md#gettradeallocation) - Get Trade Allocation
* [cancelTradeAllocation](docs/sdks/tradeallocation/README.md#canceltradeallocation) - Cancel Trade Allocation
* [rebookTradeAllocation](docs/sdks/tradeallocation/README.md#rebooktradeallocation) - Rebook Trade Allocation

### [tradeBooking](docs/sdks/tradebooking/README.md)

* [createTrade](docs/sdks/tradebooking/README.md#createtrade) - Create Trade
* [getTrade](docs/sdks/tradebooking/README.md#gettrade) - Get Trade
* [completeTrade](docs/sdks/tradebooking/README.md#completetrade) - Complete Trade
* [cancelTrade](docs/sdks/tradebooking/README.md#canceltrade) - Cancel Trade
* [rebookTrade](docs/sdks/tradebooking/README.md#rebooktrade) - Rebook Trade
* [createExecution](docs/sdks/tradebooking/README.md#createexecution) - Create Execution
* [getExecution](docs/sdks/tradebooking/README.md#getexecution) - Get Execution
* [cancelExecution](docs/sdks/tradebooking/README.md#cancelexecution) - Cancel Execution
* [rebookExecution](docs/sdks/tradebooking/README.md#rebookexecution) - Rebook Execution

### [wires](docs/sdks/wires/README.md)

* [getWireDeposit](docs/sdks/wires/README.md#getwiredeposit) - Get Wire Deposit
* [createWireWithdrawal](docs/sdks/wires/README.md#createwirewithdrawal) - Create Wire Withdrawal
* [getWireWithdrawal](docs/sdks/wires/README.md#getwirewithdrawal) - Get Wire Withdrawal
* [cancelWireWithdrawal](docs/sdks/wires/README.md#cancelwirewithdrawal) - Cancel Wire Withdrawal

</details>
<!-- End Available Resources and Operations [operations] -->

<!-- Start Pagination [pagination] -->
## Pagination

Some of the endpoints in this SDK support pagination. To use pagination, you
make your SDK calls as usual, but the returned response object will also be an
async iterable that can be consumed using the [`for await...of`][for-await-of]
syntax.

[for-await-of]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of

Here's an example of one such pagination call:

```typescript
import { Apexascend } from "@apexfintechsolutions/ascend-sdk";

const apexascend = new Apexascend();

async function run() {
  const result = await apexascend.authentication.listSigningKeys({
    apiKeyAuth: "<YOUR_API_KEY_HERE>",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();

```
<!-- End Pagination [pagination] -->

<!-- Start Retries [retries] -->
## Retries

Some of the endpoints in this SDK support retries.  If you use the SDK without any configuration, it will fall back to the default retry strategy provided by the API.  However, the default retry strategy can be overridden on a per-operation basis, or across the entire SDK.

To change the default retry strategy for a single API call, simply provide a retryConfig object to the call:
```typescript
import { Apexascend } from "@apexfintechsolutions/ascend-sdk";

const apexascend = new Apexascend();

async function run() {
  const result = await apexascend.authentication.generateServiceAccountToken({
    apiKeyAuth: "<YOUR_API_KEY_HERE>",
  }, {
    jws:
      "eyJhbGciOiAiUlMyNTYifQ.eyJuYW1lIjogImpkb3VnaCIsIm9yZ2FuaXphdGlvbiI6ICJjb3JyZXNwb25kZW50cy8xMjM0NTY3OC0xMjM0LTEyMzQtMTIzNC0xMjM0NTY3ODkxMDEiLCJkYXRldGltZSI6ICIyMDI0LTAyLTA1VDIxOjAyOjI3LjkwMTE4MFoifQ.IMy3KmYoG8Ppf+7hXN7tm7J4MrNpQLGL7WCWvhh4nZWAVKkluL3/u3KC6hZ6Mb/5p7Y54CgZ68aWT2BcP5y4VtzIZR1Chm5pxbLfgE4aJuk+FnF6K3Gc3bBjOWCL58pxY2aTb0iU/exDEA1cbMDvbCzmY5kRefDvorLOqgUS/tS2MJ2jv4RlZFPlmHv5PtOruJ8xUW19gEgGhsPXYYeSHFTE1ZlaDvyXrKtpOvlf+FVc2RTuEw529LZnzwH4/eJJR3BpSpHyJTjQqiaMT3wzpXXYKfCRqnDkSSKJDzCzTb0/uWK/Lf0uafxPXk5YLdis+dbo1zNQhVVKjwnMpk1vLw",
  }, {
    retries: {
      strategy: "backoff",
      backoff: {
        initialInterval: 1,
        maxInterval: 50,
        exponent: 1.1,
        maxElapsedTime: 100,
      },
      retryConnectionErrors: false,
    },
  });

  console.log(result);
}

run();

```

If you'd like to override the default retry strategy for all operations that support retries, you can provide a retryConfig at SDK initialization:
```typescript
import { Apexascend } from "@apexfintechsolutions/ascend-sdk";

const apexascend = new Apexascend({
  retryConfig: {
    strategy: "backoff",
    backoff: {
      initialInterval: 1,
      maxInterval: 50,
      exponent: 1.1,
      maxElapsedTime: 100,
    },
    retryConnectionErrors: false,
  },
});

async function run() {
  const result = await apexascend.authentication.generateServiceAccountToken({
    apiKeyAuth: "<YOUR_API_KEY_HERE>",
  }, {
    jws:
      "eyJhbGciOiAiUlMyNTYifQ.eyJuYW1lIjogImpkb3VnaCIsIm9yZ2FuaXphdGlvbiI6ICJjb3JyZXNwb25kZW50cy8xMjM0NTY3OC0xMjM0LTEyMzQtMTIzNC0xMjM0NTY3ODkxMDEiLCJkYXRldGltZSI6ICIyMDI0LTAyLTA1VDIxOjAyOjI3LjkwMTE4MFoifQ.IMy3KmYoG8Ppf+7hXN7tm7J4MrNpQLGL7WCWvhh4nZWAVKkluL3/u3KC6hZ6Mb/5p7Y54CgZ68aWT2BcP5y4VtzIZR1Chm5pxbLfgE4aJuk+FnF6K3Gc3bBjOWCL58pxY2aTb0iU/exDEA1cbMDvbCzmY5kRefDvorLOqgUS/tS2MJ2jv4RlZFPlmHv5PtOruJ8xUW19gEgGhsPXYYeSHFTE1ZlaDvyXrKtpOvlf+FVc2RTuEw529LZnzwH4/eJJR3BpSpHyJTjQqiaMT3wzpXXYKfCRqnDkSSKJDzCzTb0/uWK/Lf0uafxPXk5YLdis+dbo1zNQhVVKjwnMpk1vLw",
  });

  console.log(result);
}

run();

```
<!-- End Retries [retries] -->

<!-- No Standalone functions [standalone-funcs] -->

<!-- Start Debugging [debug] -->
## Debugging

You can setup your SDK to emit debug logs for SDK requests and responses.

You can pass a logger that matches `console`'s interface as an SDK option.

> [!WARNING]
> Beware that debug logging will reveal secrets, like API tokens in headers, in log messages printed to a console or files. It's recommended to use this feature only during local development and not in production.

```typescript
import { Apexascend } from "@apexfintechsolutions/ascend-sdk";

const sdk = new Apexascend({ debugLogger: console });
```
<!-- End Debugging [debug] -->

<!-- Placeholder for Future Speakeasy SDK Sections -->
