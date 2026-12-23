# Use the network and Bluetooth

A board can fetch a web page, read a sensor or play sound through your headphones.

## Try one first

These are in **Projects → Examples**:

| Board | Shows |
| --- | --- |
| **Wi-Fi Reader** | Fetching a page, byte by byte |
| **Bluetooth Sensor Monitor** | A live reading on plain wires |
| **Bluetooth Button and Light** | A small state machine that talks to a gadget |
| **Bluetooth Speaker** | Sound from a ROM |

## Connect a device

1. Place the device from **Parts → Devices**.
2. Select it on the board, or under **Plugged in** in the Browser. Its settings are in Inspect.
3. Try it without hardware first: **Connect simulated device** for Bluetooth, **Simulated headphones** for sound, **Test offline** for the web.
4. To use the real thing, choose **Find real devices** or **Find audio outputs** and pick yours from the list. A web address needs **Allow one read**.

Search runs only when you press the button, and it shows only devices that fit.

## What a board may do

| Rule | |
| --- | --- |
| Nothing connects by itself | A saved board holds wires only. You choose the device each time |
| Changing a device is separate | It is off until you turn on **Let the board change this device** |
| Going back in time disconnects | A reset, an edit or a rewind ends the connection |
| Ethernet stays private | A computer on your board can call out to public addresses, but nothing can call in |

## Headphones

Pair them in your computer's own settings first. Then choose them as the output of **Audio out**. The Bluetooth Speaker board needs a clock of 50 kHz or more to keep the sound steady.

**Load sound into Audio clip** puts your own file on the board. It becomes part of the board, so share only sound that you may share.

## Test with a script

A plan can press the switches, check the outputs and even drop the connection at chosen ticks. It is run from the command line, and [Files](../reference/files.md#command-line) lists the options.
