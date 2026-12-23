# The campaign

Start by wiring two transistors into an inverter. Later you’ll reuse the parts you build to make a processor and write programs for it.

Open it from **Home**, or press <kbd>F2</kbd>.

## The seven zones

| Zone | You build |
| --- | --- |
| 1. Switches and logic | An inverter and a NAND from transistors, then the other gates and a half adder |
| 2. Buses and arithmetic | Adders, subtraction, selectors and an ALU |
| 3. Clock, state and memory | An enabled flip-flop, registers, a program counter, RAM and ROM |
| 4. Single-core CPU | A decoder, branches and a processor that runs a program |
| 5. Program your CPU | Programs that add numbers, find the largest value and change data |
| 6. Multi-core | A shared bus, an arbiter, a lock and two processors working together |
| 7. Tapeout | The same work on two cores, then four, then the final check |

You can start Zone 2 after **Two Coins** and Zone 3 after **2-to-1 MUX**. The **Program Counter** needs both the **8-Bit Register** and the **4-Bit Ripple Adder**. You can skip levels marked **Optional**.

## In a level

- The **Lesson** panel says what the circuit must do, names its pins and shows the par score.
- **Verify** tests your circuit. You can also press <kbd>Enter</kbd>. The rows run on the board while you watch.
- If a test fails, the switches are set to the first failing case and the wrong output is marked. Fix it and verify again.
- When every row is right, the card shows your stars and the next level. Any key skips the scene before it, then <kbd>Enter</kbd> starts the next level and <kbd>Esc</kbd> goes back to your board.
- Some parts may be missing from the tray on purpose. Build them from the parts you have.

## Hints

**Bobbin** is the small robot at the edge of the Parts tray. He shows what the level asks and gives the hints. Click him to read his note again. He is quiet while you work.

Press <kbd>H</kbd> or choose **Next hint** on his note. There are four, and each one says more than the last. After the fourth, **Guided solution** shows a working circuit and opens the next level. The level is then marked for another try, so you can come back and do it by yourself.

For just the circuit requirements, turn on **Spec only** in **Options → Accessibility**. In the same place you can set Bobbin to **Quiet** or **Off**. When he is off, the hints are in the Lesson panel.

## Stars

| Star | How to earn it |
| --- | --- |
| First | The circuit is correct |
| Second | You used no more gates than par |
| Third | The longest chain of gates is no longer than par |

On levels with a cycle target, the two extra stars are for clock cycles and gate count. A correct answer always opens the next level, whatever the score. Your computer's speed never matters.

## Your parts

Later levels can reuse the parts you’ve built. On arithmetic levels, choose **Use standard library** to use the supplied parts.

Pick any finished level on the map to **Open my part** or **Use in sandbox**.
