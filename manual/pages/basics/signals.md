# Signals

A wire carries one of four things. Two of them are ordinary. The other two tell you that something needs your attention.

<div class="states" markdown="0">
<svg viewBox="0 0 150 22" role="img" aria-label="Bright striped tape"><path d="M2 3h146v16H2z" fill="#45E0A0"/><path d="M14 3h16L20 19H4zM42 3h16L48 19H32zM70 3h16L76 19H60zM98 3h16l-10 16H88zM126 3h16l-10 16h-16z" fill="#0B1512" fill-opacity=".18"/></svg><p><strong>1</strong>, on. Bright tape with moving stripes.</p>
<svg viewBox="0 0 150 22" role="img" aria-label="Dim tape"><path d="M2 3h146v16H2z" fill="#285048" stroke="#3E7A68" stroke-width="1.5"/></svg><p><strong>0</strong>, off. The same tape, dim and still.</p>
<svg viewBox="0 0 150 22" role="img" aria-label="Hatched coral tape"><path d="M2 3h146v16H2z" fill="#6B2F2C"/><path d="M8 19 24 3M24 19 40 3M40 19 56 3M56 19 72 3M72 19 88 3M88 19l16-16M104 19l16-16M120 19l16-16M8 3l16 16M24 3l16 16M40 3l16 16M56 3l16 16M72 3l16 16M88 3l16 16M104 3l16 16M120 3l16 16" stroke="#FF6B5A" stroke-width="2.5"/></svg><p><strong>X</strong>, unknown. It is 0 or 1, but nobody can say which.</p>
<svg viewBox="0 0 150 22" role="img" aria-label="A dashed outline with no fill"><path d="M3 4h144v14H3z" fill="none" stroke="#A884FF" stroke-width="2" stroke-dasharray="7 5"/></svg><p><strong>Z</strong>, floating. Nothing is driving this wire at all.</p>
</div>

Turn on **Values** in the View group to print the letter on every strip.

## Why a wire is X

- **Two outputs disagree.** One says 0, the other says 1. The deck shows **Bus clash**.
- **An input has nothing on it.** Gates treat a floating input as unknown.
- **A loop cannot settle.** A gate that feeds back into itself may have no steady answer.
- **The clock is too fast.** On a board with a chip spec, a register that gets its answer too late stores X.

Select the wire and choose **Why?** to be taken to the cause.

## X does not always spread

A gate gives a clear answer whenever the inputs it knows are enough. AND with a 0 is 0, whatever the other input is.

:::truth AND

:::truth OR

XOR always needs both inputs, so one X makes the answer X.

## Z is useful

A wire with several drivers needs all but one of them to let go. That is what Z is for. A [TRI](../parts/gates.md#tri) gate gives Z when its enable is off. See [Shared bus](../parts/buses.md#shared-bus).

## Telling them apart without color

Stripes mean 1, plain means 0, hatching means X and a dashed outline means Z. **Options → Accessibility** also has a colorblind palette.
