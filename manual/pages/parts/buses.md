# Buses and tunnels

These parts divide wide strips, join them and carry signals over a distance.

## Split

Takes a bus apart. By default it gives one pin per bit. In Inspect you can choose bigger pieces, such as two groups of four bits.

:::board split 300 | Four bits in, four lamps out. Bit 0 is at the top.

## Merge

The opposite of Split. It puts bits, or smaller buses, next to each other to make a wider one. The top input becomes the lowest bits.

## Shared bus

A wire that several parts can drive, one at a time. Give each one a [TRI](gates.md#tri) with its own enable.

| Who is driving | The bus shows |
| --- | --- |
| One part | Its value |
| Nobody | Z |
| Two that agree | The value |
| Two that disagree | X, and the deck shows **Bus clash** |

A **pull-up** or **pull-down** in Inspect gives the bus a value when nobody is driving it.

## Net tunnel

A label that acts as a wire. Two tunnels with the same name on the same board are joined, however far apart they are. No tape is drawn.

Names only reach across one level. A tunnel inside a chip does not touch one outside it.

## Wireless

Sends a bit through the air on a channel. Every strip of **Wireless** tape on the same channel gets it. Pick the channel in Inspect, from 1 to 8, or give it a name.

:::board wireless 220 | No tape between the two strips.

It differs from a tunnel in two ways. Several strips may send at once, and the channel is 1 if **any** of them sends 1. And when nobody sends, it reads 0, not Z.

!!! tip "Which one?"
    Use a tunnel for a named signal such as `Reset`. Use wireless when many parts may raise the same flag. Use a shared bus when parts take turns sending data.
