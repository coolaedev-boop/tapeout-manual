# Find a fault

When the answer is wrong, go backward from it. At each gate, ask whether its inputs are right. The fault is where right goes in and wrong comes out.

## Ask why

Select a lamp or a wire that shows the wrong thing and choose **Why?** in Inspect. Tapeout lists the signals that decided it and marks them on the board. Click one to move there and ask again.

For an X, **Why X?** goes straight to where it began.

## Go to the moment it went wrong

1. Probe the wires you suspect with <kbd>P</kbd>.
2. Run the clock until the fault shows.
3. In **Signals**, click the point on the chart where a line first looks wrong. The whole board goes back to that tick.

Or let the board stop by itself. Select a signal and add a **breakpoint**:

| Stop when it | Use it to catch |
| --- | --- |
| Rises | The start of something |
| Falls | The end of something |
| Equals a value | One address, one instruction |
| Becomes X or Z | The first sign of trouble |

## Debug mode

Press <kbd>F3</kbd>. Now a single tick is opened up so you can see the order in which gates settle.

- **Level** moves on by one layer of gates.
- **Gate** moves on by one gate.
- **Show this gate** marks it on the board.
- **See transistors** opens it further.

The order shows what depends on what. It does not show time. For time, you need a [chip spec](tapeout.md).

Press <kbd>F3</kbd> again to leave.

## The usual suspects

| You see | Look for |
| --- | --- |
| The lamp is always X | An empty input pin |
| Right, but one tick late | One flip-flop too many in that path |
| Right for small numbers only | A carry wire missing, or a bus split in the wrong order |
| **Bus clash** | Two TRI gates enabled at once |
| It works alone but not in the chip | Pins in a different order from what you expect. Open the chip in place and look |
| It changes without a tick | You are looking at a gate output, not a register |

## Keep a recording

**Export trace** saves the circuit and what happened to a file, so somebody else can step through the same fault. It contains your design, so check it before you share it.
