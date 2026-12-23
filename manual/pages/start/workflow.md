# From idea to chip

The first three steps give you a reusable chip. If you want to check how fast it can run or put it on a breadboard, continue with step four.

## 1. Build it

Work in **Logic** mode. Place parts, join them with tape and flip switches as you go. Keep each idea small enough to test by itself.

[Your first circuit](first-circuit.md) shows the basics. [Wires and buses](../basics/wires.md) covers the rest.

## 2. Test it

Open **Test bench**. For a board without a clock and with up to six input bits, it lists every combination. For anything with a clock, step through it and read the **Signals** panel.

[Test a circuit](../guides/testing.md) and [Find a fault](../guides/debugging.md) explain how to track down a wrong answer.

## 3. Make it a chip

Select the working part and press <kbd>Ctrl</kbd> <kbd>E</kbd>. Wires that crossed your selection become the pins. Now use that chip in something bigger, and test again.

:::board halfchip 250 | The half adder from the first page, packed into a chip. It behaves the same.

Two half adders and an OR gate make a full adder. Chain four full adders to add four-bit numbers.

## 4. Give it a size and a speed

So far your circuit has no delay, no size and no power use. Open the **Budget** panel and choose a chip spec. Tapeout now works out how large the chip would be, how fast it could run and how much power it would take.

If it is too slow, split long chains of gates with registers. [Make a real chip](../guides/tapeout.md) shows how.

## 5. Sign off and tape out

**Run Sign-Off** checks the circuit, size, timing, power and yield. When they all pass, **Tape it out** makes a finished chip.

A taped-out chip is fixed. If you change the design later, tape it out again to make the next revision. The old one keeps working where you used it.

## 6. Put it on a board

Switch to **Assemble**. Your chip now has a real package with legs. Plug it into a breadboard with resistors, lamps and buttons, and run it. When that works, turn it into a circuit board and export files for a board maker, KiCad or an FPGA.

[Breadboards and PCBs](../guides/assemble.md) covers this step.

!!! note "Undo works at every step"
    You can go back to Logic, change the design and come forward again. Nothing you built is thrown away.
