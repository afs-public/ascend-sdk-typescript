# AccountsEmploymentCreateBusinessIndustrialClassification

The Standard Industrial Classification (SIC) division of the industry the person works or worked in; May accompany any `employment_status`; Distinct from `LegalEntity.business_industrial_classification`, which classifies a legal entity on the same account

## Example Usage

```typescript
import { AccountsEmploymentCreateBusinessIndustrialClassification } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: AccountsEmploymentCreateBusinessIndustrialClassification =
  AccountsEmploymentCreateBusinessIndustrialClassification.Services;
```

## Values

This is an open enum. Unrecognized values will be captured as the `Unrecognized<string>` branded type.

| Name                                                             | Value                                                            |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `BusinessIndustrialClassificationUnspecified`                    | BUSINESS_INDUSTRIAL_CLASSIFICATION_UNSPECIFIED                   |
| `AgricultureForestryAndFishing`                                  | AGRICULTURE_FORESTRY_AND_FISHING                                 |
| `Mining`                                                         | MINING                                                           |
| `Construction`                                                   | CONSTRUCTION                                                     |
| `Manufacturing`                                                  | MANUFACTURING                                                    |
| `TransportationCommunicationsElectricGasAndSanitaryServices`     | TRANSPORTATION_COMMUNICATIONS_ELECTRIC_GAS_AND_SANITARY_SERVICES |
| `WholesaleTrade`                                                 | WHOLESALE_TRADE                                                  |
| `RetailTrade`                                                    | RETAIL_TRADE                                                     |
| `FinanceInsuranceAndRealEstate`                                  | FINANCE_INSURANCE_AND_REAL_ESTATE                                |
| `Services`                                                       | SERVICES                                                         |
| `PublicAdministration`                                           | PUBLIC_ADMINISTRATION                                            |
| -                                                                | `Unrecognized<string>`                                           |