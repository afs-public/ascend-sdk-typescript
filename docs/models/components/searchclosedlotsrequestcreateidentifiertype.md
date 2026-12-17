# SearchClosedLotsRequestCreateIdentifierType

The type of the identifier provided in the identifier field. Please include an identifier_type if you are using an identifier.

## Example Usage

```typescript
import { SearchClosedLotsRequestCreateIdentifierType } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: SearchClosedLotsRequestCreateIdentifierType =
  SearchClosedLotsRequestCreateIdentifierType.Symbol;
```

## Values

This is an open enum. Unrecognized values will be captured as the `Unrecognized<string>` branded type.

| Name                        | Value                       |
| --------------------------- | --------------------------- |
| `IdentifierTypeUnspecified` | IDENTIFIER_TYPE_UNSPECIFIED |
| `AssetId`                   | ASSET_ID                    |
| `Symbol`                    | SYMBOL                      |
| `Cusip`                     | CUSIP                       |
| -                           | `Unrecognized<string>`      |