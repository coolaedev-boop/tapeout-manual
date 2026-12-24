# Memory

These parts remember. All of them store when the board's clock ticks. Leave the clock end free and it reaches them without a wire. [Clocks and memory](../basics/clocks.md) explains how.

## REG { #dff }

A flip-flop on tape. At each tick it copies the signal on its flat side to the other side and holds it. Lay it across several wires to store a whole number. That is a register.

Leave its end free to use the board's clock, or put another signal there to use that instead.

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
| Any size | 2 to 16 million words of 1 to 64 bits, up to eight read ports. Click the number in your hand |

One address bit more means twice the memory: 8 bits reach 256 words and 16 bits reach 65,536.

## ROM

Like RAM, but the circuit cannot change it. You fill it before you run, usually with a program.

:::board rom 230 | A counter steps through the words. They are letters: `HELLO, TAPEOUT`.

## See and change what is inside

A memory part is a strip of tape on a card, and you can change it at any time, even while the clock runs. There are three ways to see the same words.

| Way | How | Best for |
| --- | --- | --- |
| **Pull it out** | Double-click the part. Its tape comes out of the card. Drag the end for more, and press <kbd>Esc</kbd> to roll it in | A quick look or a small change |
| **The panel** | Click Memory in the panel bar, or press <kbd>Shift</kbd> <kbd>F4</kbd> | Working on one memory while you build |
| **Wide** | Drag the panel to the bottom, or choose the **Computer** layout | Programs, text and pictures, 16 words to a row |

![A ROM with its tape pulled out on the board](../img/memory.png)

- **Click a hole** to flip that bit. A black dot is 1.
- **Click an address**, then type the word in hex, as a number or as a letter. <kbd>Enter</kbd> goes to the next word.
- **00**, **FF**, **Add 1** and **Invert** change the word you picked.
- **Follow** keeps the word being read in view. Scrolling turns it off.
- Green is being read. Amber was just written.
- The search field takes an address, a name or a value. Put text in quotes to find letters.

A ROM keeps what you punch, and **Undo** takes it back. A RAM changes for now, and rewinding takes it back. To make a RAM start with what it holds, open **What it starts with** and choose **Start with what’s in it now**.

### Files

Select the part and the toolbar shows **Load file** and **Save file**. If a file is larger than the memory, Tapeout fills what fits and tells you.

### Keep some of it

**Reset** puts every memory back to what it started with. Under **Keep through Reset** you can name a range of addresses that stays as it is, such as a high score.

### Who wrote that?

**Last writes** lists the newest changes with their tick, the old value and the new one. Click a line to go back to that moment.

To write a program instead of numbers, press <kbd>F4</kbd>. See [Write programs](../guides/code.md).

## Memory with a delay

Large real memories do not answer at once. Two chips in the library behave that way, for lessons about speed:

- **SyncSram** gives its answer one tick after you ask.
- **DramChannel** opens a row first and then reads from it. Reading many words from one row is much faster than jumping around.

The lab [DRAM bursts](../guides/labs.md) shows the difference.
