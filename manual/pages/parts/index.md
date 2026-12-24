# All parts

Everything you can place, by the section it has in the **Parts** tray. **Favorites** comes first and holds the parts you use most. Press <kbd>/</kbd> on a board to find any of them by name.

## Logic

| Section | Parts | Page |
| --- | --- | --- |
| **Tape** | Signal, Ribbon, Wireless, Power, Clock, Glow and Ticker | [Wires and buses](../basics/wires.md) |
| **Buses** | Net tunnel, Shared bus | [Buses and tunnels](buses.md) |
| **Gates** | AND, OR, XOR, NAND, NOR, XNOR, NOT, BUF, TRI, REG and Build cell | [Gates](gates.md) |
| **Controls** | Switch, Output, Push button, Number, Battery, DIP switch and Bus display | [Switches and lamps](io.md) |
| **Boxes** | Split, Merge and MUX | [Buses and tunnels](buses.md) |
| **Memory** | RAM and ROM of any size, register file | [Memory](memory.md) |
| **Displays** | 7-segment, 8 × 8 matrix, text screen, screens of any size | [Displays](displays.md) |
| **Devices** | Keyboard, timer, network, Bluetooth, sound and more | [Devices](devices.md) |
| **Blueprints** | Adders, counter, memory, toggle, clock divider and random generator | [Chips inside chips](../basics/chips.md) |
| **Labels** | Section Note | [Section note](displays.md#section-note) |
| **Logic chips** | Register, adders, ALU, RAM bank and wide gates, in any width | [Ready-made chips](library.md) |
| **My chips** | Everything you made or kept | [Chips inside chips](../basics/chips.md) |

## Other modes

| Mode | Page |
| --- | --- |
| **Silicon** | [Transistors](silicon.md) |
| **Assemble** | [Real parts](assemble.md) |

## Reading a part

- On gate tape, signals go in at the **flat side** and the answer comes out at the side with **teeth** or **beads**. Beads mean the answer is inverted.
- **Tape** is a wire or a simple gate. A **box** holds many gates or remembers something. **Blueprint paper** is a chip you made.
- A pin's width is printed beside it when it is more than one bit.
- Select any part and look at **Inspect** for its pins and settings.

## Width

Ribbons, controls, displays and buses can handle up to 64 bits at once. Set the width in the toolbar before placing one, or in Inspect afterward. Gate tape has no width. It reads every wire it crosses.
