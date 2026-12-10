# Outputs: DC Motors, Servos and Relays

> For GoGo Board 7 with firmware 3.2.6. Differences in the coming firmware 4.0 are marked **Firmware 4.0**.

This page explains how to drive DC motors, servos and relays from the GoGo Board 7.

## Contents

- [Choosing output ports](#choosing-output-ports)
- [Settings carry over between runs](#settings-carry-over-between-runs)
- [Turning motors on and off](#turning-motors-on-and-off)
- [Set power](#set-power)
- [Direction](#direction)
- [Checking motor state](#checking-motor-state)
- [Servos](#servos)
- [Relays](#relays)
- [Electrical limits and power](#electrical-limits-and-power)

## Choosing output ports

Motor commands act only on the **selected** output ports. You select them with "talk to output [ ] 1 [ ] 2 [ ] 3 [ ] 4" (สั่งงานเอาต์พุต). It generates `output`, the ticked port numbers and a comma:

```
output1,      ; port 1
output12,     ; ports 1 and 2
output1234,   ; all four
```

- **Tick at least one box.** With no box ticked, the block generates `output,`, which does not compile. The error is "the expression seems incomplete".
- The selection stays until the next "talk to output". After `output12,`, an `off` turns off both port 1 and port 2.
- Selecting a port does not turn it on. Deselecting a port does not turn it off.
- "talk to output (1)" (สั่งงานเอาต์พุต (1)) generates `askport 1`. It selects one port by number, so you can use a variable.

> If you write GoGo Logo code as text: the comma must touch the word (`output12,`), and only the digits 1 to 4 work (`output5,` is an error). In text, `askport 12` means ports 1 and 2. The old letter form `a,` … `abcd,` still works (A = 1, B = 2, C = 3, D = 4).

## Settings carry over between runs

The board remembers which motor ports are selected, their power and their direction. These are **not reset when a program starts**.

- At power-on: no port is selected, every port has full power, and the direction is counter-clockwise (red LED).
- The motor cards in the editor and the board's Outputs screen change the same settings.
- So a program that uses `on` without "talk to output" first drives whatever was selected last. That could be from an earlier run, from the editor, or from the board screen. If nothing has been selected since power-on, `on` does nothing.
- **Firmware 4.0:** the selection still carries over, but outputs are switched off when a program starts.

> Good habit: start every program with "talk to output", a power and a direction.

## Turning motors on and off

- "turn on" (ให้ เปิด) generates `on`. The port stays on until something turns it off.
- "turn off" (ให้ ปิด) generates `off`.
- "turn on for (100) ms" (เปิดเป็นเวลา … มิลลิวินาที) generates `onfor 100`. **The program waits** for the whole time, then turns the ports off. Background tasks keep running meanwhile.
- The board updates motors every 25 ms. A motor also takes about 100 ms to ramp up from 0 to full power (a soft start). So an `onfor` shorter than about 25 ms may not move the motor at all.
- When the program ends or you stop it, all motors turn off. A `when` block or a background task can keep the program running. See [Background Tasks and Events](background-tasks.md).

> At the end of `onfor`, the board turns off the ports that are selected **at that moment**. If a background task changed the selection during the wait, different ports go off. **Firmware 4.0:** fixed.

## Set power

"Set power (100)" (ตั้งค่าพลังงาน) generates `setpower 100`. Power is 0 to 100 % for the selected ports.

- The default at power-on is 100 (full power). It is not reset between runs.
- The block's number field only lets you type 0 to 100. But a variable or a calculation can go outside that range. On firmware 3.2.6 such values are **not** limited to 0–100. They wrap around instead:

| setpower | Real power on firmware 3.2.6 |
|---|---|
| 101 | about 0.4 % (almost off) |
| 150 | about 49 % |
| 255 | about 54 % |
| -10 | about 45 % |

- **Firmware 4.0:** values are limited to 0–100.
- Old MIT GoGo tutorials use power 0 to 7. On the GoGo Board 7 those values give only a few percent.

## Direction

- "turn Clockwise" (หมุนตามเข็ม) generates `cw`.
- "turn Counter-Clockwise" (หมุนทวนเข็ม) generates `ccw`.
- "reverse direction" (กลับทิศ) generates `rd`.
- `thisway` and `thatway` from old tutorials are the same as `cw` and `ccw`.
- The port LED is **green for clockwise and red for counter-clockwise**.
- The default at power-on is counter-clockwise (red). Direction is not reset between runs.
- Which way the motor really turns depends on how it is plugged in. If it turns the wrong way, swap the blocks, use "reverse direction", or flip the plug.
- Reversing a running motor restarts its soft start from 0.

## Checking motor state

- "motor [x] A [ ] B [ ] C [ ] D switched on?" (มอเตอร์ … กำลังทำงานอยู่?) generates `aon?`.
- "motor … turning CW?" (กำลังหมุนตามเข็ม?) generates `athisway?`.
- These blocks still name the ports **A to D**: A = port 1, B = port 2, C = port 3, D = port 4.
- They are true only if **all** the ticked ports are on (or turning clockwise).

## Servos

The board has four servo/relay ports. They are separate from the four DC motor ports.

- "talk to servo/relay [ ] 1 … 4" (สั่งงานพอร์ทเซอร์โว/รีเลย์) generates `relay1,` … `relay1234,`. With no box ticked it generates nothing, so the previous selection stays.
- "talk to servo/relay (1)" generates `askrelay 1`.
- Servos and relays share one selection. It is separate from the motor "talk to output" selection.
- "set servo angle (90) degrees" (ตั้งมุมเซอร์โว … องศา) generates `seta 90`. The angle is in degrees, 0 to 180.
- "servo left turn (10) degrees" (หมุนหัวเซอร์โวไปทางซ้าย) generates `lt 10`. It **increases** the angle.
- "servo right turn (10) degrees" (ไปทางขวา) generates `rt 10`. It decreases the angle.
- Left and right turns always stay within 0 to 180.
- "servo angle 1" (มุมเซอร์โว 1) generates `(geta 1)`. It reports the last angle set on that port.
- The board sends no signal to a servo until a servo command runs. When the program ends, the signal stops and the servo goes limp.

> The angle field only lets you type 0 to 180, but a variable can go outside that range. On firmware 3.2.6 the angle is **not** limited: values above 180 push the servo past its normal range, and negative values wrap around (-10 becomes 246). **Firmware 4.0:** angles are limited to 0–180.

> If you write GoGo Logo code as text, `servo1angle + 10` makes the compiler fail. Write `( geta 1 ) + 10` instead.

> `seth N` from GoGo 5 tutorials still works. The angle is (N − 10) × 6, so 10 → 0°, 25 → 90°, 40 → 180°. On firmware 3.2.6 it is not limited either.

## Relays

The same four servo/relay ports can switch relays or other on/off loads. A port is either a servo or a relay. Using a servo command switches it back to servo mode.

- "turn on" (ให้ เปิด) in the Servo/Relay category generates `relaysetpower 100`.
- "turn off" (ให้ ปิด) in the Servo/Relay category generates `relaysetpower 0`.
- "set relay power (50) %" (ตั้งค่าพลังงาน … %) generates `relaysetpower 50`. It sets a level between off and on, for example to dim an LED. On firmware 3.2.6 values above 100 are not limited.
- "relay [x] 1 … switched on?" (รีเลย์ … กำลังทำงานอยู่?) generates `relay1on?`. Any power above 0 counts as on.
- When the program ends, relays turn off.

> The relay "turn on" and "turn off" blocks have **exactly the same label** as the motor "turn on" and "turn off" blocks. Check the colour of the block to see which one you have.

## Electrical limits and power

- Each of the four DC motor ports has its own motor driver chip (DRV8837). It gives up to 1.8 A peak at 5 V, with protection against too much current and overheating.
- In lab tests, keep each motor port at or below about 1 A.
- **A normal USB port cannot power all four motor ports at full load.** Weak motors, or a board that restarts when motors start, usually mean too little power. Use a strong USB charger or a power bank.
- The servo/relay ports give 5 V, with current limiting and protection against voltage spikes. Revision 7F boards have stronger protection.
- A "chain" port lets you connect motor extension boards.
