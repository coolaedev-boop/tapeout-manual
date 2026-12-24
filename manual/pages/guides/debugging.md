# Find a fault

When the answer is wrong, go backward from it. At each gate, ask whether its inputs are right. The fault is where right goes in and wrong comes out.

## Ask why

Select a lamp or a wire that shows the wrong thing and choose **Why?** in Inspect. Debug opens and says what decided it. The tape it came through glows and the rest of the board goes dim. Click one of the signals in the list to move there, and the answer changes with it. **Hide the path** brings the board back.

For an X, **Why X?** goes straight to where it began.

## Go to the moment it went wrong

1. Probe the wires you suspect with <kbd>P</kbd>.
2. Run the clock until the fault shows.
3. In **Signals**, click the point on the chart where a line first looks wrong. The whole board goes back to that tick.

Or let the board stop by itself. Press <kbd>F3</kbd>, select a signal in the **Debug** panel, and choose what to wait for under **Stops**. Then press **Arm** and **Run to stop**.

| Stop when it | Use it to catch |
| --- | --- |
| Rises | The start of something |
| Falls | The end of something |
| Equals | One wire that is 0 or 1 when it shouldn't be |
| Becomes X or Z | The first sign of trouble |
| Clashes | Two parts that drive one wire to different values |

The probe on that wire turns coral, and a flag shows when the clock stopped there. **Keep it on the board** saves the stop with the board, so it is still there tomorrow. **Breakpoint** in **Parts → Devices** does the same for the part you selected, when its signal goes on.

## Debug mode

Press <kbd>F3</kbd>. Now a single tick is opened up so you can see the order in which gates settle.

- **Next level** moves on by one layer of gates. **Level back** returns.
- **Next gate** moves on by one gate. **Gate back** returns.
- The list at the bottom of the **Debug** panel shows the gates in that order. Click one to go to it.
- **Show it** marks the gate on the board.
- **Transistors** opens it further.

The order shows what depends on what. It does not show time. For time, you need a [chip spec](tapeout.md).

Press <kbd>F3</kbd> again to leave.

## The usual suspects

| You see | Look for |
| --- | --- |
| The lamp is always X | An empty pin on a chip or a memory |
| Right, but one tick late | One flip-flop too many in that path |
| Right for small numbers only | A carry wire missing, or a bus split in the wrong order |
| **Bus clash** | Two TRI gates enabled at once |
| It works alone but not in the chip | Pins in a different order from what you expect. Open the chip in place and look |
| It changes without a tick | You are looking at a gate output, not a register |

## Keep a recording

**Export trace** saves the circuit and what happened to a file, so somebody else can step through the same fault. It contains your design, so check it before you share it.
