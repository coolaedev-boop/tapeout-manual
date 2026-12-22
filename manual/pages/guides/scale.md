# Work on big boards

Some boards hold hundreds of thousands of gates. These tools keep them manageable.

## Make many at once

Select a part and choose **Stamp**, or open the **Scale** panel.

| Pattern | Result | Use it for |
| --- | --- | --- |
| **Grid** | Separate copies | Four processor cores |
| **Chain** | Each copy's output goes to the next one's input | An adder, a shift register |
| **Fan out** | One bus is shared out, one bit to each copy, and the answers are joined again | An eight-bit register from a one-bit one |

Stamp makes 2, 4, 8 or 16 copies. For a chip in any width, use **Repeat** in the [Chip builder](../parts/library.md#repeat).

## Keep it tidy

- **Tidy up** lines up what you selected.
- **Align** has edges, centers and equal spacing.
- **Mirror** and **Rotate** help two chips face each other.
- Draw a **Section note** around each part of the design and name it.

None of these changes how the circuit works, and the clock keeps its place.

## Find your way

- <kbd>M</kbd> shows the map. Click it to jump.
- **Notes** keeps bookmarks. Each one remembers a place and a zoom level.
- **Browser** has a search box for names.
- When you zoom out, chips become labeled blocks.

## Less tape

- Use a [net tunnel](../parts/buses.md#net-tunnel) for signals that go everywhere, such as `Reset`.
- Combine related wires into one bus.
- If a group of parts always travels together, make it a chip.

## Share a circuit as text

Select some parts and choose **Copy TAPE+** in Inspect. You get a piece of text that starts with `TAPE+`. Anyone can paste it with **Import TAPE+** and see the circuit under their pointer before placing it.

## See what is slow

Open **Telemetry** for the speed of the board. **Profile** goes deeper and shows which chips take the most work and which chain of gates is longest. A board that uses its clock well runs much faster than one with long loops of gates.
