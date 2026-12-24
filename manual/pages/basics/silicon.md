# Down to transistors

Every gate is made of transistors, and a transistor is a switch that is worked by a signal. In Silicon mode you can open a gate to watch them, or wire your own.

## Two kinds of switch

| Part | Joins its two ends when its gate is |
| --- | --- |
| **NMOS** | 1 |
| **PMOS** | 0 |

They come in pairs. PMOS switches connect the output to the supply, which is 1. NMOS switches connect it to ground, which is 0. In a good gate, exactly one of those paths is joined at any time.

## An inverter

:::cmos not | **Click A.** When A is 0, the upper switch joins Y to the supply. When A is 1, the lower one joins Y to ground.

## A NAND

:::cmos nand | Two upper switches side by side, two lower switches in a row. Y is 0 only when **both** lower switches are joined.

NAND takes four transistors. AND takes six, because it is a NAND followed by an inverter.

## Look inside a gate

Select a NOT, NAND or NOR and press <kbd>F5</kbd>, or double-click it. You see its transistors with the values they have right now. A yellow **Live mirror, read only** tag reminds you that you are looking, not editing. **Back to gate** or <kbd>Esc</kbd> takes you back.

## Build your own

1. In the Parts tray choose **Build cell**. The board turns dark, with a supply rail above and a ground rail below.
2. Place PMOS and NMOS parts and join them with wire.
3. Choose **Verify & promote**.

Verify tries all four states on every input, not only 0 and 1. If it matches a known gate, that gate now uses your transistors. A small teal corner marks it on the board.

## Two ways to go wrong

| You see | It means | Fix |
| --- | --- | --- |
| **VDD is shorted to GND**, and a red path | The supply is joined straight to ground | Two switches are on at once. Look for a PMOS where an NMOS belongs |
| **Z** on the output | Neither path is joined | A wire is missing, or both switches are off together |

Silicon mode is about switches. It does not model voltage curves or analog effects.
