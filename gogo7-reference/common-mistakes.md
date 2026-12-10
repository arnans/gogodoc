# Common Mistakes and Debugging

> For GoGo Board 7 with firmware 3.2.6. Differences in the coming firmware 4.0 are marked **Firmware 4.0**.

When a program does not do what you expect, this page helps you find out why. Start with the debugging routine, then look for your problem in the list.

## Contents

- [A debugging routine](#a-debugging-routine)
- [Three beeps and the program stops](#three-beeps-and-the-program-stops)
- [The motor never turns off](#the-motor-never-turns-off)
- [The motor does nothing, or the wrong motor moves](#the-motor-does-nothing-or-the-wrong-motor-moves)
- [The action repeats while the button is held](#the-action-repeats-while-the-button-is-held)
- [The program runs once and stops](#the-program-runs-once-and-stops)
- [A sensor value never changes](#a-sensor-value-never-changes)
- [Thresholds that never or always trigger](#thresholds-that-never-or-always-trigger)
- [Timing is wrong](#timing-is-wrong)
- [Not equal that behaves like equal](#not-equal-that-behaves-like-equal)
- [Blocks that are not attached](#blocks-that-are-not-attached)
- [Background blocks misbehave](#background-blocks-misbehave)
- [Play note makes no sound](#play-note-makes-no-sound)
- [Lists that stay empty](#lists-that-stay-empty)
- [Cloud and logging blocks that send nothing](#cloud-and-logging-blocks-that-send-nothing)
- [Hardware and connection problems](#hardware-and-connection-problems)

## A debugging routine

Look at what really happens. Don't guess.

1. **Did it download?** Look for an error message or "Download success". See [Compile Errors](compile-errors.md) for what the messages mean.
2. **Is it running?** The three LEDs above the screen animate while a program runs. Did you press Run after Download? Did the board beep three times? (That means the program stopped on an error.)
3. **Is the hardware OK?** Test without code. Use the board's Inputs, Outputs, Servo Motors and Relay Control screens, or the editor's sensor and motor cards.
4. **What does the sensor really read?** Watch the live value, or add a "show number" (แสดงตัวเลข) block with the sensor in it.
5. **Change one thing at a time**, then test again.

> **For teachers:** when you help someone, ask three questions. What should happen? What happens instead? What is plugged into which port? Don't guess the wiring from the program.

## Three beeps and the program stops

On firmware 3.2.6, the board stops the whole program with three short error beeps when it meets a command it cannot run. Common causes in block programs:

- **"stop this procedure" (หยุด) in the main procedure**, or directly inside a "when" or background block. To end the program early, let the main procedure finish, or use `stopall` in GoGo Logo.
- **Thai text** in "show text" (แสดงตัวหนังสือ) or any other text block.
- **"move cursor to position"** (ย้ายตำแหน่งเคอร์เซอร์ไปยัง).
- `repcount` typed in GoGo Logo. It only works on **Firmware 4.0**.
- "stop run in background" in the main procedure. This may crash the board instead.

Also: `%` by 0, or "pick random" (สุ่มตัวเลขจาก … ถึง …) with an empty range (`random 0`), will most likely restart the board.

## The motor never turns off

The program has "turn on" (ให้ เปิด) but nothing turns it off. For example, an "if" with no "else":

```
_if ( sensor1 > 500 ) [ on beep ]
```

Once the motor is on, nothing in this code switches it off again.

Fixes:

- Use the ＋ button on the "if" block to add an "else" with "turn off" (ให้ ปิด).
- Use "turn on for … ms" (เปิดเป็นเวลา … มิลลิวินาที).
- Use "turn on", then "wait", then "turn off".

When the whole program ends, all motors switch off, unless a "when" or background block keeps the program running.

## The motor does nothing, or the wrong motor moves

- **No port ticked** in "talk to output" (สั่งงานเอาต์พุต). The program will not compile ("the expression seems incomplete").
- **No "talk to output" at all.** The program drives whatever port was chosen last: by an earlier program, the editor's motor cards, or the board's Outputs screen. After power-on, it drives nothing. Always start a program with "talk to output".
- **Power is 0, or was set by an earlier program.** The board remembers the power between runs. A calculated power above 100 wraps around: `setpower 150` gives about 49 %, and `setpower 101` is almost off.
- **Not enough power.** Several motors on USB can be too much. Use a strong charger or power bank.
- **Very short "turn on for"** (under about 25 ms) may not move the motor at all.
- **Wrong "turn on" block.** The relay "turn on" block looks the same as the motor "turn on" block. Check that it comes from the right category: Output for motors, Servo/Relay for relays.

## The action repeats while the button is held

Inside "forever" (วนซ้ำตลอด), an "if" is checked about every 5–10 ms on firmware 3.2.6. So while you hold the button, or while the light stays bright, the action repeats many times.

Fixes:

- Use "if switch 1 just pressed do one time" (ถ้าสวิทช์ 1 พึ่งจะถูกกด ทำ ครั้งเดียว) or "if ( ) becomes true do one time" (ถ้า ( ) กลายเป็นจริง ทำ ครั้งเดียว).
- After the action, use "wait until" (รอจนกว่า) the button is released.
- Add a short "wait" in the loop.

## The program runs once and stops

Without "forever", the blocks run once, right after you press Run, and then the program ends. A sensor check sees only the value at that one moment.

Put the checks inside "forever", or use "wait until" or a "when ( ) do" block.

## A sensor value never changes

This section also covers a switch that says "pressed" with nothing plugged in.

- An empty port reads **0**. If the value stays at 0, check the cable, and check that the code uses the same port number the sensor is plugged into.
- The dropdown offers sensors 1–8, but only **1–4 are ports**. On 3.2.6, "sensor 5" (เซ็นเซอร์ 5) reads the board's joystick, and 6–8 read servo data. **Firmware 4.0:** sensors 5–8 read 0.
- The "switch 1 is pressed?" (สวิทช์ 1 ถูกกด?) block means `sensor1 > 500`, so an empty port reads "not pressed". The GoGo Logo reporter `switch1` is the opposite: it is true below 512, so it is true on an empty port.
- Temperature and humidity are whole numbers.
- Loudness is always 0 on firmware 3.2.6.

## Thresholds that never or always trigger

A threshold is the number you compare the sensor with. Common problems:

- The number is outside the sensor's real range. For example, the light sensor reads 200–600 in the room, but the code checks `> 800`.
- The comparison is the wrong way round (`<` instead of `>`).
- The threshold was copied from another room or another sensor.

> **Tip:** watch the live value in both situations (for example, light and dark), then pick a number in between.

## Timing is wrong

- "wait", "turn on for" and the timer all use **milliseconds**. `wait 1000` is one second.
- Old GoGo 4/5 tutorials use tenths of a second (`wait 10` = 1 second). On a GoGo Board 7, `wait 10` is only 10 ms. See [Firmware Versions](firmware-versions.md).
- "wait (0.5) ms" waits 0 ms, because fractions of a millisecond are dropped. "wait (0.5) second(s)" (รอ (0.5) วินาที) works.
- The timer is not reset when the program starts. Put "reset timer" (รีเซ็ตไทม์เมอร์) at the start.

## Not equal that behaves like equal

If you type `!=` in GoGo Logo, it works like `=`. There is no error, so your condition is silently reversed.

Use the "not ( )" (ไม่ ( )) block around "=" instead:

```
not ( a = b )
```

## Blocks that are not attached

- A stack of blocks that is not inside "to main" (or another procedure) **does not run**. The editor leaves it out.
- Event blocks are meant to sit on their own, and they **do** run. These are "when ( ) do", "run in background", "every … ms do", "when receive …" and "subscribe to cloud topic …". See [Background Tasks](background-tasks.md).

## Background blocks misbehave

- "run in background" runs only once. Put a "forever" inside it, or use "every ( ) ms do".
- A "when" block runs once each time its condition changes from false to true. It also runs once at the start if the condition is already true.
- On 3.2.6, each time a background block starts, it uses one of 32 slots for the whole run. So a "run in background" inside a loop stops working after 32 rounds.
- Keep "when" and background bodies short. On 3.2.6, a body of 256 bytes or more misbehaves. Call a procedure instead.

## Play note makes no sound

"beep" (ส่งเสียงบี๊บ) works. The "play note …" blocks do not: on firmware 3.2.6 they play silence, or a very low hum that the buzzer cannot really produce. Use "beep" instead.

## Lists that stay empty

The List category blocks, "set list … at … to …" (กำหนดค่ารายการ … ที่ … เป็น …) and "value of list … at …" (ค่าของรายการ … ที่ …), do nothing on the GoGo Board 7. The value you read back is always 0.

Use separate variables instead, or the list commands in GoGo Logo.

## Cloud and logging blocks that send nothing

"cloud record", "publish value to cloud topic", "publish message" and similar blocks do **nothing** when their name or topic box is empty. There is no error and no data.

All cloud blocks also need the board on Wi-Fi. See [Wi-Fi, Cloud, Data Logging and Extensions](iot-cloud-extensions.md).

## Hardware and connection problems

- **The board restarts, or motors are weak when they start:** not enough power. Use a strong USB supply.
- **A servo jitters or goes limp:** the servo signal stops when the program ends. On 3.2.6, angles outside 0–180 are not capped, so keep your angles in that range.
- **A motor turns the wrong way:** use "reverse direction" (กลับทิศ), use the other direction block, or flip the plug.
- **"GoGo Board is not connected!":** check the USB cable (it must be a data cable, not a charge-only cable), the power switch, and the browser's permission to use the device.
- **Old firmware:** update from the editor's menu (look for the red dot). Showing images needs firmware 3.2.4 or newer.

See also: [Compile Errors](compile-errors.md), [Sensors and Inputs](sensors-inputs.md), [Outputs and Motors](outputs-motors.md), [Hardware](hardware.md).
