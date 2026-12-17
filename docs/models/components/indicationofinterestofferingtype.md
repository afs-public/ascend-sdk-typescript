# IndicationOfInterestOfferingType

The type of offering for this Indication of Interest.

## Example Usage

```typescript
import { IndicationOfInterestOfferingType } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: IndicationOfInterestOfferingType =
  IndicationOfInterestOfferingType.PreIpoCompany;
```

## Values

This is an open enum. Unrecognized values will be captured as the `Unrecognized<string>` branded type.

| Name                      | Value                     |
| ------------------------- | ------------------------- |
| `OfferingTypeUnspecified` | OFFERING_TYPE_UNSPECIFIED |
| `RegisteredFund`          | REGISTERED_FUND           |
| `PreIpoCompany`           | PRE_IPO_COMPANY           |
| `ProspectiveOffering`     | PROSPECTIVE_OFFERING      |
| -                         | `Unrecognized<string>`    |