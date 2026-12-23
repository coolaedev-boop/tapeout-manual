# Devices

Devices connect a circuit to something outside it: your keyboard, the time, a network or a speaker.

!!! note "Nothing connects by itself"
    Network, Bluetooth and sound devices start switched off or simulated. A board can only use the real thing after you select it and connect it yourself in Inspect. The choice is not saved with the board.

Some devices have a number, such as the time of a timer. Set it with **−** and **+** beside the device in your hand, before you put it down.

## Input and time

| Device | What it gives you |
| --- | --- |
| **Keyboard** | One bit per key, up to 60 keys. **Press** stays 1 while you hold a key. **Pulse** is 1 for one tick. Choose **Use my keys** in Inspect so the board gets them and shortcuts do not. <kbd>Esc</kbd> gives them back |
| **Timer** | Changes every 1 to 60,000 milliseconds |
| **VSync** | Beats 60 times a second, for moving pictures |
| **Pointer display** | A screen that shows any part of its memory. One word says where the picture starts, so a program can change the whole picture at once |
| **Clock divider** | A slower clock. It stays on for a number of ticks and off for the same number, from 1 to 8192 |
| **Random** | New random bits each time its clock input goes from 0 to 1. It always starts the same way, so a run can be repeated |

:::board divider 230 | A divider makes a slower clock from a fast one.

:::board random 230 | The **Random** blueprint gives a new digit at every beat of its clock.

## Watching

| Device | What it does |
| --- | --- |
| **Breakpoint** | Stops the clock when a signal goes on. Select the part or pin first. In Debug, **Keep it on the board** also does this for a signal that goes off or reaches a value |
| **Event log** | Writes a line in the Console each time something happens. Click a line to go back to that tick |

## Storage

**VMem** is a memory that works the way it does in Virtual Circuit Board. Its address and data are changed by toggling, one bit at a time. Use it when you bring a board over or want to follow a design made for that game. For anything new, a [RAM](memory.md#ram) is simpler.

To keep something after you close the game, open **Memory → What it starts with** and choose **Start with what’s in it now**. The contents are then saved in the board.

## Network

| Device | What it does |
| --- | --- |
| **Wi-Fi** | Asks for a web page and gives you the bytes one by one |
| **Wi-Fi buffered** | The same, but it puts the whole answer into a memory for you |
| **Ethernet** | A network card for a computer you built. It sends and receives packets through command and status registers |

Ethernet gives your machine a small private network with an address of its own. It can call out to the internet but nothing outside can call in. **Local only** keeps every packet on your computer.

## Bluetooth

| Device | What it does |
| --- | --- |
| **Bluetooth read** | Reads one value from a nearby gadget |
| **Bluetooth sensor** | Stays connected and always holds the newest reading in 32 bits |
| **Bluetooth radio** | Connect, read, write and subscribe, under your circuit's control |

Each has a simulated version that behaves like the real one, so you can build and test with no hardware at all.

## Sound

**Audio out** plays samples that your circuit gives it, through your speakers or paired headphones. Fill its buffer a little ahead. It has a pin that tells you when there is room.

## Pins and registers

Select a device to see its pins, its live state, what it last did and the numbers to write to its registers. On a computer you also find it in the Browser under **Plugged in**. The [device tables](../reference/words.md#device-registers) list them all.
