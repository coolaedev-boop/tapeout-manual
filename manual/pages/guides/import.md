# Bring in other designs

Tapeout reads boards from Virtual Circuit Board and circuits written in Verilog.

## From Virtual Circuit Board

1. Choose **Projects → Imports → Import** and pick a `.vcb` file.
2. Look at the report. It lists what will work and what will not. Click a line to see the place on the board.
3. Choose what to do:

| Choice | Result |
| --- | --- |
| **Run source** | Runs the board exactly as it was, tick for tick |
| **Convert** | Makes an ordinary Tapeout board that you can edit |

Your original file is never changed.

A converted board can run in simpler and faster ways. The **VCB** panel shows how each part of it is being run, from exact copy to built-in Tapeout parts. If the board's program is kept as a listing, choose **Assemble listing** before you run it.

## From Verilog

Choose **Import** and pick a `.v` file. Tapeout reads the structural part of the language: gates, `assign`, simple flip-flops and memories, and modules inside modules. It becomes a chip on your board. If something is outside that, the message names the line.

You can also write Verilog in the [Code editor](code.md#languages).

## Out of Tapeout

| To | Use |
| --- | --- |
| Verilog | **Export Verilog** on a chip |
| A circuit board or an FPGA | [Assemble](assemble.md#exports) |
| A piece of text | [Copy TAPE+](scale.md#share-a-circuit-as-text) |
| Another player | The `.tapeout` file itself. See [Files](../reference/files.md) |
