# HoldingsGroupReserveClass

The reserve class of the holdings group.

## Example Usage

```typescript
import { HoldingsGroupReserveClass } from "@apexfintechsolutions/ascend-sdk/models/components";

let value: HoldingsGroupReserveClass = HoldingsGroupReserveClass.Customer;
```

## Values

This is an open enum. Unrecognized values will be captured as the `Unrecognized<string>` branded type.

| Name                      | Value                     |
| ------------------------- | ------------------------- |
| `ReserveClassUnspecified` | RESERVE_CLASS_UNSPECIFIED |
| `Customer`                | CUSTOMER                  |
| `Pab`                     | PAB                       |
| `Firm`                    | FIRM                      |
| `Street`                  | STREET                    |
| `GL`                      | G_L                       |
| `FuturesCustomer`         | FUTURES_CUSTOMER          |
| -                         | `Unrecognized<string>`    |