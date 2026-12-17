# PreIPOPrices
(*preIPOPrices*)

## Overview

### Available Operations

* [listPreIpoCompanyPrices](#listpreipocompanyprices) - List Pre IPO Company Prices
* [getPreIpoCompanyPrice](#getpreipocompanyprice) - Get Pre IPO Company Price

## listPreIpoCompanyPrices

Lists all price records.

 Returns a paginated list of price records with optional filtering.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="PreIpoCompanyPrices_ListPreIpoCompanyPrices" method="get" path="/trading/v1/preIpoCompanies/{preIpoCompany_id}/prices" -->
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
  const result = await apexascend.preIPOPrices.listPreIpoCompanyPrices("770e8400-e29b-41d4-a716-446655440002");

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { ApexascendCore } from "@apexfintechsolutions/ascend-sdk/core.js";
import { preIPOPricesListPreIPOCompanyPrices } from "@apexfintechsolutions/ascend-sdk/funcs/preIPOPricesListPreIPOCompanyPrices.js";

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
  const res = await preIPOPricesListPreIPOCompanyPrices(apexascend, "770e8400-e29b-41d4-a716-446655440002");
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("preIPOPricesListPreIPOCompanyPrices failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                                                                                                                                                                | Type                                                                                                                                                                                                                                                                                                                     | Required                                                                                                                                                                                                                                                                                                                 | Description                                                                                                                                                                                                                                                                                                              | Example                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `preIpoCompanyId`                                                                                                                                                                                                                                                                                                        | *string*                                                                                                                                                                                                                                                                                                                 | :heavy_check_mark:                                                                                                                                                                                                                                                                                                       | The preIpoCompany id.                                                                                                                                                                                                                                                                                                    | [object Object]                                                                                                                                                                                                                                                                                                          |
| `pageSize`                                                                                                                                                                                                                                                                                                               | *number*                                                                                                                                                                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                       | The maximum number of price records to return. The service may return fewer than this value. If unspecified, at most 100 records will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.                                                                                                 | [object Object]                                                                                                                                                                                                                                                                                                          |
| `pageToken`                                                                                                                                                                                                                                                                                                              | *string*                                                                                                                                                                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                       | A page token, received from a previous `ListPreIpoCompanyPricesRequest` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListPreIpoCompanyPricesRequest` must match the call that provided the page token.                                                         | [object Object]                                                                                                                                                                                                                                                                                                          |
| `filter`                                                                                                                                                                                                                                                                                                                 | *string*                                                                                                                                                                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                       | A CEL string to filter results. Supports filtering by:<br/> - date: Minimum date filter (YYYY-MM-DD)<br/> - date: Maximum date filter (YYYY-MM-DD)<br/><br/> Supports CEL operators: &&, <=, =><br/><br/> See the [CEL Search](https://developer.apexclearing.com/apex-fintech-solutions/docs/cel-search) guide for syntax details and examples. | [object Object]                                                                                                                                                                                                                                                                                                          |
| `options`                                                                                                                                                                                                                                                                                                                | RequestOptions                                                                                                                                                                                                                                                                                                           | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                       | Used to set various options for making HTTP requests.                                                                                                                                                                                                                                                                    |                                                                                                                                                                                                                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                                                                                                                                                                   | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                                                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                       | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed.                                                                                                                                           |                                                                                                                                                                                                                                                                                                                          |
| `options.retries`                                                                                                                                                                                                                                                                                                        | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                                                                                                                                                            | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                       | Enables retrying HTTP requests under certain failure conditions.                                                                                                                                                                                                                                                         |                                                                                                                                                                                                                                                                                                                          |

### Response

**Promise\<[operations.PreIpoCompanyPricesListPreIpoCompanyPricesResponse](../../models/operations/preipocompanypriceslistpreipocompanypricesresponse.md)\>**

### Errors

| Error Type         | Status Code        | Content Type       |
| ------------------ | ------------------ | ------------------ |
| errors.Status      | 400, 401, 403, 404 | application/json   |
| errors.Status      | 500                | application/json   |
| errors.SDKError    | 4XX, 5XX           | \*/\*              |

## getPreIpoCompanyPrice

Gets price by resource name.

 Returns a single price record for the specified resource name.

### Example Usage

<!-- UsageSnippet language="typescript" operationID="PreIpoCompanyPrices_GetPreIpoCompanyPrice" method="get" path="/trading/v1/preIpoCompanies/{preIpoCompany_id}/prices/{price_id}" -->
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
  const result = await apexascend.preIPOPrices.getPreIpoCompanyPrice("770e8400-e29b-41d4-a716-446655440002", "550e8400-e29b-41d4-a716-446655440000");

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { ApexascendCore } from "@apexfintechsolutions/ascend-sdk/core.js";
import { preIPOPricesGetPreIPOCompanyPrice } from "@apexfintechsolutions/ascend-sdk/funcs/preIPOPricesGetPreIPOCompanyPrice.js";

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
  const res = await preIPOPricesGetPreIPOCompanyPrice(apexascend, "770e8400-e29b-41d4-a716-446655440002", "550e8400-e29b-41d4-a716-446655440000");
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("preIPOPricesGetPreIPOCompanyPrice failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    | Example                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `preIpoCompanyId`                                                                                                                                                              | *string*                                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                             | The preIpoCompany id.                                                                                                                                                          | [object Object]                                                                                                                                                                |
| `priceId`                                                                                                                                                                      | *string*                                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                             | The price id.                                                                                                                                                                  | [object Object]                                                                                                                                                                |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |                                                                                                                                                                                |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |                                                                                                                                                                                |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |                                                                                                                                                                                |

### Response

**Promise\<[operations.PreIpoCompanyPricesGetPreIpoCompanyPriceResponse](../../models/operations/preipocompanypricesgetpreipocompanypriceresponse.md)\>**

### Errors

| Error Type         | Status Code        | Content Type       |
| ------------------ | ------------------ | ------------------ |
| errors.Status      | 400, 401, 403, 404 | application/json   |
| errors.Status      | 500                | application/json   |
| errors.SDKError    | 4XX, 5XX           | \*/\*              |