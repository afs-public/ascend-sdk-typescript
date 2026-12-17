# BeneficiaryType

Identification type

## Example Usage

```typescript
import { BeneficiaryType } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: BeneficiaryType = BeneficiaryType.Passport;
```

## Values

This is an open enum. Unrecognized values will be captured as the `Unrecognized<string>` branded type.

| Name                            | Value                           |
| ------------------------------- | ------------------------------- |
| `IdentificationTypeUnspecified` | IDENTIFICATION_TYPE_UNSPECIFIED |
| `Passport`                      | PASSPORT                        |
| `NationalId`                    | NATIONAL_ID                     |
| `DriversLicense`                | DRIVERS_LICENSE                 |
| -                               | `Unrecognized<string>`          |