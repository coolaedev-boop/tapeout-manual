# Wires and buses

Use **Signal** for one bit or **Ribbon** for up to 64 bits side by side.

## Lay a strip

Press <kbd>W</kbd>. Drag in any direction or click the two ends of a strip. Press <kbd>Esc</kbd> to cancel.

You can also do it [without a mouse](../interface/keys.md#without-a-mouse): move with the arrow keys and press <kbd>Enter</kbd> at each end.

- End a strip on another wire to join them. If the wires just cross, they stay separate.
- One input takes one driver. If you need several, use a [shared bus](../parts/buses.md#shared-bus).
- Lay a gate across signal tape. The flat side reads inputs and the teeth point toward the output. Press <kbd>T</kbd> to flip it.

**Glow** lights when the signal is high. **Ticker** shows recent values, newest first. **Clock** follows the tape deck and draws its own waveform. **Power** supplies a steady 1. **Wireless** connects strips on the same channel. Gates read loose tape as 0.

## Color

Pick a color in **In your hand**, or select a strip and change it in Inspect. Color never changes what a circuit does. It helps you tell wires apart: one color for data, another for control.

## Buses

A bus is a wide strip that carries several bits. Set the width before you place a part, from 1 to 64.

:::board bus 210 | Eight sliders, one ribbon, two digits. **Click the sliders** to change the number.

- Bit 0 is the smallest. It sits along the bright edge of the ribbon.
- A strip and a pin should have the same width. When they do not, a small card offers to fix it.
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
