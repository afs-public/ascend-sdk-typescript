# FinancialSourceUpdateSource

The category describing where this money originates; Each entry in a list of financial sources must use a distinct category

## Example Usage

```typescript
import { FinancialSourceUpdateSource } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: FinancialSourceUpdateSource =
  FinancialSourceUpdateSource.EmploymentIncome;
```

## Values

This is an open enum. Unrecognized values will be captured as the `Unrecognized<string>` branded type.

| Name                              | Value                             |
| --------------------------------- | --------------------------------- |
| `FinancialSourceTypeUnspecified`  | FINANCIAL_SOURCE_TYPE_UNSPECIFIED |
| `EmploymentIncome`                | EMPLOYMENT_INCOME                 |
| `BusinessIncome`                  | BUSINESS_INCOME                   |
| `Investments`                     | INVESTMENTS                       |
| `InheritanceOrGift`               | INHERITANCE_OR_GIFT               |
| `Savings`                         | SAVINGS                           |
| `SaleOfAssets`                    | SALE_OF_ASSETS                    |
| `PensionOrRetirementIncome`       | PENSION_OR_RETIREMENT_INCOME      |
| `Other`                           | OTHER                             |
| -                                 | `Unrecognized<string>`            |