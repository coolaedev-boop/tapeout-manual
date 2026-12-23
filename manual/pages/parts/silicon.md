# Transistors

These parts are in **Silicon** mode only. [Down to transistors](../basics/silicon.md) explains how they work together.

| Part | What it does |
| --- | --- |
| **VDD** | The supply. Always 1 |
| **GND** | Ground. Always 0 |
| **NMOS** | Joins its two ends when its gate is 1 |
| **PMOS** | Joins its two ends when its gate is 0. It has a small circle on its gate |
| **Node** | A point where wires meet. Use it to join more than two |
| **Switch, LED** | For trying a cell in the sandbox. They are not part of the finished cell |

## NMOS and PMOS

:::cmos not | One of each makes an inverter.

| Gate | NMOS | PMOS |
| --- | --- | --- |
| 0 | Open | Joined |
| 1 | Joined | Open |
| X or Z | Nobody knows | Nobody knows |

Use NMOS to connect to ground and PMOS to connect to the supply. The other way round gives a weak signal in a real chip, and Tapeout marks it.

## Build cell

Opens an empty cell with its rails and pins in place. If you have one unfinished, the button says **Resume cell**.

**Verify & promote** checks every combination of all four signals, for cells with up to four inputs. A cell that passes takes the place of the plain gate in your designs.

## Wire

Silicon uses plain wire instead of tape. Green is a 1, blue-grey is a 0, dashed violet is Z, and red is X or a short.
