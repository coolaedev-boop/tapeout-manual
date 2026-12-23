# Switches and lamps

These let you put signals in and see what comes out.

## Switch

Click a switch to flip its signal between 0 and 1.

:::board buf 190 | A switch on the left and a lamp on the right, with a BUF between them.

## Output { #led }

In Logic, choose **Output** for a lamp or lay **Glow** tape on a wire. Both light for 1 and stay dark for 0. In Silicon, choose **LED**.

## Other controls

Hold **Push button** to send 1 until you let go. **Battery** supplies a steady 1. Use the top and bottom buttons on **Number** to increase or decrease the value on a ribbon.

## DIP switch

A row of small sliders, one for each bit, for setting a number. The width is 1 to 64. Click one slider to flip that bit. In **Test bench** you can type the whole number instead, such as `0x4A`.

:::board bus 210 | A DIP switch and a hex display.

## Bus display

Shows the value of a bus as a number in hexadecimal. Good for checking the middle of a circuit without adding lamps.

## Toggle

Find it under **Blueprints**. It turns a quick press into a lasting change. Each time its input goes from 0 to 1, its output flips and stays there. Use it for things like a power button.

:::board toggle 210 | Turn the switch on and off a few times. The lamp changes on every second click.

!!! note "Unused inputs"
    A pin of a chip or a memory with nothing on it is unknown. If a lamp shows X for no clear reason, look for an empty pin. Put **Power** tape on it for a 1. For a 0, add a **NOT** after the power.
