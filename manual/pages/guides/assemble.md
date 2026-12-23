# Breadboards and PCBs

**Assemble** is a desk. Take the chip you taped out, add real parts, and make something you could build in real life.

It has two halves. Choose one at the left end of the toolbar.

| | Breadboard | PCB |
| --- | --- | --- |
| **For** | Trying things quickly | A finished board |
| **You join parts with** | Jumper wires | Copper tracks |
| **You can export it** | No | Yes |

## Breadboard

![A chip on a breadboard](../img/breadboard.png)

The holes are joined underneath. Each short column of five is one connection, and the long rows at the edges carry power and ground.

1. Drag **USB power** to the desk. Connect it to the red and blue rows.
2. Open **My chips** and place your chip across the gap in the middle.
3. Connect its power and ground pins. Add a 100 nF capacitor beside it.
4. Add an LED with a 330 ohm resistor in line.
5. Give it a **Clock can** if it has a clock pin.
6. Turn on the **Power**.

**Wire it up** does the first steps for you. It places the chip with power, a clock and a lamp or switch for each pin.

### If something is wrong

The desk tells you, in words, on the part:

| It says | Do this |
| --- | --- |
| No power | Wire the chip's supply and ground pins |
| Taking too much current | Put a 330 ohm resistor in line with the LED |
| Wrong way round | Turn the LED. The long leg goes to the higher voltage |
| Two outputs joined | Remove one of the wires |
| An input with nothing on it | Add a 10k resistor to power or ground |
| More than a USB port gives | Use fewer lamps, or larger resistors |

Use the **Meter** to read the voltage at any hole.

## PCB

The breadboard you built becomes a circuit board in four steps. The strip at the top shows where you are.

![Laying out a circuit board](../img/pcb.png)

1. **Place.** Set the board's outline and arrange the parts. Thin lines show what still has to be joined. **Place parts** gives you a start.
2. **Route.** Draw copper from pad to pad. There are two layers: front and back. Press **Via** to change sides. **Auto-route** finishes what is left.
3. **Check.** The rule check finds tracks that touch, come too close or are missing. Click a line in the list to go there.
4. **Export.** Choose what you want to make.

### Exports

| Export | What you get |
| --- | --- |
| **Board house** | A zip with everything a circuit-board maker asks for: copper, mask, printing, outline, drill holes, a parts list and part positions |
| **KiCad** | A project you can open and continue in KiCad |
| **FPGA** | Your chip's logic for an iCEBreaker or an iCE40-HX8K board, with pins assigned and a report |

Board house refuses while a route is missing or a rule is broken. That is on purpose, because a mistake there costs money.

!!! warning "Before you order"
    Look through the files in another viewer and check the parts against their data sheets. Your chip itself cannot be bought. To run it in real life, load it into an FPGA.
