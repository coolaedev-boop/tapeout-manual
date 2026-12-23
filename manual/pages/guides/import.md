# Bring in other designs

Tapeout reads boards from Virtual Circuit Board and circuits written in Verilog.

## From Virtual Circuit Board

Drop a `.vcb` file on the window, or choose **Projects → Imports → Import**. It opens as a board, with the same pixels it had in Virtual Circuit Board.

![A Virtual Circuit Board file, open in Tapeout](../img/vcb.png)

1. **Look around and run it.** The tape deck works as on any board, exactly tick for tick. Click a pixel and Inspect tells you its ink, its value and what it will turn into.
2. **Choose Turn into tape**, the strip at the right end of the toolbar. The pixels become gates, tape and chips that you can edit. If something has no match, it gets a ring on the board and a line in the report. A big file takes a moment. You can look around while it works, or press **Cancel**.
3. **Compare.** The toolbar now has **Original** and **Tape**, so you can switch between the two or keep the original beside your board. **Undo** brings it back.

Your file is never changed.

With nothing selected, Inspect shows **How it runs**. **Tapeout parts** is fast. **Exact copy** keeps every tick the same as in the original, which some boards need. Names you give to traces are remembered for that file.

If the board's program is kept as a listing, open it in [Code](code.md) and choose **Assemble and load**. A saved memory goes in with [**Load file**](../parts/memory.md#files).

## From Verilog

Choose **Import** and pick a `.v` file. Tapeout reads the structural part of the language: gates, `assign`, simple flip-flops and memories, and modules inside modules. It becomes a chip on your board. If something is outside that, the message names the line.

You can also write Verilog in the [Code editor](code.md#languages).

## Out of Tapeout

| To | Use |
| --- | --- |
| Verilog | **Export Verilog** on a chip |
| A circuit board or an FPGA | [Assemble](assemble.md#exports) |
| A piece of text | [Copy as TAPE+](scale.md#share-a-circuit-as-text) |
| Another player | The `.tapeout` file itself. See [Files](../reference/files.md) |
