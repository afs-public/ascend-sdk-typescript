# HoldingsGroupEnrollmentMetadata

Metadata for the REGISTRATION_HOLDINGS_GROUP enrollment type

## Example Usage

```typescript
import { HoldingsGroupEnrollmentMetadata } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: HoldingsGroupEnrollmentMetadata = {};
```

## Fields

| Field                                                                                               | Type                                                                                                | Required                                                                                            | Description                                                                                         | Example                                                                                             |
| --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `legalTaxRegionCode`                                                                                | *string*                                                                                            | :heavy_minus_sign:                                                                                  | The country of residence of the account holder for tax purposes. ISO 3166-1 alpha-2 format.         | GB                                                                                                  |
| `treatyBenefitsRequested`                                                                           | *boolean*                                                                                           | :heavy_minus_sign:                                                                                  | Indicates whether the investor is claiming treaty benefits for reduced tax withholding rates.       | true                                                                                                |
| `treatyRegionCode`                                                                                  | *string*                                                                                            | :heavy_minus_sign:                                                                                  | The treaty country to be used for tax withholding calculations. ISO 3166-1 alpha-2 format.          | GB                                                                                                  |
| `w8Certified`                                                                                       | *boolean*                                                                                           | :heavy_minus_sign:                                                                                  | Indicates whether the account holder has a valid W-8 certification on file for tax treaty purposes. | true                                                                                                |