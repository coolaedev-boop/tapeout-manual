# Wires and buses

A strip of tape joins one pin to another. It carries one bit, or up to 64 side by side.

## Lay a strip

Press <kbd>W</kbd>. Drag from one pin to another, or click both. The direction does not matter. Press <kbd>Esc</kbd> to give up halfway.

- One output can feed as many inputs as you like. Start a new strip from the same pin.
- One input takes one driver. If you need several, use a [shared bus](../parts/buses.md#shared-bus).
- Move a part and its tape follows.

## Color

Pick a color in **In your hand**, or select a strip and change it in Inspect. Color never changes what a circuit does. It helps you tell wires apart: one color for data, another for control.

## Buses

A bus is a wide strip that carries several bits. Set the width before you place a part, from 1 to 64.

:::board bus 210 | Eight sliders, one ribbon, two digits. **Click the sliders** to change the number.

- Bit 0 is the smallest. It sits along the bright edge of the ribbon.
- A strip joins two pins only when their widths match.
- Shift-click a pin to copy its width for the next part.

To get single bits out of a bus, or to put bits together, use [Split](../parts/buses.md#split) and [Merge](../parts/buses.md#merge).

## Long distances

Tape across a crowded board is hard to follow. A [net tunnel](../parts/buses.md#net-tunnel) joins two places that share a name, with nothing drawn in between.

## Reading numbers

A wide strip shows its value in hexadecimal when you zoom in. Hexadecimal counts 0 to 9 and then A to F, so one digit is exactly four bits.

| Bits | Decimal | Hex |
| --- | --- | --- |
| `0000` | 0 | `0` |
| `1001` | 9 | `9` |
| `1010` | 10 | `A` |
| `1111` | 15 | `F` |
| `0100 1010` | 74 | `4A` |

In Test bench you can type `0x4A` for hexadecimal or `0b1001010` for binary. `X` and `Z` work as digits too.
