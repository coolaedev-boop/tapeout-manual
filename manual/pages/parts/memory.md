# Memory

These parts remember. All of them store on the board's clock, which reaches them without a wire. [Clocks and memory](../basics/clocks.md) explains how.

## DFF

A flip-flop. At each tick it copies D to Q and holds it. Set its width to store a whole number, which makes it a register.

:::board dff 250 | Change **D**, then wait for the tick.

It holds 0 when the board starts, and again after **Reset** on the tape deck.

## Register file

Sixteen registers of eight bits, like the ones inside a processor.

| Pins | Use |
| --- | --- |
| Two read addresses, two read outputs | Look at two registers at once. The answer comes right away |
| Write address, data, write enable | Store into one register at the tick, when enable is 1 |

## RAM

Many numbers, each with an address. Reading is immediate. Writing happens at the tick when **WE** is 1.

:::board ram 300 | Set an address and some data, turn on **WE**, and wait for a tick. Then change the address and come back.

| Size | Holds |
| --- | --- |
| 256 × 8 | 256 bytes |
| 256 × 16 | 256 words of 16 bits |
| Custom | 1 to 24 address bits, 1 to 64 data bits, up to eight read ports |

One address bit more means twice the memory: 8 bits reach 256 words and 16 bits reach 65,536.

## ROM

Like RAM, but the circuit cannot change it. You fill it before you run, usually with a program.

:::board rom 230 | Step through eight stored numbers.

## See and change what is inside

Select a memory and press <kbd>Shift</kbd> <kbd>F4</kbd>. The **Memory** panel lists every word. Click one to type a new value. Words that were just written light up.

To write a program instead of numbers, press <kbd>F4</kbd>. See [Write programs](../guides/code.md).

## Memory with a delay

Large real memories do not answer at once. Two chips in the library behave that way, for lessons about speed:

- **SyncSram** gives its answer one tick after you ask.
- **DramChannel** opens a row first and then reads from it. Reading many words from one row is much faster than jumping around.

The lab [DRAM bursts](../guides/labs.md) shows the difference.
