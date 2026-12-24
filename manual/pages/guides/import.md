# Bring in other designs

Tapeout reads boards from Virtual Circuit Board and circuits written in Verilog.

## From Virtual Circuit Board

Drop a `.vcb` file on the window, or choose **Projects → Imports → Import**. It opens as a board. Every pixel is where you put it, drawn in Tapeout's own way: gates show their symbol, an arrow goes into a gate, a ring marks where a signal comes out, and crossing traces pass on a small bridge.

![A Virtual Circuit Board file, open in Tapeout](../img/vcb.png)

1. **Look around and run it.** The tape deck works as on any board, exactly tick for tick. Click a pixel and Inspect tells you its ink, its value and what it will turn into. The Browser lists every ink on the board. Click a line to go to the next place that uses it.
2. **Choose Turn into tape**, the strip at the right end of the toolbar. The pixels become gates, tape and chips that you can edit. If something has no match, it gets a ring on the board and a line in the report. A big file takes a moment. You can look around while it works, or press **Cancel**.
3. **Compare.** **Original** and **Tape** in the toolbar switch between the two. A small picture of the original stays on your board. Drag it where you like, or click its tape to put it away. Click something in it to find the same signal on the tape. **Undo** brings it back.

Your file is never changed.

Before you turn it into tape, Inspect has a switch called **Keep VCB's exact timing**. Off is faster. On, every tick is the same as in the original, which some boards need. Names you give to parts are remembered for that file.

If the board's program is kept as a listing, press **Use its program** in Inspect. Once the board is in tape, you can also change the listing in [Code](code.md). A saved memory goes in with [**Load file**](../parts/memory.md#files).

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
