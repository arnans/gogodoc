# Sensors and Inputs

> For GoGo Board 7 with firmware 3.2.6. Differences in the coming firmware 4.0 are marked **Firmware 4.0**.

This page explains how the GoGo Board 7 reads sensors, switches, its built-in sensors and an infrared remote.

## Contents

- [Sensor ports 1 to 4](#sensor-ports-1-to-4)
- [Sensors 5 to 8](#sensors-5-to-8)
- [What an empty port reads](#what-an-empty-port-reads)
- [Switches and buttons](#switches-and-buttons)
- [Choosing a threshold](#choosing-a-threshold)
- [Colour zone blocks](#colour-zone-blocks)
- [Built-in sensors](#built-in-sensors)
- [Board motion and orientation](#board-motion-and-orientation)
- [Infrared remote](#infrared-remote)
- [Sensor filters](#sensor-filters)

## Sensor ports 1 to 4

The GoGo Board 7 has **four** sensor ports, numbered 1 to 4. They are the white Grove connectors. Each has three wires: 5 V, GND and signal.

- "sensor 1" (เซ็นเซอร์ 1) reports the value of port 1. In GoGo Logo it is `sensor1`.
- "sensor (1)" has a number slot. It generates `(readsensor 1)`, so you can choose the port with a number or a variable.
- Values run from **0 to 1023**. They are relative numbers, not units like °C.
- Readings are raw, not smoothed. The board refreshes them every 25 ms. Use the [sensor filters](#sensor-filters) if you need smoothing.
- Each sensor port gives **5 V** to the sensor. A signal of 0 V reads 0 and 5 V reads 1023. That is about 200 for each volt.

## Sensors 5 to 8

The sensor dropdowns offer 1 to 8, but only ports 1 to 4 are real. On firmware 3.2.6, sensors 5 to 8 do not read 0. They read values from inside the board:

| Sensor | What it reads on firmware 3.2.6 |
|---|---|
| sensor 5 | the board's own 5-way joystick: about 1023 at rest, 0 when pressed, roughly 125–175 up, 435–530 left, 635–725 down, 765–870 right |
| sensor 6 | servo settings (90 by default) |
| sensor 7 | servo settings (23130 by default) |
| sensor 8 | servo settings (23040 by default) |

- So "sensor 5" happens to read the joystick on firmware 3.2.6. This is an accident, not a feature.
- **Firmware 4.0:** sensors 5 to 8 always read 0.
- `sensor9` and higher do not compile. The error is "I don't know the expression 'sensor9'".

> Use sensor ports 1 to 4 only.

## What an empty port reads

**An empty sensor port on the GoGo Board 7 reads 0.** Nothing is plugged in, so the signal is pulled down to ground.

- If a value stays at 0 whatever you do, check the cable. Also check that your code uses the port number the sensor is plugged into.
- Old MIT GoGo boards read 1023 on an empty port. Tutorials written for them expect the opposite.

## Switches and buttons

- "switch 1 is pressed?" (สวิทช์ 1 ถูกกด?) generates `sensor1 > 500`. It is true when the reading is above 500. An empty port reads 0, so this block reports **not pressed**.
- The switch blocks expect a button to read high (above 500) when pressed and low when released. If your sensor works the other way round, use `sensor1 < 500` instead.
- "if switch 1 just pressed do one time" (ถ้าสวิทช์ 1 พึ่งจะถูกกด ทำ ครั้งเดียว) generates `ifstatechange sensor1 > 500 [ … ]`.
- "if switch 1 just released do one time" (พึ่งจะถูกปล่อย) generates `ifstatechange sensor1 < 500 [ … ]`.
- Put the "just pressed" and "just released" blocks inside a `forever` loop. See [Background Tasks and Events](background-tasks.md) for how they work.

> GoGo Logo also has a text word `switch1`, but no block uses it, and it means something different. It is true when the reading is **below 512**. So `switch1` is **true on an empty port** and false while a typical button is pressed. Use the block (`sensor1 > 500`) instead.

## Choosing a threshold

A comparison such as `sensor1 > 500` turns a reading into true or false. To choose the number:

1. Watch the live value first. Use the sensor card in the editor, the board's Inputs screen, or `show sensor1`.
2. Note the value in both situations, for example covered and uncovered, or pressed and released.
3. Pick a number in between. For a button (about 0 and about 1023), 500 works.

To check a range, use the "is in between" block (มีค่าระหว่าง). It generates `(x > low) and (x < high)`.

## Colour zone blocks

"sensor 1 is Green ?" (เซ็นเซอร์ 1 เป็น สีเขียว ?) splits the 0–1023 range into three zones:

| Zone | GoGo Logo code |
|---|---|
| Green | `sensor1 < 300` |
| Yellow | `(sensor1 >= 300) and (sensor1 <= 700)` |
| Red | `sensor1 > 700` |

## Built-in sensors

The GoGo Board 7 has sensors on the board itself. You find their blocks in the Sensing category.

| Block | GoGo Logo code | Value |
|---|---|---|
| proximity | `(readboardsensor 0)` | 0–255, from the light sensor's infrared proximity channel |
| illuminance | `(readboardsensor 1)` | light level in lux (whole number, 0–65535) |
| temperature (°C) | `(readboardsensor 2)` | whole °C; the fraction is cut off, not rounded |
| humidity (%) | `(readboardsensor 3)` | whole % relative humidity |
| acceleration | `(readboardsensor 8)` | combined acceleration |
| acceleration on axis X / Y / Z | `(readacceleration 0/1/2)` | m/s² on that axis |

- Loudness (`readboardsensor 9` and `readloudness`) **always reads 0 on firmware 3.2.6**. The microphone is not supported yet.
- **Firmware 4.0:** loudness works.
- In low light, the LCD screen can affect the light sensor.
- Revision 7F boards use a different light sensor (LTR-568 instead of LTR-553). They need recent firmware.

> The built-in sensor blocks have no Thai labels. In the Thai editor they appear in English.

## Board motion and orientation

The board has a motion sensor (accelerometer and gyroscope).

- "board motion/orientation is None ?" generates `(boardgesture = N)`. N is one of:

| N | Motion | N | Motion |
|---|---|---|---|
| 0 | None | 6 | Face Down |
| 1 | Tilt Up | 7 | Free Fall |
| 2 | Tilt Down | 8 | Shake |
| 3 | Tilt Left | 9 | Hit 3G |
| 4 | Tilt Right | 10 | Hit 6G |
| 5 | Face Up | 11 | Hit 8G |

- "new board motion/orientation?" generates `newboardgesture?`. It is true when a new motion has been detected.
- "board motion/orientation" generates `boardgesture` and reports the number of the last motion. Reading it clears the "new" flag.

## Infrared remote

- "new infrared?" (มีอินฟราเรดใหม่?) generates `newir?`. It is true when a new signal has arrived.
- "get infrared" (ค่าอินฟราเรด) generates `ir`. It reports the code of the last button pressed.
- The board understands **NEC** remotes only. Sony remotes do not work yet, even though some hardware documents say "Sony-compatible".
- `ir` reads **0 after half a second** (0.5 s) without a signal, even if `newir?` is still true. Read `ir` right after `newir?` is true.
- Holding a button down repeats its code.
- Code **149** is reserved. It starts and stops the program, and your program never sees it.
- The board also has an infrared transmitter, but programs cannot use it. There is no command for it on firmware 3.2.6 or 4.0.

## Sensor filters

The extra Sensing blocks can filter a sensor port for you.

- "set filter average to input 1" generates `setinputfilter 1 0`. The filter types are: average 0, rate 1, max 2, min 3, amplify 4.
- "set rate threshold (10) to input 1" generates `setinputthreshold 1 10`.
- "set average weight (10) to input 1" generates `setinputweight 1 10`.
- "reset min/max value of filtered input 1" generates `resetinputminmax 1`.
- "read filtered input 1" generates `readfilteredinput 1`. It reports 0–1023.

Things to know:

- If a port already has a filter, setting another filter on it is ignored until the program restarts.
- Filters are cleared when the program stops.
- The port must be a fixed number, not a variable. Otherwise the compiler says "cannot apply filter to input port with variable".
- The variable versions in Advanced → Filter work the same way on a variable.

> "reset min/max of filtered variable" does not compile at the moment, because the block generates the wrong command. Avoid it for now.
