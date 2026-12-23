# Files and folders

## What Tapeout saves

| File | Holds |
| --- | --- |
| `.tapeout` | A whole board with every chip on it. One file is enough to share |
| `TAPE+…` | A small circuit as text |
| `.trace.json` | A recording of a board and what happened on it |
| `machine.isa` | Your own instruction set |
| `machine.json` | Where the program counter and registers are, if Tapeout guessed wrong |
| `theme.json`, `keys.json`, `panels.json`, `layouts.json` | Your settings for the code editor |

It can read `.vcb` and `.v` files as well. [Bring in other designs](../guides/import.md) explains how.

## Where they are

| System | Folder |
| --- | --- |
| Windows | `%LOCALAPPDATA%\Tapeout` |
| macOS | `~/Library/Application Support/Tapeout` |
| Linux | `~/.local/share/Tapeout` |

Open the **…** menu on a project and choose **Show in folder** to get there.

Finished levels, saved chips and options are written by themselves. Boards are saved when you press <kbd>Ctrl</kbd> <kbd>S</kbd>.

## Copies and moving

Copy the whole folder to keep a backup or to move to another computer. Everything is in it. Nothing is kept online.

## Sharing

- A `.tapeout` file contains every chip it uses. The other person needs nothing else.
- A trace contains your design as well as the recording.
- Memory that you saved into a board goes with it. Check it for anything private first.
- Connections to devices are never saved.

## Command line

For people who like scripts. Start the game with one of these and no window opens.

| Option | Does |
| --- | --- |
| `--replay file.trace.json` | Runs a recording again and checks that every value matches |
| `--hil board.tapeout plan.json` | Runs a device test. Add `--record` or `--report` with a file name |
| `--hil-replay board.tapeout run.json` | Repeats a recorded device test with no device |
