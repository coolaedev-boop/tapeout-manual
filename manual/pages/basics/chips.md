# Chips inside chips

A chip is a circuit you have packed up and given a name. You use it like any other part, and you can open it at any time to see it working.

:::board adder 420 | A four-bit adder made of four full adders. Each of those is made of two half adders. **Change either number** on the sliders.

## Make a chip

1. Select the parts that belong together.
2. Press <kbd>Ctrl</kbd> <kbd>E</kbd> or choose **Make chip**.
3. Name it.

Every wire that crossed the edge of your selection becomes a pin. Name the wires first and the pins get good names.

## Go inside

Double-click a chip, or select it and choose **Go inside**. The board opens up out of it, the path at the top of the window grows by one name, and you see that chip's circuit with the live values it has **in that place**. Two copies of the same chip can show different values. Press <kbd>Esc</kbd> to come back out.

Inside a chip you can also choose **See transistors**. It opens the gate you picked, or the first one that has a transistor drawing.

## One design, many copies

All copies of a chip share one design. Change it once and every copy changes. The Browser shows how many there are, such as `shared ×4`.

To change only one, go inside it and choose **Make this copy unique** at the top of the board. It gets a design of its own.

## Good habits

- Test before you pack. A fault is easier to find while everything is in view.
- Pack small things. A chip that does one job gets used again.
- Name pins for what they mean, such as `Carry`, not where they go.

## Where chips are kept

Chips are saved under **My chips** and can be used on every board. Placing one on another board copies its design there, so changing that board never breaks an old one.
