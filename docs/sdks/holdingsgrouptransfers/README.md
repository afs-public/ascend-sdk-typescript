# HoldingsGroupTransfers
(*holdingsGroupTransfers*)

## Overview

### Available Operations

* [createHoldingsGroupDeposit](#createholdingsgroupdeposit) - Create Holdings Group Deposit
* [getHoldingsGroupDeposit](#getholdingsgroupdeposit) - Get Holdings Group Deposit
* [cancelHoldingsGroupDeposit](#cancelholdingsgroupdeposit) - Cancel Holdings Group Deposit
* [createHoldingsGroupWithdrawal](#createholdingsgroupwithdrawal) - Create Holdings Group Withdrawal
* [getHoldingsGroupWithdrawal](#getholdingsgroupwithdrawal) - Get Holdings Group Withdrawal
* [cancelHoldingsGroupWithdrawal](#cancelholdingsgroupwithdrawal) - Cancel Holdings Group Withdrawal
* [locateHoldingsGroupReport](#locateholdingsgroupreport) - Locate Holdings Group Report

## createHoldingsGroupDeposit

Creates a Holdings Group deposit

### Example Usage

<!-- UsageSnippet language="typescript" operationID="HoldingsGroupDeposits_CreateHoldingsGroupDeposit" method="post" path="/transfers/v1/holdingsGroups/{holdingsGroup_id}/deposits" -->
```typescript
import { Apexascend } from "@apexfintechsolutions/ascend-sdk";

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
  const result = await apexascend.holdingsGroupTransfers.createHoldingsGroupDeposit({
    amount: {},
    clientTransferId: "ABC-123",
  }, "01H8FB90ZRRFWXB4XC2JPJ1D4Y");

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { ApexascendCore } from "@apexfintechsolutions/ascend-sdk/core.js";
import { holdingsGroupTransfersCreateHoldingsGroupDeposit } from "@apexfintechsolutions/ascend-sdk/funcs/holdingsGroupTransfersCreateHoldingsGroupDeposit.js";

// Use `ApexascendCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const apexascend = new ApexascendCore({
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
  const res = await holdingsGroupTransfersCreateHoldingsGroupDeposit(apexascend, {
    amount: {},
    clientTransferId: "ABC-123",
  }, "01H8FB90ZRRFWXB4XC2JPJ1D4Y");
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("holdingsGroupTransfersCreateHoldingsGroupDeposit failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    | Example                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `holdingsGroupId`                                                                                                                                                              | *string*                                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                             | The holdingsGroup id.                                                                                                                                                          | [object Object]                                                                                                                                                                |
| `holdingsGroupDepositCreate`                                                                                                                                                   | [components.HoldingsGroupDepositCreate](../../models/components/holdingsgroupdepositcreate.md)                                                                                 | :heavy_check_mark:                                                                                                                                                             | N/A                                                                                                                                                                            |                                                                                                                                                                                |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |                                                                                                                                                                                |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |                                                                                                                                                                                |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |                                                                                                                                                                                |

### Response

**Promise\<[operations.HoldingsGroupDepositsCreateHoldingsGroupDepositResponse](../../models/operations/holdingsgroupdepositscreateholdingsgroupdepositresponse.md)\>**

### Errors

| Error Type       | Status Code      | Content Type     |
| ---------------- | ---------------- | ---------------- |
| errors.Status    | 400, 403, 409    | application/json |
| errors.SDKError  | 4XX, 5XX         | \*/\*            |

## getHoldingsGroupDeposit

Gets an existing Holdings Group deposit

### Example Usage

<!-- UsageSnippet language="typescript" operationID="HoldingsGroupDeposits_GetHoldingsGroupDeposit" method="get" path="/transfers/v1/holdingsGroups/{holdingsGroup_id}/deposits/{deposit_id}" -->
```typescript
import { Apexascend } from "@apexfintechsolutions/ascend-sdk";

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
  const result = await apexascend.holdingsGroupTransfers.getHoldingsGroupDeposit("01H8FB90ZRRFWXB4XC2JPJ1D4Y", "20260430000001");

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { ApexascendCore } from "@apexfintechsolutions/ascend-sdk/core.js";
import { holdingsGroupTransfersGetHoldingsGroupDeposit } from "@apexfintechsolutions/ascend-sdk/funcs/holdingsGroupTransfersGetHoldingsGroupDeposit.js";

// Use `ApexascendCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const apexascend = new ApexascendCore({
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
  const res = await holdingsGroupTransfersGetHoldingsGroupDeposit(apexascend, "01H8FB90ZRRFWXB4XC2JPJ1D4Y", "20260430000001");
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("holdingsGroupTransfersGetHoldingsGroupDeposit failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    | Example                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `holdingsGroupId`                                                                                                                                                              | *string*                                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                             | The holdingsGroup id.                                                                                                                                                          | [object Object]                                                                                                                                                                |
| `depositId`                                                                                                                                                                    | *string*                                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                             | The deposit id.                                                                                                                                                                | [object Object]                                                                                                                                                                |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |                                                                                                                                                                                |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |                                                                                                                                                                                |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |                                                                                                                                                                                |

### Response

**Promise\<[operations.HoldingsGroupDepositsGetHoldingsGroupDepositResponse](../../models/operations/holdingsgroupdepositsgetholdingsgroupdepositresponse.md)\>**

### Errors

| Error Type       | Status Code      | Content Type     |
| ---------------- | ---------------- | ---------------- |
| errors.Status    | 400, 403, 404    | application/json |
| errors.SDKError  | 4XX, 5XX         | \*/\*            |

## cancelHoldingsGroupDeposit

Cancels an existing Holdings Group deposit

### Example Usage

<!-- UsageSnippet language="typescript" operationID="HoldingsGroupDeposits_CancelHoldingsGroupDeposit" method="post" path="/transfers/v1/holdingsGroups/{holdingsGroup_id}/deposits/{deposit_id}:cancel" -->
```typescript
import { Apexascend } from "@apexfintechsolutions/ascend-sdk";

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
  const result = await apexascend.holdingsGroupTransfers.cancelHoldingsGroupDeposit({
    name: "holdingsGroups/01H8FB90ZRRFWXB4XC2JPJ1D4Y/deposits/20260430000001",
  }, "01H8FB90ZRRFWXB4XC2JPJ1D4Y", "20260430000001");

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { ApexascendCore } from "@apexfintechsolutions/ascend-sdk/core.js";
import { holdingsGroupTransfersCancelHoldingsGroupDeposit } from "@apexfintechsolutions/ascend-sdk/funcs/holdingsGroupTransfersCancelHoldingsGroupDeposit.js";

// Use `ApexascendCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const apexascend = new ApexascendCore({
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
  const res = await holdingsGroupTransfersCancelHoldingsGroupDeposit(apexascend, {
    name: "holdingsGroups/01H8FB90ZRRFWXB4XC2JPJ1D4Y/deposits/20260430000001",
  }, "01H8FB90ZRRFWXB4XC2JPJ1D4Y", "20260430000001");
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("holdingsGroupTransfersCancelHoldingsGroupDeposit failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    | Example                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `holdingsGroupId`                                                                                                                                                              | *string*                                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                             | The holdingsGroup id.                                                                                                                                                          | [object Object]                                                                                                                                                                |
| `depositId`                                                                                                                                                                    | *string*                                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                             | The deposit id.                                                                                                                                                                | [object Object]                                                                                                                                                                |
| `cancelHoldingsGroupDepositRequestCreate`                                                                                                                                      | [components.CancelHoldingsGroupDepositRequestCreate](../../models/components/cancelholdingsgroupdepositrequestcreate.md)                                                       | :heavy_check_mark:                                                                                                                                                             | N/A                                                                                                                                                                            |                                                                                                                                                                                |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |                                                                                                                                                                                |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |                                                                                                                                                                                |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |                                                                                                                                                                                |

### Response

**Promise\<[operations.HoldingsGroupDepositsCancelHoldingsGroupDepositResponse](../../models/operations/holdingsgroupdepositscancelholdingsgroupdepositresponse.md)\>**

### Errors

| Error Type       | Status Code      | Content Type     |
| ---------------- | ---------------- | ---------------- |
| errors.Status    | 400, 403, 404    | application/json |
| errors.SDKError  | 4XX, 5XX         | \*/\*            |

## createHoldingsGroupWithdrawal

Creates a Holdings Group withdrawal

### Example Usage

<!-- UsageSnippet language="typescript" operationID="HoldingsGroupWithdrawals_CreateHoldingsGroupWithdrawal" method="post" path="/transfers/v1/holdingsGroups/{holdingsGroup_id}/withdrawals" -->
```typescript
import { Apexascend } from "@apexfintechsolutions/ascend-sdk";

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
  const result = await apexascend.holdingsGroupTransfers.createHoldingsGroupWithdrawal({
    clientTransferId: "ABC-123",
  }, "01H8FB90ZRRFWXB4XC2JPJ1D4Y");

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { ApexascendCore } from "@apexfintechsolutions/ascend-sdk/core.js";
import { holdingsGroupTransfersCreateHoldingsGroupWithdrawal } from "@apexfintechsolutions/ascend-sdk/funcs/holdingsGroupTransfersCreateHoldingsGroupWithdrawal.js";

// Use `ApexascendCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const apexascend = new ApexascendCore({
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
  const res = await holdingsGroupTransfersCreateHoldingsGroupWithdrawal(apexascend, {
    clientTransferId: "ABC-123",
  }, "01H8FB90ZRRFWXB4XC2JPJ1D4Y");
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("holdingsGroupTransfersCreateHoldingsGroupWithdrawal failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    | Example                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `holdingsGroupId`                                                                                                                                                              | *string*                                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                             | The holdingsGroup id.                                                                                                                                                          | [object Object]                                                                                                                                                                |
| `holdingsGroupWithdrawalCreate`                                                                                                                                                | [components.HoldingsGroupWithdrawalCreate](../../models/components/holdingsgroupwithdrawalcreate.md)                                                                           | :heavy_check_mark:                                                                                                                                                             | N/A                                                                                                                                                                            |                                                                                                                                                                                |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |                                                                                                                                                                                |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |                                                                                                                                                                                |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |                                                                                                                                                                                |

### Response

**Promise\<[operations.HoldingsGroupWithdrawalsCreateHoldingsGroupWithdrawalResponse](../../models/operations/holdingsgroupwithdrawalscreateholdingsgroupwithdrawalresponse.md)\>**

### Errors

| Error Type       | Status Code      | Content Type     |
| ---------------- | ---------------- | ---------------- |
| errors.Status    | 400, 403, 409    | application/json |
| errors.SDKError  | 4XX, 5XX         | \*/\*            |

## getHoldingsGroupWithdrawal

Gets an existing Holdings Group withdrawal

### Example Usage

<!-- UsageSnippet language="typescript" operationID="HoldingsGroupWithdrawals_GetHoldingsGroupWithdrawal" method="get" path="/transfers/v1/holdingsGroups/{holdingsGroup_id}/withdrawals/{withdrawal_id}" -->
```typescript
import { Apexascend } from "@apexfintechsolutions/ascend-sdk";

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
  const result = await apexascend.holdingsGroupTransfers.getHoldingsGroupWithdrawal("01H8FB90ZRRFWXB4XC2JPJ1D4Y", "20260430000001");

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { ApexascendCore } from "@apexfintechsolutions/ascend-sdk/core.js";
import { holdingsGroupTransfersGetHoldingsGroupWithdrawal } from "@apexfintechsolutions/ascend-sdk/funcs/holdingsGroupTransfersGetHoldingsGroupWithdrawal.js";

// Use `ApexascendCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const apexascend = new ApexascendCore({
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
  const res = await holdingsGroupTransfersGetHoldingsGroupWithdrawal(apexascend, "01H8FB90ZRRFWXB4XC2JPJ1D4Y", "20260430000001");
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("holdingsGroupTransfersGetHoldingsGroupWithdrawal failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    | Example                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `holdingsGroupId`                                                                                                                                                              | *string*                                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                             | The holdingsGroup id.                                                                                                                                                          | [object Object]                                                                                                                                                                |
| `withdrawalId`                                                                                                                                                                 | *string*                                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                             | The withdrawal id.                                                                                                                                                             | [object Object]                                                                                                                                                                |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |                                                                                                                                                                                |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |                                                                                                                                                                                |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |                                                                                                                                                                                |

### Response

**Promise\<[operations.HoldingsGroupWithdrawalsGetHoldingsGroupWithdrawalResponse](../../models/operations/holdingsgroupwithdrawalsgetholdingsgroupwithdrawalresponse.md)\>**

### Errors

| Error Type       | Status Code      | Content Type     |
| ---------------- | ---------------- | ---------------- |
| errors.Status    | 400, 403, 404    | application/json |
| errors.SDKError  | 4XX, 5XX         | \*/\*            |

## cancelHoldingsGroupWithdrawal

Cancels an existing Holdings Group withdrawal

### Example Usage

<!-- UsageSnippet language="typescript" operationID="HoldingsGroupWithdrawals_CancelHoldingsGroupWithdrawal" method="post" path="/transfers/v1/holdingsGroups/{holdingsGroup_id}/withdrawals/{withdrawal_id}:cancel" -->
```typescript
import { Apexascend } from "@apexfintechsolutions/ascend-sdk";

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
  const result = await apexascend.holdingsGroupTransfers.cancelHoldingsGroupWithdrawal({
    name: "holdingsGroups/01H8FB90ZRRFWXB4XC2JPJ1D4Y/withdrawals/20260430000001",
  }, "01H8FB90ZRRFWXB4XC2JPJ1D4Y", "20260430000001");

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { ApexascendCore } from "@apexfintechsolutions/ascend-sdk/core.js";
import { holdingsGroupTransfersCancelHoldingsGroupWithdrawal } from "@apexfintechsolutions/ascend-sdk/funcs/holdingsGroupTransfersCancelHoldingsGroupWithdrawal.js";

// Use `ApexascendCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const apexascend = new ApexascendCore({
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
  const res = await holdingsGroupTransfersCancelHoldingsGroupWithdrawal(apexascend, {
    name: "holdingsGroups/01H8FB90ZRRFWXB4XC2JPJ1D4Y/withdrawals/20260430000001",
  }, "01H8FB90ZRRFWXB4XC2JPJ1D4Y", "20260430000001");
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("holdingsGroupTransfersCancelHoldingsGroupWithdrawal failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    | Example                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `holdingsGroupId`                                                                                                                                                              | *string*                                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                             | The holdingsGroup id.                                                                                                                                                          | [object Object]                                                                                                                                                                |
| `withdrawalId`                                                                                                                                                                 | *string*                                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                             | The withdrawal id.                                                                                                                                                             | [object Object]                                                                                                                                                                |
| `cancelHoldingsGroupWithdrawalRequestCreate`                                                                                                                                   | [components.CancelHoldingsGroupWithdrawalRequestCreate](../../models/components/cancelholdingsgroupwithdrawalrequestcreate.md)                                                 | :heavy_check_mark:                                                                                                                                                             | N/A                                                                                                                                                                            |                                                                                                                                                                                |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |                                                                                                                                                                                |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |                                                                                                                                                                                |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |                                                                                                                                                                                |

### Response

**Promise\<[operations.HoldingsGroupWithdrawalsCancelHoldingsGroupWithdrawalResponse](../../models/operations/holdingsgroupwithdrawalscancelholdingsgroupwithdrawalresponse.md)\>**

### Errors

| Error Type       | Status Code      | Content Type     |
| ---------------- | ---------------- | ---------------- |
| errors.Status    | 400, 403, 404    | application/json |
| errors.SDKError  | 4XX, 5XX         | \*/\*            |

## locateHoldingsGroupReport

Returns a signed link pointing to a recon report file for a specific Holdings Group batch. Exactly one of `batch_id` or `process_date` must be set; a request with neither is rejected with INVALID_ARGUMENT. There is no unfiltered "most recent report" lookup.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="HoldingsGroupReconReports_LocateHoldingsGroupReport" method="get" path="/transfers/v1/correspondents/{correspondent_id}/holdingsGroupReconReports:locate" -->
```typescript
import { Apexascend } from "@apexfintechsolutions/ascend-sdk";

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
  const result = await apexascend.holdingsGroupTransfers.locateHoldingsGroupReport({
    correspondentId: "01H8MCDXH4HYJJAV921BDKCC83",
    batchId: "26120.096.sl001.001",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { ApexascendCore } from "@apexfintechsolutions/ascend-sdk/core.js";
import { holdingsGroupTransfersLocateHoldingsGroupReport } from "@apexfintechsolutions/ascend-sdk/funcs/holdingsGroupTransfersLocateHoldingsGroupReport.js";

// Use `ApexascendCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const apexascend = new ApexascendCore({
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
  const res = await holdingsGroupTransfersLocateHoldingsGroupReport(apexascend, {
    correspondentId: "01H8MCDXH4HYJJAV921BDKCC83",
    batchId: "26120.096.sl001.001",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("holdingsGroupTransfersLocateHoldingsGroupReport failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.HoldingsGroupReconReportsLocateHoldingsGroupReportRequest](../../models/operations/holdingsgroupreconreportslocateholdingsgroupreportrequest.md)                   | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.HoldingsGroupReconReportsLocateHoldingsGroupReportResponse](../../models/operations/holdingsgroupreconreportslocateholdingsgroupreportresponse.md)\>**

### Errors

| Error Type       | Status Code      | Content Type     |
| ---------------- | ---------------- | ---------------- |
| errors.Status    | 400, 403, 404    | application/json |
| errors.SDKError  | 4XX, 5XX         | \*/\*            |