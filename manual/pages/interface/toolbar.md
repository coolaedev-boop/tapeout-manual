# The toolbar

The toolbar changes with the mode. Hover over a grey button to see why it’s unavailable.

## The four main tools

| Tool | Key | What it does |
| --- | --- | --- |
| **Select** | <kbd>V</kbd> | Pick, move and box-select parts. Flip switches |
| **Lay tape** | <kbd>W</kbd> | Drag a strip in any direction, or click its two ends |
| **Probe** | <kbd>P</kbd> | Click a pin or tape to follow its signal in the Signals panel |
| **Cut** | <kbd>X</kbd> | Click a strip or part to remove it |

In Silicon, **Lay tape** becomes **Wire**, because transistors are joined with plain wire.

## The groups in Logic

| Group | Buttons |
| --- | --- |
| **History** | Undo, Redo |
| **Tools** | Select, Lay tape, Probe, Cut |
| **In your hand** | The part you are about to place, with its color, width and direction |
| **Make** | **Make chip** packs the selection. **Duplicate** copies it. **Stamp** makes rows of [copies](../guides/scale.md#make-many-at-once) |
| **Arrange** | Rotate, Mirror, Tidy up, Align, Copy, Paste, Delete |
| **Find** | **Quick place** finds any part by name |
| **View** | Values, Map, pale or dark board, zoom |

### In your hand

Set the color and width **before** you place something and it arrives ready. Click the number to type one, or to see the other sizes the part has. Shift-click a pin on the board to copy its width.

### The strip at the right end

When there is one main thing to do next, it is a strip of tape at the right end: **Verify** in a level, **Grade** in a challenge, **Exit debug**, or **Tape it out**. The sandbox has none.

## Groups that come and go

One extra group appears when it is useful, and leaves again:

| When | Group |
| --- | --- |
| You select a memory | **Edit**, **Load file**, **Save file** |
| You select a screen | **Bigger**, **Edit** |
| The board is a computer | **Boot**, **Save disk**, **Type into it**, and **Bigger** if it has a screen |
| The board came from Virtual Circuit Board | **Original**, **Tape** |

## In the other modes

| Mode | Groups you will not see in Logic |
| --- | --- |
| **Silicon** | Rails (VDD, GND) and Devices (PMOS, NMOS, Node) |
| **Debug** | Step gate by gate, stop when something happens, ask why, record and replay |
| **Tapeout** | Process, era, clock speed, and overlays for slow paths, heat and clocks |
| **Assemble** | Breadboard or PCB, jumper wire, meter, power, and the four PCB steps |

## Make it yours

Click the gear at the right end. Drag groups to reorder them, press **✕** to remove one, and add others from the shelf. **Put it back** restores the original. You can also choose **Small tools**, **Words only** or **Icons and words**. Each mode remembers its own arrangement.
