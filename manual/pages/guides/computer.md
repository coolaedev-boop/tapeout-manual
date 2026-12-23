# Build a computer

A processor does three things over and over: fetch an instruction, work out what it means, and do it. You already have every part it needs.

## The parts

| Part | Job | Build it from |
| --- | --- | --- |
| **Program counter** | Holds the address of the next instruction | A register and an adder |
| **Program memory** | Holds the instructions | [ROM](../parts/memory.md#rom) |
| **Decoder** | Turns an instruction into control signals | Gates, or a small ROM |
| **Registers** | Hold the numbers in use | [Register file](../parts/memory.md#register-file) |
| **ALU** | Calculates | [The library](../parts/library.md#alu) or your own |
| **Data memory** | Holds everything else | [RAM](../parts/memory.md#ram) |

## An order that works

1. **Count.** Make the program counter and feed it to a ROM. Step it and watch instructions go by.
2. **Load.** Decode one instruction that puts a number in a register.
3. **Add.** Connect two registers to the ALU, and its answer back to the register file.
4. **Remember.** Add RAM with a load and a store instruction.
5. **Jump.** Put a MUX in front of the program counter so that it can take a new address.
6. **Decide.** Let the zero flag choose whether that jump happens. Now it can run any program.

Test each step before the next one. Zone 4 of the campaign leads you through the same path.

## Watch one instruction

On a board with a processor, the tape deck has **Step by**: Tick, Clock or Instruction. Choose **Instruction** and press **Step**. With nothing selected, Inspect shows the program counter, the registers and the instruction it is at. **Why?** shows where the program counter came from, **Open Code** goes to the line, and **Transistors** checks every gate of the computer against its transistors.

## Talk to the outside

Give each device an address, as if it were memory. When the processor writes to that address, enable the device instead of the RAM.

- A framebuffer for pictures
- A keyboard for input
- A timer, so that a game runs at a steady speed

The Browser lists these under **Plugged in**, with a lamp for each. Whatever your computer prints appears in the **Console** at the bottom, and you can type there. See [Devices](../parts/devices.md) for more.

## More than one core

Two processors can share memory if only one uses it at a time. An **arbiter** decides whose turn it is. If each has a cache, they also need to tell each other when something changes. Open **Coherent Dual-Core** in the examples and step it to see both.

## Machines to take apart

| Computer | Worth looking at |
| --- | --- |
| **CMOS Teaching CPU** | Four bits, open down to its transistors |
| **Tapeout-8 Computer** | Small enough to follow every wire |
| **RISC-V Starter Computer** | A real instruction set, with 64 KB of memory. Program it in C |
| **Catch the Star** | A complete game with two cores and a screen |
| **TQ-2008** | Four 64-bit cores with three levels of cache |
