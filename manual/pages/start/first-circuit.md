# Your first circuit

Make a lamp that needs both switches to turn on. Try it here first.

:::board first 230 | **A** starts on. Turn on **B**, then switch either one off. What happens to the lamp?

## Open an empty board

1. From **Home**, choose **Sandbox**, then **New board**.
2. Name the board and choose **Start in Logic**.

## Place the parts

1. In **Parts**, open **Controls** and pick **Switch**. Place two switches on the left, one below the other.
2. Pick **Output** and place it to the right, level with the top switch.
3. Press <kbd>Esc</kbd> to put the part down.

!!! tip "Faster"
    Press <kbd>/</kbd> and type a part name to find it.

## Join them with tape

1. Press <kbd>W</kbd>. Drag from the top switch to the output.
2. Drag a second strip from the lower switch toward the right. Stop below the middle of the first strip.
3. Choose **AND** in **Gates**. Drag it vertically across both strips, halfway between the switches and the output.
4. Check that the teeth point toward the output. If they face the switches, press <kbd>V</kbd>, select the gate and press <kbd>T</kbd>.

## Try it

Press <kbd>V</kbd> and click each switch. With just one switch on, the tape lights up to the gate. Turn on both and the signal reaches the lamp. You can leave the clock stopped.

## Check every case

Open **Test bench** and try the four rows. Only the row with both inputs set to 1 should light the lamp.

## Keep it as a chip

Select the AND strip and choose **Make chip** or press <kbd>Ctrl</kbd> <kbd>E</kbd>. The wires crossing the edge of the chip become its pins. Find the chip in **My chips** or double-click it on the board to look inside.

## Save

Press <kbd>Ctrl</kbd> <kbd>S</kbd> to save. On a Mac, use <kbd>Cmd</kbd> in place of <kbd>Ctrl</kbd>.

## Next

Try [OR and XOR](../parts/gates.md) with the same switches, or start [the campaign](campaign.md).
