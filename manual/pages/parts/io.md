# Switches and lamps

These let you put signals in and see what comes out.

## Switch

Sends 0 or 1. Click it to change it. One bit wide.

:::board buf 190 | A switch on the left and a lamp on the right, with a BUF between them.

In Inspect you can make it a **One-clock button** instead. It then gives 1 for a single tick each time you press it.

## LED

Lights for 1 and stays dark for 0. For X it is hatched, and for Z it shows only a dashed ring.

## DIP switch

A row of small sliders, one for each bit, for setting a number. The width is 1 to 64. Click one slider to flip that bit. In Inspect you can type the whole number instead, such as `0x4A`.

:::board bus 210 | A DIP switch and a hex display.

## Bus display

Shows the value of a bus as a number in hexadecimal. Good for checking the middle of a circuit without adding lamps.

## Toggle

Turns a quick press into a lasting change. Each time its input goes from 0 to 1, its output flips and stays there. Use it for things like a power button.

:::board toggle 210 | Turn the switch on and off a few times. The lamp changes on every second click.

!!! note "Unused inputs"
    An input with nothing on it reads as Z, and gates treat that as unknown. If a lamp shows X for no clear reason, look for an empty pin.
