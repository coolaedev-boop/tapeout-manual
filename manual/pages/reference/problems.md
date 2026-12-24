# When something goes wrong

## On the board

| You see | Why | Do this |
| --- | --- | --- |
| A lamp is hatched | Its signal is X | Select it and choose **Why X?** |
| A lamp is a dashed ring | Nothing is driving it | Look for a missing strip, or a TRI that is off |
| **Bus clash** | Two outputs disagree on one wire | Turn on only one TRI at a time |
| **VDD is shorted to GND** | A transistor board joins the supply to ground | The line names the transistors. Follow the red path |
| **That makes a feedback loop** | Gates feed back into themselves | Put a **REG** in the loop |
| Tape will not connect | The widths are different | Use a [bus adapter](../parts/library.md#bus-adapter), Split or Merge |
| The clock keys are grey | Nothing on this board uses a clock | Nothing is wrong |
| A button is grey | It does not apply right now | Hold the pointer over it to see why |
| Editing is blocked | You are in the past, in Debug, or in a read-only part | Drag the tape all the way right, or press <kbd>Esc</kbd> |

## Opening a board

| You see | Do this |
| --- | --- |
| **This board didn't open** | Its file is damaged, and the line below says where. **Try again**, or choose **Show the file** and put back a copy |
| A board stays on the loading screen | Very big boards need a second or two. **Cancel** always works, and your last board is still there |

## In a level

| You see | Do this |
| --- | --- |
| A part is missing from the tray | The level wants you to build it |
| Verify fails but it looks right | Check the pin names against the Lesson panel |
| A later level uses the wrong chip | It uses yours. Choose **Use standard library** |

## Speed

| You see | Do this |
| --- | --- |
| The board runs slower than the number you set | That number is a target. Close **Signals** recordings you do not need, or set **Max** |
| The window feels slow on a huge board | Zoom in, and turn off **Values** in the toolbar and **Moving signals** in Options |

## The window

| You see | Do this |
| --- | --- |
| A panel has vanished | Click **＋** in the panel bar |
| Everything has vanished except the board | Press <kbd>Tab</kbd> |
| The layout is a mess | Open the layout menu and choose **Put Builder back** |
| Text is too small | **Options → Display → Interface scale** |
| The movement bothers you | **Options → Accessibility → Reduce motion** |

## Still stuck

Write down what you did last, what you expected and what happened. For a wrong signal, add the tick and the path at the top of the window. Tapeout never sends anything by itself.
