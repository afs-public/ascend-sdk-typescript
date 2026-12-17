# HoldingsGroupEnrollmentMetadataCreate

Enrollment metadata for the REGISTRATION_HOLDINGS_GROUP enrollment type. Contains tax withholding information required for international holdings groups.

## Example Usage

```typescript
import { HoldingsGroupEnrollmentMetadataCreate } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: HoldingsGroupEnrollmentMetadataCreate = {
  legalTaxRegionCode: "GB",
  treatyRegionCode: "GB",
};
```

## Fields

| Field                                                                                               | Type                                                                                                | Required                                                                                            | Description                                                                                         | Example                                                                                             |
| --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `legalTaxRegionCode`                                                                                | *string*                                                                                            | :heavy_check_mark:                                                                                  | The country of residence of the account holder for tax purposes. ISO 3166-1 alpha-2 format.         | GB                                                                                                  |
| `treatyBenefitsRequested`                                                                           | *boolean*                                                                                           | :heavy_minus_sign:                                                                                  | Indicates whether the investor is claiming treaty benefits for reduced tax withholding rates.       | true                                                                                                |
| `treatyRegionCode`                                                                                  | *string*                                                                                            | :heavy_check_mark:                                                                                  | The treaty country to be used for tax withholding calculations. ISO 3166-1 alpha-2 format.          | GB                                                                                                  |
| `w8Certified`                                                                                       | *boolean*                                                                                           | :heavy_minus_sign:                                                                                  | Indicates whether the account holder has a valid W-8 certification on file for tax treaty purposes. | true                                                                                                |