# Ready-made chips

These are common chips in any size you ask for. They are ordinary circuits. You can open them, study them and change them.

Pick one from **Parts → Logic chips**. Set its width in the toolbar while it is in your hand, then click the board. The same number is in Inspect afterward, and the wires stay on when you change it. It goes away once you change the inside of the chip.

## Adder

Adds two numbers. In **Ripple adder** the carry passes from each bit to the next, which is simple but gets slower as it gets wider. **Adder** looks ahead in groups of four bits and stays fast.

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

Joins buses of different widths. It is not in the tray. When a strip ends on a pin of another width, a small card opens there with what you can do: make the tape wider, or put an adapter in between. Going wider, it fills the new bits with 0, or keeps the sign so that a negative number stays negative. Going narrower, it takes the low bits or the high bits. If you leave it for later, **Match widths** in Inspect does the same.

## Repeat

Takes one of **your** chips and makes a row of them. Use [Stamp](../guides/scale.md#make-many-at-once), and choose what happens to the wires. **Shared** gives each copy its own bit of a bus. **In a chain** passes a signal from one copy to the next, as an adder does with its carry.

This is the quickest way from a one-bit chip to a 32-bit one.

## Wide gates

One gate for every bit of a bus. An eight-bit wide AND takes two eight-bit numbers and gives an eight-bit answer. A wide MUX or TRI has one control shared by every bit. Double-click it to see the separate gates.

## Register

One flip-flop for every bit of a bus. It stores the whole number at each tick.
