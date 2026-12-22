# Ready-made chips

The **Chip builder** makes common chips in any size you ask for. They are ordinary circuits. You can open them, study them and change them.

Open the panel from **＋** in the panel bar. Choose a chip, set its width, and choose **Place**.

## Adder

Adds two numbers. The carry passes from each bit to the next, which is simple but gets slower as it gets wider.

:::board adder 420 | A four-bit adder, drawn in full.

## ALU

The calculating part of a processor. Three **Op** bits choose what it does:

| Op | Does | Op | Does |
| --- | --- | --- | --- |
| 0 | Add | 4 | XOR |
| 1 | Subtract | 5 | NOR |
| 2 | AND | 6 | Pass A |
| 3 | OR | 7 | Pass B |

It also gives four flags:

| Flag | 1 when |
| --- | --- |
| **Z** | the answer is zero |
| **N** | the answer is negative |
| **C** | a carry came out of the top. After a subtraction, 1 means nothing was borrowed |
| **V** | the answer is too large for a signed number |

## RAM bank

Several separate RAMs behind one set of pins. **Sel** chooses which one you read and write.

## Bus adapter

Joins buses of different widths. Tapeout never changes a width without asking, so this part makes it plain which bits are kept. Going wider, it fills the new bits with 0, or copies the sign so that a negative number stays negative. **Offset** starts from a higher bit.

## Repeat

Takes one of **your** chips and makes a row of them. Choose for each pin what happens:

- **Its own.** Each copy gets one bit of a bus.
- **Shared.** Every copy gets the same signal.
- **Chain.** Each copy passes it to the next, as an adder does with its carry.

This is the quickest way from a one-bit chip to a 32-bit one.

## Wide gates

One gate for every bit of a bus. An eight-bit wide AND takes two eight-bit numbers and gives an eight-bit answer. A wide MUX or TRI has one control shared by every bit. Double-click it to see the separate gates.

## Register

One flip-flop for every bit of a bus. It stores the whole number at each tick.
