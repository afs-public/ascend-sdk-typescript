# ActivityTransferExcessRemoval

Additional years associated with a removal of excess distribution. Populated when distribution_type is EXCESS_CONTRIBUTION_REMOVAL_BEFORE_TAX_DEADLINE or NET_INCOME_ATTRIBUTABLE

## Example Usage

```typescript
import { ActivityTransferExcessRemoval } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: ActivityTransferExcessRemoval = {};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      | Example                                                                                          |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `contributionTaxYear`                                                                            | *number*                                                                                         | :heavy_minus_sign:                                                                               | Tax year the excess contribution being removed was applied to                                    | 2024                                                                                             |
| `yearContributionDeposited`                                                                      | *number*                                                                                         | :heavy_minus_sign:                                                                               | Calendar year the excess contribution was deposited, which may differ from contribution_tax_year | 2025                                                                                             |