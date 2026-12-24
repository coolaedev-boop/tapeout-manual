# Make a real chip

In Logic a circuit has no size and no delay. Give it a **chip spec** and Tapeout works out what it would be like in silicon. The wiring stays the same.

## Choose a spec

Open **Budget**, or choose **Tapeout** in the Debug group, and pick an era:

| Era | Process |
| --- | --- |
| 1985 8-bit MCU | 1000 nm |
| 2000 desktop CPU | 180 nm |
| 2008 quad-core CPU | 65 nm |
| 2008 unified-shader GPU | 65 nm |
| Edge AI accelerator | 7 nm |

An era fills in everything below, and you can change each one.

| Setting | Smaller or larger means |
| --- | --- |
| **Process** | 1000, 180, 65 or 7 nm. Smaller is faster and denser but costs more to make |
| **Die size** | More room, but more chips fail in the factory |
| **Package** | More pins for signals in and out |
| **Clock** | How fast it must run |
| **Power limit** | How much heat it may give off |

**Logical** turns all of this off again.

## Your budgets

Each limit is a strip of tape on the right. It turns red when you go over, and the button under it is a quick way to fix it. Click a strip to see on the board where that number comes from.

| Strip | On the board |
| --- | --- |
| **Area** | The parts that take the most room |
| **Pins** | The switches and lamps that become pins |
| **Fmax** | The slowest path, in gold |
| **Power** | Who uses the most power |
| **Hotspot** | How hot each block gets |

## Find what to fix

The buttons under **Show on the board** color the whole board. Blue is cold and red is the worst.

![The heat map of a board. One counter runs hot and the other one is asleep](../img/heat.png)

1. Pick a view, such as **Heat**. The labels sit on the worst parts.
2. The panel on the right lists the same parts in order. Click one to go to it.
3. Choose **Look inside** to open the worst one. The colors work in there too, so you can go down until you find the gate that costs you.
4. **Back out** goes up again.

Heat comes from real switching, so play or step the circuit first. **Reset meter** starts counting again. Only a whole block has a temperature. Inside a block the colors show who uses the power.

## Too slow?

Between two ticks a signal must get through every gate on its path. The slowest path sets the top speed, called **Fmax**.

If the clock is faster than that, registers store X because the answer had not arrived. It happens the same way every time, so you can study it. **Why X?** names the register that was late and by how much.

Three ways to fix it:

1. **Slow the clock.** Choose **Use fastest**.
2. **Cut the path.** Put a register in the middle. This is called pipelining. The answer comes a tick later but the clock can run much faster.
3. **Shorten the path.** Use a quicker adder, or a smaller process.

**Slow path** draws it on the board in gold, with the time each part takes. **Hold checks** shows the opposite: signals that arrive too soon. Sign-off adds small delay buffers for those. The labs **Overclocking** and **Pipelining** show the same circuit before and after.

## Too hot?

**Heat** colors the parts that switch most. Only signals that change use much power. Give idle registers a clock that stops when they have nothing to do. The lab **Clock gating** shows how much that saves.

## Two clocks

If one part runs on a different clock, signals between them can arrive at a bad moment. Pass each through **two registers in a row** on the receiving side. **Clock areas** gives each clock its own color, and marks a crossing that is not safe. Sign-off lists every one of them.

## Sign off

**Run Sign-Off** fills in a sheet and stamps each check. **Show me** next to a failed check takes you to the problem on the board.

| Check | Passes when |
| --- | --- |
| **Function** | It gives the right answers |
| **Fit** | It fits the die and the pins |
| **Timing** | It is fast enough |
| **Power** | It stays under the limit |
| **Crossings** | Every signal between clocks is safe |
| **Yield and cost** | Advice only. It never stops you |

## Tape it out

When the checks pass, **Tape it out** wraps the design as a finished chip with your name for it. It keeps the pin layout of your blueprint. It is now in [Assemble](assemble.md), ready to plug in.

Changed the design? Tape it out again to get the next revision.

!!! note "Two different speeds"
    The clock of your chip is what it would do as real silicon. **Telemetry** shows how fast your computer is simulating it. A slow computer never changes a result.
