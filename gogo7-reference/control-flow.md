# Control Flow: Loops, Conditions, Waiting and Stopping

> For GoGo Board 7 with firmware 3.2.6. Differences in the coming firmware 4.0 are marked **Firmware 4.0**.

This page explains the blocks that control when and how often your program does things: loops, "if" blocks, waiting, timers and stopping.

## Contents

- [Forever](#forever)
- [Repeat, while, repeat until and break](#repeat-while-repeat-until-and-break)
- [If, else if and else](#if-else-if-and-else)
- [Conditions](#conditions)
- [Wait until](#wait-until)
- [Wait and time units](#wait-and-time-units)
- [Timer](#timer)
- [Ticks](#ticks)
- [Stopping a program](#stopping-a-program)

## Forever

The "forever do" block (วนซ้ำตลอด ทำ) repeats the blocks inside it until the program is stopped. In GoGo Logo it is `forever [ … ]`:

```
forever [
  _if ( sensor1 > 500 ) [ beep ]
]
```

- Without "forever", a sensor check runs only once, right after Run, and then the program ends.
- The "forever do each time wait (100) ms" block (วนซ้ำตลอด ทำ แต่ละรอบรอ … มิลลิวินาที) generates `forever [ … wait 100 ]`. The wait comes at the end of each round.
- On firmware 3.2.6 the board runs about one instruction per millisecond, so a short `forever [ _if … ]` checks its condition about every 5–10 ms. **Firmware 4.0** is much faster.

> **Note:** A "forever", "repeat", "if" or "while" block must contain at least one block. An empty one fails to compile with a confusing message: "the expression seems incomplete. I expected something after the operator here", pointing at the `[`.

## Repeat, while, repeat until and break

| Block | GoGo Logo | What it does |
|---|---|---|
| "repeat (10) time(s) do" (ทำซ้ำ … ครั้ง ทำ) | `repeat 10 [ … ]` | Runs the blocks inside 10 times. |
| "while ( ) do" (ทำซ้ำขณะที่ … ทำ) | `while cond [ … ]` | Runs the blocks inside as long as the condition is true. |
| "repeat until ( ) do" (ทำซ้ำจนกระทั่ง … ทำ) | `while not cond [ … ]` | Runs the blocks inside until the condition becomes true. |
| "break out of loop" (ออกจากการวนซ้ำ) | `break` | Leaves the innermost "repeat", "forever" or "while" loop. |

- A fractional repeat count is cut down: `repeat 2.7` runs twice. A count of 0 or less runs nothing.
- The inside of a "while" loop can be at most 255 bytes after compiling. If it is longer, you get "the 'while' loop body is too long. Move part of it into a procedure."
- `for`, `foreach` and `repcount` need **Firmware 4.0**. On firmware 3.2.6, `for` and `foreach` fail to compile ("requires firmware v4 or newer"). `repcount` compiles but stops the program on the board, so do not use it.

## If, else if and else

The Logic category's "if ( ) do" block (ถ้า … ทำ) has ＋ and − buttons to add "else if" and "else" branches. It generates GoGo Logo with underscores:

```
_if ( sensor1 > 700 )
[
  beep
]
_then ( sensor1 > 300 )
[
  output1, on
]
_else
[
  output1, off
]
```

- `_then ( cond )` means **"else if"**, not "then".
- `_else` runs when no earlier condition was true.
- An "if" block with an empty condition generates `_if 0`, which never runs its branch.
- The Common Blocks category has a different, simpler block, "if ((sensor 1) > (500)) do". It generates a plain `if cond [ … ]`.
- An "if" checks only once. To keep checking, put it inside "forever" or another loop.

If you write GoGo Logo by hand:

- `if cond [ … ]` and `ifelse cond [ … ] [ … ]` also work.
- `if cond [ a ] [ b ]` with two lists is an error. Use `ifelse`.
- The brackets are required: `if sensor1 > 500 beep` fails with "I don't understand 'beep'".

## Conditions

- Comparison blocks generate `( left op right )`, where `op` is one of `=`, `>`, `>=`, `<`, `<=`.
- There is no "not equal" option. For "not equal", put the comparison inside the "not ( )" block (ไม่). It generates `not ( a = b )`.
- In typed code, `!=` is a trap: it compiles exactly like `=`, so your condition is reversed and you get no error.
- "( ) and ( )" (และ) and "( ) or ( )" (หรือ) generate `(a and b)` and `(a or b)`.
- "( ) is in between ( ) and ( )" (มีค่าระหว่าง … และ …) generates `(x > low) and (x < high)`. The end values themselves are **not** included.
- "true" (จริง) and "false" (เท็จ) generate `1` and `0`. Any number that is not 0 counts as true.

## Wait until

"wait until ( )" (รอจนกว่า …) generates `waituntil [ cond ]`. It pauses this part of the program until the condition is true, checking it again and again. In typed code the brackets are required: `waituntil sensor1 < 500` fails.

```
forever [
  if sensor1 > 500 [
    beep
    waituntil [ sensor1 < 500 ]
  ]
]
```

This beeps once per press, instead of beeping the whole time the button is held.

## Wait and time units

- `wait`, `onfor` and `timer` all use **milliseconds** on the GoGo Board 7.
- "wait (100) ms" (รอ … มิลลิวินาที) generates `wait 100`.
- "wait (1) second(s)" (รอ … วินาที) generates `wait ( 1 * 1000 )`.
- Fractions of a millisecond are dropped: `wait 0.5` waits 0 ms, but `wait ( 0.5 * 1000 )` waits 500 ms. So "wait (0.5) second(s)" works, but "wait (0.5) ms" does not.
- `wait` pauses only the part of the program that runs it. Background tasks keep running. See [Background Tasks](background-tasks.md).

> **Old tutorials:** Programs for old GoGo boards (GoGo 4/5) and Cricket Logo use tenths of a second. Their `wait 10` means 1 second, but on a GoGo Board 7 it means 10 ms. Multiply those numbers by 100.

## Timer

- "get timer" (ค่าไทม์เมอร์) generates `timer`. "reset timer" (รีเซ็ตไทม์เมอร์) generates `resett`.
- The timer counts milliseconds.
- The timer is **not** reset when a program starts. It keeps counting from earlier runs until you reset it.
- Each background task (`when` or `dobackground` in GoGo Logo) has its own timer, starting at 0. "reset timer" resets only the timer of the task that runs it.
- The timer is exact for about the first 4.6 hours. After that it counts in steps of 2 ms or more.

> **Tip:** Put "reset timer" at the start of your program, before you time anything.

## Ticks

| Block | GoGo Logo |
|---|---|
| "Tick every (100) ms" | `settickrate 100` |
| "Tick count" | `tickcount` |
| "clear Tick" | `cleartick` |
| "if Ticked do" | `if tickcount > 0 [ cleartick … ]` |

- The tick period is in milliseconds. The default is 10.
- The tick period is not reset between runs.
- Do not use a tick period of 0. It divides by zero and may crash the board.

## Stopping a program

- **End of the main procedure.** When the main procedure finishes and no background task (`when` or `dobackground` in GoGo Logo) is still running, the program stops by itself. The board then turns **all motors off, stops the servos and sets the relays to 0**.
- **"stop this procedure"** (หยุด) generates `stop`. Inside a procedure that was called from somewhere else, it goes back to the caller. **In the main procedure, or directly inside a "when" or background block, it halts the whole program with three error beeps** on firmware 3.2.6, because there is nothing to go back to. **Firmware 4.0** ends the program cleanly instead.
- `stopall` (typed code only; there is no block) ends everything cleanly: all tasks stop, motors, servos and relays turn off, and there are no beeps.
- `stop!` from old tutorials is the same as plain `stop`, because the `!` is dropped.
- The Stop button in the editor and on the board's Run Program screen does the same as `stopall`.
