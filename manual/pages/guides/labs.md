# Labs and examples

Open **Projects** and choose **Examples**, **Labs** or **Computers**. Each opens as a copy, so you cannot break the original.

## Examples

| Board | Learn |
| --- | --- |
| Half adder, Full adder | How a sum and a carry are made |
| 4-bit adder | Chaining small chips |
| 4-bit ALU | Choosing between operations |
| 2-bit counter | Clocks and feedback |

## Memory basics

A small board with a ROM, a RAM and a register file, each with switches on its pins. Write a word, read it back, wind back past the write and see it go. Do this one before you build a processor.

## How a lab works

The steps are on the left, where a level has its lesson. Each step ticks itself off when you have done it. The Teaching CPU, the dual-core, the Pixel-4 GPU and the MAC-4 have steps too. Nothing else changes: it is an ordinary board, so you can take it apart.

## Silicon labs

These need a [chip spec](tapeout.md), and each one has it set already.

| Lab | Question it answers |
| --- | --- |
| **Overclocking** | What happens when the clock is too fast? |
| **Pipelining** | How do registers make the same circuit faster? |
| **DRAM bursts** | Why is reading in a row faster than jumping around? |
| **Clock gating** | How does an idle circuit save power? |
| **Framebuffer** | How does a picture get to a screen? |
| **Clock crossing** | What goes wrong between two clocks? |
| **Async FIFO** | How do you pass data between them safely? |

## Graphics and AI

| Lab | Question it answers |
| --- | --- |
| **Vertex raster** | How does a point in space become a pixel? |
| **Pipelined raster** | How does it keep up with a fast clock? |
| **Texture cache** | How much does a small memory nearby help? |
| **Pattern classifier** | How can a circuit recognize a shape? |
| **Pixel-4 GPU** | How do four pixels work side by side? |
| **MAC-4** | How does a grid of multipliers handle a matrix? |

## Make It Fast

A chain that is too slow for its clock. Fix it, then **Grade** it.

## Engineering challenges

Six larger exercises, under **Campaign → Challenges**. Each opens as a board that works but is too slow or too large. The limits are strips on the left, and a strip turns red when you go over. Improve the design and press **Grade**. Then say what was holding it back, and press **Grade** again for a second test with new numbers. Your board is saved each time you grade it.

## Games and tools to explore

**Catch the Star** is a game on two cores. **Shape AI** guesses what you draw. **APOGEE** and **Relay32** in the examples folder are the largest: a complete console game, and a RISC-V computer that starts Linux.
