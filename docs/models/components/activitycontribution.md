# ActivityContribution

Contribution details for retirement deposits

## Example Usage

```typescript
import { ActivityContribution } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: ActivityContribution = {};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                | Example                                                                                                    |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `contributionType`                                                                                         | [components.ActivityTransferContributionType](../../models/components/activitytransfercontributiontype.md) | :heavy_minus_sign:                                                                                         | The reason for the contribution                                                                            | REGULAR                                                                                                    |
| `contributionYear`                                                                                         | *number*                                                                                                   | :heavy_minus_sign:                                                                                         | Tax year the contribution should be applied to                                                             | 2024                                                                                                       |
| `originatingAccountNumber`                                                                                 | *string*                                                                                                   | :heavy_minus_sign:                                                                                         | Human readable account identifier for the account the assets were journaled from.                          | 1234567                                                                                                    |