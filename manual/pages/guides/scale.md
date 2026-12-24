# Work on big boards

Some boards hold hundreds of thousands of gates. These tools keep them manageable.

## Make many at once

Select a part, or several, and choose **Stamp**. White outlines show where the copies will go. Pull the grip at the end of the row for more, or set the number beside the part in your hand. Press <kbd>Enter</kbd> or click the outlines to put them down. One undo takes the whole row back.

Click the words under the name of the part for more choices. They work before and after the copies are down.

| Choose | Result |
| --- | --- |
| **Down**, **Across**, **Grid** | Which way the copies go |
| **Tight**, **Some**, **Wide** | The room between them |
| **Shared** | Each copy takes the next lane of a ribbon. Single strips go to every copy |
| **Same lane** | Every copy hears exactly what the first one hears |
| **In a chain** | The output of each copy goes into the next one, as the carry of an adder does |
| **None** | The copies come without wires |

A ribbon has to run past the whole row, or the last copies have nothing to land on. Tapeout says so when that happens.

### Many parts at once

Drag a box over several parts and Inspect offers what you can do to all of them:

| Choose | Result |
| --- | --- |
| **Line up**, **Turn** | Straight edges, even gaps, quarter turns and mirrors |
| **Gather to ribbon**, **Split a ribbon** | One wire from each part becomes a bus, or a bus becomes one wire for each part |
| **Wire by name** | Joins pins with matching names, such as `A[7:0]` to `XOR[7:0].A` |
| **Find a path** | Shows the way from one selected part to another |
| **Make chip** | Packs them into one part |
| **Keep in My chips** | Saves them as they are, without a chip around them |

## Keep it tidy

- **Tidy up** spaces three or more parts evenly.
- **Align** lines up two or more parts.
- **Mirror** and **Rotate** help two chips face each other.
- Draw a **Section Note** around each part of the design and name it.

None of these changes how the circuit works, and the clock keeps its place.

## Find your way

- <kbd>M</kbd> shows the map. Click it to jump.
- The star on the Map opens **Saved places**. Save the view you have now under a name, and one click brings you back.
- **Browser** has a search box for names.
- When you zoom out, chips become labeled blocks.

## Less tape

- Use a [net tunnel](../parts/buses.md#net-tunnel) for signals that go everywhere, such as `Reset`.
- Combine related wires into one bus.
- If a group of parts always travels together, make it a chip.

## Share a circuit as text

Select some parts and choose **Copy as TAPE+** in the project menu. You get a piece of text that starts with `TAPE+`. To use one, copy the text and press <kbd>Ctrl</kbd>+<kbd>V</kbd> on a board, or choose **Paste text** in **Parts → My chips**. The circuit is in your hand, and a click places it. Right-click any chip in My chips to copy it as text.

## See what is slow

Open **Telemetry** for the speed of the board. For more, turn on **Developer tools** in **Options → Advanced** and press <kbd>F7</kbd>. It shows which chips take the most work and which chain of gates is longest. A board that uses its clock well runs much faster than one with long loops of gates.
