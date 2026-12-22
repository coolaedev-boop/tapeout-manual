# Real parts

These are the parts in **Assemble**. They behave like the ones in a parts drawer: they need power, they have legs and they can be put in the wrong way round.

## Your chips

Every chip you taped out is here, in a package big enough for its pins.

| Package | Pins |
| --- | --- |
| DIP | 8, 14, 16, 20, 24, 28, 40 or 64 |
| Grid array (PGA) | 81 to 400, for chips with wide buses |

Only DIP fits a breadboard. The letter after the name is the revision, starting at A.

## Logic chips

The classic 74HC family, for small jobs around your own chip.

| Chip | Holds |
| --- | --- |
| 74HC00 | Four NAND gates |
| 74HC02 | Four NOR gates |
| 74HC04 | Six inverters |
| 74HC08 | Four AND gates |
| 74HC32 | Four OR gates |
| 74HC86 | Four XOR gates |
| 74HC125 | Four TRI gates |
| 74HC138 | Picks one of eight outputs |
| 74HC157 | Four MUXes with one selector |
| 74HC163 | A four-bit counter |

## Lamps and screens

| Part | Notes |
| --- | --- |
| **LED** | Red, yellow, green, blue or white. The long leg goes to the signal. It always needs a resistor |
| **LED bar** | Eight in one package |
| **7-segment digit** | One lamp for each segment, with a shared ground |
| **Hex display** | Takes four bits and draws the digit by itself |
| **Character display** | Takes a character code |
| **Screen** | A color screen on a cable, for a streaming display output |

## Resistors and capacitor

| Part | Values |
| --- | --- |
| **Resistor** | 100, 220, 330, 470, 1k, 4.7k, 10k and 100k ohms |
| **Resistor pack** | Eight with one shared leg |
| **Capacitor** | 100 nF. Put one beside each chip, between power and ground |

Use 330 ohms for an LED. Use 10k to give an input a value when a button is not pressed.

## Buttons and switches

Push button, slide switch, 8-way DIP switch, and a key pad with up to 16 lines.

## Clock and power

| Part | Values |
| --- | --- |
| **Clock can** | 1, 2, 10 or 100 Hz, 1 kHz, 32.768 kHz, and 1, 4, 8, 12, 25 or 50 MHz |
| **USB power** | 5 V or 3.3 V |

A real board has no hidden clock. If your chip has a clock pin, it needs a clock can.
