# Write programs

A processor on your board can run programs that you write in Tapeout. Every step you take in the code is a real tick on the board.

## Start here

1. Open **Projects → Computers → Tapeout-8 Computer**.
2. Press <kbd>F4</kbd>. The code opens beside the board.
3. Change something and press <kbd>Ctrl</kbd> <kbd>Enter</kbd>. The program is built, loaded into the ROM and started. The words it became are in [Memory](../parts/memory.md#see-and-change-what-is-inside).

## Follow a program

- Click left of a line number to set a **breakpoint**. Press <kbd>F5</kbd> to run until it is reached.
- <kbd>F10</kbd> runs one line. <kbd>F11</kbd> goes into a call. <kbd>Shift</kbd> <kbd>F10</kbd> goes one line **back**.
- <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>W</kbd> lights up the wires that the line uses.
- Pick a part on the board and the lines that use it are marked.

## Languages

| Language | For |
| --- | --- |
| **Tapeout-8** | The small computer in the campaign |
| **RISC-V assembly** | The RISC-V computers |
| **C** | The RISC-V computers. You need to install a RISC-V version of GCC. Tapeout finds it |
| **VCB assembly** | Boards imported from Virtual Circuit Board |
| **Your own** | A processor you designed |
| **Verilog** | Describing a circuit in text. It becomes a part on your board |

## Tapeout-8

Eight-bit registers and sixteen instructions. Labels end with a colon and comments begin with a semicolon.

```
        LDI  R0, 10     ; start at ten
        LDI  R1, 1
again:  SUB  R0, R1     ; one less
        JNZ  again      ; until it reaches zero
        HALT
```

| Code | Instruction | What it does |
| --- | --- | --- |
| 0 | `NOP` | Nothing |
| 1 | `LDI Rd, number` | Put a number in a register |
| 2 | `ADD Rd, Rs` | Add |
| 3 | `SUB Rd, Rs` | Subtract |
| 4 | `AND Rd, Rs` | AND, bit by bit |
| 5 | `OR Rd, Rs` | OR, bit by bit |
| 6 | `XOR Rd, Rs` | XOR, bit by bit |
| 7 | `ADDI Rd, number` | Add a number |
| 8 | `LD Rd, address` | Read from memory |
| 9 | `ST Rd, address` | Write to memory |
| 10 | `LDR Rd, Rs` | Read from the address in a register |
| 11 | `STR Rd, Rs` | Write to the address in a register |
| 12 | `JMP label` | Go to a label |
| 13 | `JZ label` | Go there if the last answer was zero |
| 14 | `JNZ label` | Go there if it was not zero |
| 15 | `HALT` | Stop |

Adding, subtracting and the logic instructions set two flags: **Z** for zero and **N** for negative.

## Your own instructions

If you design a processor with its own instructions, choose **Your own instruction set**. A file called `machine.isa` opens. List each instruction and its bits, and the editor understands your language at once.

Full help while typing arrives when your machine proves it can compute anything. Tapeout tests that on a private copy: it runs each instruction and then a short program with a loop and a decision. If something is missing, the editor says what.

## Make the editor yours

The **…** menu opens four plain files: `theme.json` for colors, `keys.json` for keys, `panels.json` for your own panels of signals and registers, and `layouts.json` for arrangements.

<kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>D</kbd> moves the editor to a window of its own, for a second screen.

!!! note "It is safe to experiment"
    Your program runs only on the simulated machine. It cannot read files on your computer.
