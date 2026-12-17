# FinancialSourceCreate

Where a person's money comes from, collected for Know Your Customer (KYC) purposes; Used both for source of wealth (how a net worth was built) and source of funds (where a particular account's deposits came from)

## Example Usage

```typescript
import { FinancialSourceCreate, Source } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: FinancialSourceCreate = {
  source: Source.EmploymentIncome,
};
```

## Fields

| Field                                                                                                                       | Type                                                                                                                        | Required                                                                                                                    | Description                                                                                                                 | Example                                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `description`                                                                                                               | *string*                                                                                                                    | :heavy_minus_sign:                                                                                                          | **Field Dependencies:**<br/><br/>Required if `source` is `OTHER`.                                                           | Proceeds from the 2019 sale of a family restaurant                                                                          |
| `source`                                                                                                                    | [components.Source](../../models/components/source.md)                                                                      | :heavy_check_mark:                                                                                                          | The category describing where this money originates; Each entry in a list of financial sources must use a distinct category | EMPLOYMENT_INCOME                                                                                                           |