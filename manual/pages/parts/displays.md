# Displays

From one digit to a full-color screen.

## 7-segment

Shows a number in hexadecimal, one digit for every four bits.

:::board counter 230 | A 7-segment digit on a counter.

## 8 × 8 matrix

Sixty-four small lamps on one 64-bit bus. Bit 0 is the top left. Each group of eight bits is a row.

:::board pixels 260 | **Click the small sliders** to draw.

## Text screen

Its name in Parts is **ASCII CRT**. It shows the character whose code is on its eight-bit bus. `0x41` is the letter A.

:::board rom 230 | A ROM feeds the screen one letter after another.

## Framebuffer

A color screen that is also a memory. Each pixel has an address. Write a color there and the pixel changes.

:::board screen 300 | Random colors written to every pixel in turn.

| Setting | Choices |
| --- | --- |
| Size | 1 to 1024 pixels each way. Ready-made: 64 × 64, 128 × 128 and 256 × 256 |
| Color | Black and white, four greys, RGB332, RGB444, RGB565, RGB888 |

The names tell you how the bits are divided. RGB332 has three bits of red, three of green and two of blue, which fits in one byte.

To find a pixel's address, multiply its row by the width of the screen and add its column.

## Streaming display

A screen without an address. It takes pixels one after another, from left to right and top to bottom, as an old television did.

| Pin | Use |
| --- | --- |
| PixelClk | Moves to the next pixel |
| VSync | Goes back to the top left |
| WriteEn, PixelData | The color, and whether to draw it |
| Cursor | Where the next pixel goes |
| FrameDone | A pulse after the last pixel |

## Make it bigger

Select a screen and choose **Bigger** in Inspect. Its picture lifts off the board and floats, and you can drag its corner. Put it anywhere while you work on the circuit behind it. **Full screen**, on the picture's own bar, is for playing. Choose **Bigger** again to put it back.

A framebuffer is also a memory, so **Edit** in the toolbar shows its pixels as words, and you can change them there.

## Section note

A strip of masking tape with your words on it. It connects to nothing and it costs nothing. A board with labels is much easier to come back to.
