# Gates

A gate looks at its inputs and gives one answer. Click the switches in each example to try it.

| Gate | Output is 1 when | Transistors |
| --- | --- | --- |
| [NOT](#not) | the input is 0 | 2 |
| [BUF](#buf) | the input is 1 | 4 |
| [AND](#and) | both inputs are 1 | 6 |
| [NAND](#nand) | at least one input is 0 | 4 |
| [OR](#or) | at least one input is 1 | 6 |
| [NOR](#nor) | both inputs are 0 | 4 |
| [XOR](#xor) | the inputs are different | made from other gates |
| [XNOR](#xnor) | the inputs are the same | made from other gates |

[MUX](#mux) and [TRI](#tri) choose and connect signals.

The small tables show all four [signals](../basics/signals.md), not only 0 and 1. A floating input counts as unknown.

## NOT

Turns a signal around. It is also called an inverter.

:::board not 190

:::truth NOT

## BUF

Repeats its input. It changes nothing about the answer. It is useful for giving a wire a name, or for holding a place.

:::board buf 190

:::truth BUF

## AND

1 only when both inputs are 1. Use it to let a signal through only when another one allows it.

:::board and 220

:::truth AND

## NAND

The opposite of AND. Every other gate can be built from NANDs alone, which is why the campaign starts with it.

:::board nand 220

:::truth NAND

## OR

1 when either input is 1, or both are.

:::board or 220

:::truth OR

## NOR

The opposite of OR. Two of them, crossed over, make a [memory of one bit](../basics/clocks.md#memory-without-a-clock).

:::board nor 220

:::truth NOR

## XOR

1 when the inputs are different. It adds two bits without the carry, and it flips a signal on demand: when one input is 1, the output is the opposite of the other.

:::board xor 220

:::truth XOR

## XNOR

1 when the inputs are the same. To test whether two numbers are equal, use one for each bit and AND the answers together.

:::board xnor 220

:::truth XNOR

## MUX

Chooses one of two signals. The bottom input is the selector: **0 takes the top input, 1 takes the middle one**. Its answer can be a whole bus.

:::board mux 260 | Change **Sel** to choose between A and B.

If the selector is X but both inputs are the same, the answer is still known.

## TRI

Connects or lets go. When the lower input is 1, the top signal goes through. When it is 0, the output is Z, as if the wire had been cut.

:::board tri 220 | Turn **En** off and the lamp has nothing driving it.

:::truth TRI

Use TRI when several parts share one wire. Turn on exactly one of them at a time. See [Shared bus](buses.md#shared-bus).

## Gates for a whole bus

To put a gate on every bit of a bus, set **Width** and use [Wide gates](library.md#wide-gates). For more than two inputs, chain ordinary gates: the output of one AND goes into the next.
