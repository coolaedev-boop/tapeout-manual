# Run and rewind

The tape deck along the bottom runs the board's clock. It also remembers what happened, so you can wind back and look.

:::board counter 230 | A counter. It goes up by one at each beat of the **Clock** tape on the left.

## The keys

| Key on the deck | Shortcut | What it does |
| --- | --- | --- |
| **Play** or **Pause** | <kbd>Space</kbd> | Runs the clock, or stops it |
| **Step** | <kbd>.</kbd> | One tick |
| **+10** | | Ten ticks |
| **Back** | | One tick back |
| **Reset** | | Back to the start. Registers and RAM return to their first values |

## Step by

On a board with a processor you can choose how far **Step** and **+10** go: one **Tick**, one **Clock** or one whole **Instruction**. Inspect says which instruction it is at and what that one does. **Back** always goes one tick back.

## Speed

Drag the slider, or click the number to type a speed. You can write `2 Hz`, `5 kHz` or `10 MHz`, or choose **Max**. The number is a target. How fast a board really runs depends on its size and your computer, and Telemetry shows the true figure.

## Is it running?

Look at the reels. They turn while the clock runs and stop when it is paused. You can still flip switches when they are still.

If something is wrong, the line above the tape turns red and says what:

| It says | Means |
| --- | --- |
| **Bus clash** | Two parts are driving the same wire with different values |
| **Short circuit** | A transistor board joins the supply straight to ground |

## Rewind

Drag the tape between the two reels to the left. The whole board goes back with it: tape, lamps, registers and memory. Drag right to come forward again.

If you flip a switch after winding back, history splits there. The deck puts a gold mark there, and the old future is dropped once you carry on. A coral mark shows where a stop was reached. Point at a mark to read its tick.

The recorder keeps a limited stretch of ticks. At very high speed it cannot keep them all. Turn on **Record every tick** in the speed menu when you need each one.

!!! note "No clock on the board"
    The keys are grey, because nothing waits for a tick. Changes show right away.
