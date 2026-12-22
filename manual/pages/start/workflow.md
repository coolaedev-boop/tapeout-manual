# From idea to chip

Every design in Tapeout can go through the same six steps. You can stop at any of them. Most boards never leave step three, and that is fine.

## 1. Build it

Work in **Logic** mode. Place parts, join them with tape and flip switches as you go. Keep each idea small enough to test by itself.

[Your first circuit](first-circuit.md) shows the basics. [Wires and buses](../basics/wires.md) covers the rest.

## 2. Test it

Open **Test bench**. For a board without a clock and with up to six input bits, it lists every combination. For anything with a clock, step through it and read the **Signals** panel.

[Test a circuit](../guides/testing.md) and [Find a fault](../guides/debugging.md) explain how to track down a wrong answer.

## 3. Make it a chip

Select the working part and press <kbd>Ctrl</kbd> <kbd>E</kbd>. Wires that crossed your selection become the pins. Now use that chip in something bigger, and test again.

:::board halfchip 250 | The half adder from the first page, packed into a chip. It behaves the same.

This is the heart of the game: **build, test, pack, repeat**. A half adder becomes a full adder, then a four-bit adder, then an ALU, then a processor.

## 4. Give it a size and a speed

So far your circuit has no delay, no size and no power use. Open the **Budget** panel and choose a chip spec. Tapeout now works out how large the chip would be, how fast it could run and how much power it would take.

If it is too slow, split long chains of gates with registers. [Make a real chip](../guides/tapeout.md) shows how.

## 5. Sign off and tape out

**Sign-off** runs every check: does it work, does it fit, is it fast enough, does it stay cool. When they all pass, **Tape it out** makes a finished chip.

A taped-out chip is fixed. If you change the design later, tape it out again to make the next revision. The old one keeps working where you used it.

## 6. Put it on a board

Switch to **Assemble**. Your chip now has a real package with legs. Plug it into a breadboard with resistors, lamps and buttons, and run it. When that works, turn it into a circuit board and export files for a board maker, KiCad or an FPGA.

[Breadboards and PCBs](../guides/assemble.md) covers this step.

!!! note "Undo works at every step"
    You can go back to Logic, change the design and come forward again. Nothing you built is thrown away.
