# Test a circuit

A circuit that works for the case you tried may still be wrong for another. Test bench tries them all.

## The table of every case

Open **Test bench** from the panel bar. For a board without a clock and with six input bits or fewer, you see every combination and its answer.

- Click a row to set the switches to it.
- The row that matches the switches right now is marked.
- Click a bit in the inputs to flip it, or type a number for a whole bus.

| You type | It means |
| --- | --- |
| `42` | Decimal 42 |
| `0x2A` | The same in hexadecimal |
| `0b101010` | The same in binary |
| `0b10XZ` | Bits can be X and Z too |

A number that is too big for its bus is refused, so you notice the mistake.

## When there are too many cases

Eight input bits already make 256 rows, and 32 make over four billion. Choose the cases that are likely to break:

1. All zeros and all ones.
2. The largest number plus one, to test the last carry.
3. One bit on by itself, for each bit.
4. A few ordinary numbers.

Better still, test the small chip inside completely, then trust it in the large one.

## Circuits with a clock

The answer depends on what came before, so a table is not enough. Set the inputs, press <kbd>.</kbd> for one tick, and look. Use **Probe** on the wires you care about. The **Signals** panel then draws them over time.

## In a level

**Verify** runs the level's own test. When it fails, the rows are tried on your board and it stops at the first one that is wrong, with the switches already set to it. **Test bench** opens on that row: `1 → 0` means your lamp gave 1 and should give 0. The lamp has a cross on the board too.

- **Apply this row** sets the switches to it again after you have tried something else.
- **Trace** opens Debug and shows how the wrong value got there.

Transistor levels are tested with all four signals on each input, so a cell must behave well when it is given X or Z.
