# All parts

Everything you can place, by the section it has in the **Parts** tray. Press <kbd>/</kbd> on a board to find any of them by name.

## Logic

| Section | Parts | Page |
| --- | --- | --- |
| **Tape** | Signal, bus, wireless and note tape | [Wires and buses](../basics/wires.md) |
| **Controls** | Switch, LED, DIP switch, bus display, toggle | [Switches and lamps](io.md) |
| **Gates** | NOT, BUF, AND, NAND, OR, NOR, XOR, XNOR, TRI, MUX | [Gates](gates.md) |
| **Buses** | Split, merge, shared bus, net tunnel, wireless | [Buses and tunnels](buses.md) |
| **Memory** | DFF, register file, RAM, ROM, large memories | [Memory](memory.md) |
| **Displays** | 7-segment, 8 × 8 matrix, text screen, framebuffer | [Displays](displays.md) |
| **Devices** | Keyboard, timer, network, Bluetooth, sound and more | [Devices](devices.md) |
| **Chip library** | Adder, ALU, RAM bank, bus adapter, rows of one chip | [Ready-made chips](library.md) |
| **My chips** | Everything you made | [Chips inside chips](../basics/chips.md) |

## Other modes

| Mode | Page |
| --- | --- |
| **Silicon** | [Transistors](silicon.md) |
| **Assemble** | [Real parts](assemble.md) |

## Reading a part

- The **flat side** is where signals go in, and the **toothed side** is where the answer comes out.
- **Tape** is a simple gate. A **box** holds many gates or remembers something. **Blueprint paper** is a chip you made.
- A pin's width is printed beside it when it is more than one bit.
- Select any part and look at **Inspect** for its pins, its settings and a link to its page here.

## Width

Most parts can handle 1 to 64 bits at once. Set **Width** in the toolbar before placing one, or in Inspect afterward. A wide gate works on each bit by itself.
