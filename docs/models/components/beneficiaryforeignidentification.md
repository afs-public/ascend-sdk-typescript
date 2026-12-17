# BeneficiaryForeignIdentification

Foreign identification for a beneficiary; required if birth_date and tax_id are not provided.

## Example Usage

```typescript
import { BeneficiaryForeignIdentification } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: BeneficiaryForeignIdentification = {};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  | Example                                                                                      |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `expirationDate`                                                                             | [components.BeneficiaryExpirationDate](../../models/components/beneficiaryexpirationdate.md) | :heavy_minus_sign:                                                                           | Identification expiration date                                                               | {<br/>"day": 21,<br/>"month": 9,<br/>"year": 2029<br/>}                                      |
| `ftin`                                                                                       | *boolean*                                                                                    | :heavy_minus_sign:                                                                           | Denotes if the identification is a tax id or other                                           | true                                                                                         |
| `identificationNumber`                                                                       | *string*                                                                                     | :heavy_minus_sign:                                                                           | Identification number                                                                        | M1C1W7GQSK                                                                                   |
| `issueDate`                                                                                  | [components.BeneficiaryIssueDate](../../models/components/beneficiaryissuedate.md)           | :heavy_minus_sign:                                                                           | Identification issue date                                                                    | {<br/>"day": 21,<br/>"month": 9,<br/>"year": 2024<br/>}                                      |
| `issuingRegionCode`                                                                          | *string*                                                                                     | :heavy_minus_sign:                                                                           | Region of issuance must be provided as a two-character CLDR country code                     | CA                                                                                           |
| `type`                                                                                       | [components.BeneficiaryType](../../models/components/beneficiarytype.md)                     | :heavy_minus_sign:                                                                           | Identification type                                                                          | PASSPORT                                                                                     |