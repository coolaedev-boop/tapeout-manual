# Your first circuit

You will build a lamp that lights only when two switches are both on. This is what you are aiming for.

:::board first 230 | The finished circuit. Turn on **A** and **B** together.

## Open an empty board

1. On **Home**, choose **Projects**.
2. Choose **New board**. You get an empty board with the **Parts** tray open along the bottom.

## Place the parts

1. In the Parts tray, choose **Controls**, then click **Switch**. It is now in your hand.
2. Click the board to put it down. Place a second switch below the first.
3. Choose **Gates**, click **AND**, and place it to the right of the switches.
4. Choose **Controls** again, click **LED**, and place it to the right of the gate.
5. Press <kbd>Esc</kbd> to empty your hand.

!!! tip "Faster"
    Press <kbd>/</kbd> and type a part's name to pick it up without the tray. The keys <kbd>1</kbd> to <kbd>9</kbd> hold your most used parts.

## Join them with tape

1. Press <kbd>W</kbd> for **Lay tape**.
2. Drag from the pin on the first switch to the top pin on the flat side of the AND gate.
3. Drag from the second switch to the other pin on that side.
4. Drag from the toothed side of the gate to the lamp.

The flat side of a gate is where signals go in. The teeth point to where the answer comes out.

## Try it

Press <kbd>V</kbd> for **Select**, then click the switches. Bright tape carries a 1. Dim tape carries a 0. The lamp lights only when both switches are on.

There is nothing to start. A board without a clock answers at once.

## Check every case

Open **Test bench** from the bar on the right. It lists all four ways the two switches can be set, and what the lamp does for each. Click a row to set the switches to it.

## Keep it as a chip

1. Drag a box around the gate only.
2. Press <kbd>Ctrl</kbd> <kbd>E</kbd>, or choose **Make chip**.
3. Give it a name.

The gate is replaced by a sheet of blueprint paper with your name on it. The same chip is now under **My chips**, ready to use on any board. Double-click it to look inside.

## Save

Press <kbd>Ctrl</kbd> <kbd>S</kbd>. On a Mac you can use <kbd>Cmd</kbd> for every <kbd>Ctrl</kbd> shortcut in this manual.

## Next

Swap the AND for another gate and see what changes. All of them are on the [Gates](../parts/gates.md) page. When you are ready for something bigger, read [From idea to chip](workflow.md) or start [the campaign](campaign.md).
