# Work on big boards

Some boards hold hundreds of thousands of gates. These tools keep them manageable.

## Make many at once

Select a part and choose **Stamp**. Set the count, the direction and the wires in your hand, then click the board. Pull the end of the row for more copies.

| Wires | Result | Use it for |
| --- | --- | --- |
| **One each** | Separate copies | Four processor cores |
| **Chain** | Each copy's output goes to the next one's input | An adder, a shift register |
| **Shared out** | One bus is shared out, one bit to each copy, and the answers are joined again | An eight-bit register from a one-bit one |

### Many parts at once

Drag a box over several parts and Inspect offers what you can do to all of them:

| Choose | Result |
| --- | --- |
| **Line up**, **Turn** | Straight edges, even gaps, quarter turns and mirrors |
| **Gather to ribbon**, **Split a ribbon** | One wire from each part becomes a bus, or a bus becomes one wire for each part |
| **Wire by name** | Joins pins with matching names, such as `A[7:0]` to `XOR[7:0].A` |
| **Find a path** | Shows the way from one selected part to another |
| **Make chip** | Packs them into one part |

## Keep it tidy

- **Tidy up** lines up what you selected.
- **Align** has edges, centers and equal spacing.
- **Mirror** and **Rotate** help two chips face each other.
- Draw a **Section note** around each part of the design and name it.

None of these changes how the circuit works, and the clock keeps its place.

## Find your way

- <kbd>M</kbd> shows the map. Click it to jump.
- The Map keeps **saved places**. Each one remembers where you were and how close.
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
