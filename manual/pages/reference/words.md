# Words and tables

## Words

| Word | Meaning |
| --- | --- |
| **ALU** | The part of a processor that calculates |
| **Bit** | One 0 or 1 |
| **Breakpoint** | A condition that stops the board |
| **Bus** | Several wires side by side that carry one number |
| **Cache** | A small, quick memory that keeps copies of what was used lately |
| **Carry** | The bit left over when a sum does not fit |
| **Clock** | The signal that tells every register when to store |
| **Depth** | The number of gates in the longest path |
| **Die** | The piece of silicon that a chip is made on |
| **Drive** | To put a value on a wire |
| **Edge** | The moment a signal changes. A tick is the clock's rising edge |
| **Flag** | One bit that remembers something, such as "the answer was zero" |
| **Fmax** | The fastest clock a design can keep up with |
| **FPGA** | A real chip that can be told to become any circuit |
| **Hexadecimal** | Counting in sixteens, with the digits 0 to 9 and A to F |
| **Latch** | Two gates that hold a bit without a clock. Tapeout asks for a flip-flop in the loop |
| **Net** | Everything joined by the same wire |
| **Netlist** | A list of parts and what they connect to |
| **Par** | The gate count or depth to match in a level |
| **PCB** | A printed circuit board |
| **Pin** | A place where a wire can join a part |
| **Pipeline** | A long path cut into stages by registers |
| **Register** | Flip-flops that store one number |
| **Tapeout** | Sending a finished chip design to be made |
| **Tick** | One step of the clock |
| **Yield** | How many of the chips from a factory work |

## Powers of two

| Bits | Values | Bits | Values |
| --- | --- | --- | --- |
| 1 | 2 | 9 | 512 |
| 2 | 4 | 10 | 1,024 |
| 3 | 8 | 12 | 4,096 |
| 4 | 16 | 16 | 65,536 |
| 5 | 32 | 20 | 1,048,576 |
| 6 | 64 | 24 | 16,777,216 |
| 7 | 128 | 32 | 4,294,967,296 |
| 8 | 256 | 64 | about 18 quintillion |

## Device registers

For circuits that work a device directly. Bit 0 is the lowest.

### Audio out

| Bus | Bits | Meaning |
| --- | --- | --- |
| CMD | 0 to 12 | How many bytes to send |
| CMD | 13 | Change this bit to send |
| CMD | 14 | 1 for 16-bit samples |
| CMD | 15, 16 | Rate: 8, 16, 22.05 or 44.1 kHz |
| STATUS | 0 | Matches CMD 13 when there is room for more |
| STATUS | 1, 2, 3 | Connected, playing, error |

### Bluetooth sensor

| Bus | Bits | Meaning |
| --- | --- | --- |
| VALUE | 0 to 31 | The newest reading |
| STATUS | 0 | Connected |
| STATUS | 1 | Changes with each reading |
| STATUS | 2 | The reading is old |

### Bluetooth radio

| Bus | Bits | Meaning |
| --- | --- | --- |
| CMD | 0 to 9 | Bytes in the send memory |
| CMD | 10 | Change this bit to send |
| CMD | 11 | Copy STATUS 10 here when you have read the message |
| STATUS | 0 to 9 | Bytes in the receive memory |
| STATUS | 10 | Changes when a message arrives |
| STATUS | 11 | Matches CMD 10 when yours was taken |
| STATUS | 12, 13, 14 | Connected, allowed, refused |

| You send | You get back |
| --- | --- |
| 1 connect, 2 disconnect | 1 connected, 2 disconnected |
| 3 read, 4 write, 5 write without reply | 3 a value, 4 a value it sent by itself |
| 6 subscribe, 7 unsubscribe | 5 done, 6 failed |

Reasons for a failure: 1 not allowed, 2 not connected, 3 took too long, 4 connection lost, 5 refused by the device, 6 unknown slot, 7 too long, 8 unknown request.
