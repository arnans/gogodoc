# Background Tasks and Events

> For GoGo Board 7 with firmware 3.2.6. Differences in the coming firmware 4.0 are marked **Firmware 4.0**.

This page explains how to make the GoGo Board 7 do several things at once with "when", "run in background", "every" and "becomes true" blocks.

## Contents

- [Event blocks sit loose and still run](#event-blocks-sit-loose-and-still-run)
- [When do](#when-do)
- [Run in background and every](#run-in-background-and-every)
- [Stop run in background](#stop-run-in-background)
- [How many background tasks](#how-many-background-tasks)
- [Becomes true, just pressed, just released](#becomes-true-just-pressed-just-released)

## Event blocks sit loose and still run

Some blocks have no top or bottom connector:

- "when ( ) do", "run in background" and "every ( ) (ms) do" in the Background category
- the receive blocks: "when receive … do" (broadcast), "subscribe to cloud topic … do", "when tasmota … values update do" and "when receive gmessage … do" (see [IoT, Cloud and Extensions](iot-cloud-extensions.md))

You place them **loose on the workspace**, not inside the main procedure.

- The editor moves their code to the **start of the main procedure**, after the variables are set up. So they start as soon as the program runs.
- Other loose blocks do **not** run. An ordinary stack that is not attached to "to main" (or another procedure) is left out of the program.
- All event blocks are set up before the first block of the main procedure runs. Their order matters only among themselves.

## When do

"when ( ) do" generates `when cond [ … ]`. On the board it becomes a background task that keeps checking the condition.

- It runs its body **once each time the condition changes from false to true**. It does not run again and again while the condition stays true.
- **If the condition is already true when the program starts, the body runs once right away.**
- A `when` keeps running after the main procedure ends. A program ends by itself only when the main procedure and every background task have finished, and a `when` never finishes. So you do **not** need `forever [ wait 100 ]` in main to keep it alive.
- While a `when` body runs (for example a long `wait`), its condition is not checked. Changes during that time are only seen afterwards.

## Run in background and every

- "run in background" generates `dobackground [ … ]`. It runs its contents **once** as a separate task, alongside the main program. Then that task ends.
- To repeat, put a `forever` inside it. "every (1000) (ms) do" does exactly that. It generates `dobackground [ forever [ … wait 1000 ] ]`.
- "every" waits after each round. So the real time between rounds is the interval plus the time the body takes.
- Background tasks and the main program take turns, one instruction at a time. A `wait` in one task does not pause the others.

> All tasks share the same variables and the same motor and servo port selection. A "talk to output" in one task changes the selection for every task. See [Outputs: DC Motors, Servos and Relays](outputs-motors.md).

## Stop run in background

"stop run in background" generates `dobackgroundoff`. It stops **only the task that runs it**. So it is useful only inside a background or `when` body.

- **Do not use it in the main procedure** on firmware 3.2.6. It is likely to crash the board. **Firmware 4.0:** it is safely ignored.
- No block can stop a different task. To stop everything, use `stopall` in GoGo Logo text, or press the Stop button.

## How many background tasks

- A program can have at most **32** background tasks per run. The block's tooltip says 16, which is out of date.
- On firmware 3.2.6, **every time** a `when` or `dobackground` runs, it uses a new slot, even if earlier tasks have ended. So a "run in background" inside a loop silently stops working after 32 rounds. **Firmware 4.0:** finished slots are reused.
- Known bug on firmware 3.2.6: a `when` or background body that is very long (256 bytes or more once compiled) starts at the wrong place and misbehaves. Keep event bodies short, or move the work into a procedure and call it. **Firmware 4.0:** fixed.

## Becomes true, just pressed, just released

"if ( ) becomes true do one time" (ถ้า … กลายเป็นจริง ทำ ครั้งเดียว) generates `ifstatechange cond [ … ]`.

It is **not** a background task. It must be inside a loop such as `forever`. It runs its body only when the condition changes from false to true.

```
forever [
  ifstatechange sensor1 > 500 [ beep ]
]
```

- "if switch 1 just pressed do one time" (ถ้าสวิทช์ 1 พึ่งจะถูกกด ทำ ครั้งเดียว) generates `ifstatechange sensor1 > 500 [ … ]`.
- "if switch 1 just released do one time" (พึ่งจะถูกปล่อย) generates `ifstatechange sensor1 < 500 [ … ]`.
- Each of these blocks keeps its own memory of whether the condition was true last time. This memory is separate for each task. If the block is inside a procedure that you call from several places in the same task, those calls share one memory.
- The memory is cleared when the program starts. So if the condition is already true the first time it is checked, the body runs once.

See [Sensors and Inputs](sensors-inputs.md) for how switches and thresholds work.
