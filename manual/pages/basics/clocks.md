# Clocks and memory

A gate forgets its inputs as soon as they change. To remember something, a circuit needs a clock and somewhere to store a bit.

## The clock

The clock is a signal that goes 0, 1, 0, 1. The moment it goes from 0 to 1 is called a **tick**, or an edge. Every register looks at its input at that moment and holds what it saw until the next one.

A board has one clock, and the [tape deck](../interface/tape-deck.md) runs it. A register with nothing on its clock end follows it by itself. To slow the clock down or see it, lay **Clock** tape. It draws its own wave.

## A flip-flop stores one bit

:::board dff 250 | **Q** follows **D**, but only when the clock ticks. The pale strip is **Clock** tape.

Between ticks, D can change as often as it likes. Q does not move. That is what lets a big circuit settle before anyone reads the answer.

## All together

At a tick, every register reads first and then they all change at once. This is why a row of flip-flops passes a value along by one step per tick, instead of letting it run straight through.

## From bits to memory

| Part | Holds | Good for |
| --- | --- | --- |
| [REG](../parts/memory.md#dff), across one wire | One bit | A flag, one stage of a counter |
| REG, across several wires | One number | The result of a sum |
| [Register file](../parts/memory.md#register-file) | A few numbers | A processor's registers |
| [RAM](../parts/memory.md#ram) | Many numbers | Data |
| [ROM](../parts/memory.md#rom) | Many numbers that do not change | A program |

## A counter

Feed a register's output through "add one" and back into its input. At each tick it stores the next number.

:::board counter 230 | This four-bit counter runs from 0 to F and starts again.

Counters are everywhere. One of them walks through a program, and in a processor it is called the **program counter**.

## Starting again

Flip-flops hold 0 when a board starts. **Reset** on the tape deck takes every register and RAM back to how it began, so you can run the same thing twice.

## Memory without a clock

In a real chip, two gates that feed each other can hold a bit. This is a latch, and it is how the insides of a flip-flop work.

To see that, select a flip-flop and choose **Inside**. You get its ten gates and the four phases of one tick, and each gate opens into its transistors.

Tapeout does not run a loop of gates. It says **That makes a feedback loop. Add a flip-flop first.** With a flip-flop in the loop, the same idea works:

:::board bit 260 | Turn **Set** on, wait for a tick and turn it off. The lamp stays on until you use **Rst**.
