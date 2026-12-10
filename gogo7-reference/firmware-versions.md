# Firmware Versions and Old Tutorials

> For GoGo Board 7 with firmware 3.2.6. Differences in the coming firmware 4.0 are marked **Firmware 4.0**.

This page explains which firmware your GoGo Board 7 runs, what will change in firmware 4.0, and how to use examples written for older GoGo boards.

## Which firmware you have

- The current release is **3.2.6** (August 2026).
- The editor only looks at the first number of the version (3).
- Showing images needs firmware 3.2.4 or newer.
- You can update the firmware from the editor's menu (see [Hardware](hardware.md)).

Known problems in 3.2.6:

- The microphone (loudness) does not work.
- The IR transmitter does not work.

## What changes in firmware 4.0

**Firmware 4.0** is not released yet. When your board moves to 4.0, expect these changes:

- **Much faster programs.** The board runs thousands of instructions per step instead of about one per millisecond. Loops without a "wait" will spin far faster.
- **Values are capped.** Power is limited to 0–100, servo angle (`seta`) to 0–180, and `seth` to 10–40. `lt -10` means the same as `rt 10`.
- **Sensors 5–8 read 0.** (On 3.2.6, sensor 5 is the joystick.)
- **"turn on for" switches off exactly the ports it switched on.**
- **Outputs are switched off at the start of each run** as well as at the end. The port selection is still remembered.
- **"stop" in the main procedure ends the program cleanly**, with no error beeps. "stop run in background" in the main procedure is safely ignored.
- Background slots are reused, and background bodies of 256 bytes or more work.
- Dividing by 0 (`/ 0`), `% 0` and `random 0` give 0 instead of infinity or a crash.
- **"move cursor"** no longer stops the program. It does nothing.
- A download larger than 12,288 bytes is rejected, and the old program is kept.
- **The microphone works** (loudness).
- New language features: local variables in procedures, `for`, `foreach`, `repcount`, and broadcast with a value.

These stay the same in 4.0:

- The IR transmitter still cannot be used.
- The timer is still not reset when a program starts.
- Thai text on the screen still does not work.
- The List blocks still do not work.
- "when" and "if … becomes true" behave the same.

## Using old GoGo 4/5 and Cricket Logo tutorials

Many printed and online examples were written for older boards. Use this table to change them for a GoGo Board 7.

| Old example | On a GoGo Board 7 |
|---|---|
| `wait 10`, `onfor 10` (tenths of a second) | `wait 1000`, `onfor 1000` (milliseconds) |
| `a,` `ab,` `abcd,` (motor letters) | Still works. Same as `output1,` `output12,` `output1234,` |
| `thisway` / `thatway` | Same as `cw` / `ccw` |
| `seth 10`–`40` (servo) | Still works: angle = (N − 10) × 6°. Better: use `seta` in degrees. |
| `setpower 0`–`7` or `0`–`8` | Power is 0–100 now. `setpower 4` would mean 4 %. |
| `sensor5`–`sensor8` | There are only 4 sensor ports. |
| `stop!` | Same as `stop` (the `!` is ignored). |
| `make "x 0`, `:x`, `print`, `loop` | Not accepted. Use `set x 0`, `x`, `show`, `forever`. |
| `if c [ a ] [ b ]` | Use `ifelse c [ a ] [ b ]`, or the "if" block with "else". |
| An empty port reads 1023 (old MIT boards) | An empty port reads 0. |
| Sony IR remotes | The GoGo Board 7 understands NEC remotes only. |

> **Tip:** check the timing in old examples first. `wait 10` meant one second on old boards, but on a GoGo Board 7 it is only 10 milliseconds.

See also: [Common Mistakes](common-mistakes.md), [Compile Errors](compile-errors.md), [Language Basics](language-basics.md).
