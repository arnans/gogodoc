# The Block Editor and How Blocks Become Code

> For GoGo Board 7 with firmware 3.2.6. Differences in the coming firmware 4.0 are marked **Firmware 4.0**.

This page explains the block editor at code.gogoboard.org: its categories, how your blocks are turned into a program, and which blocks do not work yet on a GoGo Board 7.

## Contents

- [The editor in brief](#the-editor-in-brief)
- [Block categories](#block-categories)
- [How your program is put together](#how-your-program-is-put-together)
- [Generated code worth knowing](#generated-code-worth-knowing)
- [Blocks that do not work on firmware 3.2.6](#blocks-that-do-not-work-on-firmware-326)
- [Adding else and else if to an if block](#adding-else-and-else-if-to-an-if-block)

## The editor in brief

- The editor is based on the block editor from Microsoft MakeCode.
- Block labels exist in English, Thai and Brazilian Portuguese. Some newer blocks have English labels only, even in Thai mode.
- The blocks you see depend on the board selected or connected. If the editor is set to a different board than the one you connected, the blocks shown may not fit your hardware.
- For a GoGo Board 7 on firmware 3.2.6, the editor shows 213 different blocks. **Firmware 4.0** shows the same set. See [All Blocks](blocks.md) for the full list.
- A saved project holds your blocks together with the GoGo Logo code made from them.

## Block categories

| Category | Thai label |
|---|---|
| Common Blocks | ทั่วไป |
| Logic | ตรรกะ |
| Loops | การวนซ้ำ |
| Math | คณิตศาสตร์ |
| Text | – |
| Sensing | เซ็นเซอร์ |
| Output | เอาต์พุต |
| Servo/Relay | เซอร์โว/รีเลย์ |
| Sound | เสียง |
| Time | เวลา |
| IR Control | รีโมตคอนโทรล |
| Built-in Display | หน้าจอ |
| Communication | – |
| Keyboard | – |
| Data Logging | – |
| Add-on Modules: Clock Module, Display Module, Voice Recorder, I2C Extension | ส่วนขยาย: โมดูลนาฬิกา, โมดูลหน้าจอ, โมดูลเสียง, – |
| Advanced: Cloud Services, Background, Tasmota Core, Arduino Core, Vernier, Filter, Uncategorized | Vernier: เวอร์เนียร์; others – |
| Tasmota | ทัสโมต้า |
| Definition Blocks | การนิยามเงื่อนไข |
| Variables | ตัวแปร |
| List | รายการ |
| Procedures | กระบวนการ |
| Add extension | – |

A dash (–) means the category has no Thai name, so it shows in English in Thai mode.

- Several categories have a hidden "more" (เพิ่มเติม) section with extra blocks, such as switch blocks, filters, ticks and bitwise operators.
- Variables, List and Procedures are filled from your own project's variables, lists and procedures. List shows its blocks only after you use "Create array variable…".
- "Add extension" loads extra blocks from the server. See [IoT, Cloud and Extensions](iot-cloud-extensions.md).

## How your program is put together

When you click Download, the editor turns your blocks into GoGo Logo text like this:

1. **Only code inside procedures is kept.** That means the main "to main" block and your procedure definition blocks. A stack of blocks that is not attached to "to main" or to a procedure is dropped and does not run.
2. **Event blocks move to the start of the main procedure.** These are "when ( ) do", "run in background", "every ( ) ms do", "when receive … do", "subscribe to cloud topic … do", and the Tasmota and message "when … do" blocks. They can sit anywhere in the workspace. They are placed at the start of the main procedure, after a `set <variable> 0` line for every variable you use.
3. **The main procedure always comes first**, so it is the one the board runs. Other procedures follow.

> **Tip:** If some blocks seem to do nothing, check that they are attached to "to main" or to a procedure.

See [Background Tasks](background-tasks.md) for how event blocks run.

## Generated code worth knowing

- "talk to output" with **no box ticked** generates `output,` in GoGo Logo, which fails to compile ("the expression seems incomplete").
- An **empty slot** usually generates nothing in its place, so the program fails to compile. An empty "wait until" gives `waituntil [  ]` and the error "I don't understand ']'".
- A few blocks fill an empty slot with 0 instead: the Logic "if" block (`_if 0`, which is never true), "remainder of", "pick random" and "set variable" (`set x 0`).
- A C-shaped block with nothing inside ("forever", "repeat", "if") also fails to compile. The error is "the expression seems incomplete … I expected something after the operator here", pointing at `[`.
- Blocks with a text box that must name something (cloud record, publish value, the Tasmota device name) generate **nothing** when that box is empty. You get no error, but the block does nothing.
- "show text" adds a space at the end of the text: `show "hello "`.
- Spaces in variable names become `_`: "my variable" becomes `my_variable`.
- The relay "turn on" and "turn off" blocks have the same labels as the motor "turn on" and "turn off" blocks, but they generate `relaysetpower 100` and `relaysetpower 0`.
- The "motor A switched on?" and "turning CW?" blocks still use the letters A–D for ports 1–4 on the GoGo Board 7.

For more error messages, see [Compile Errors](compile-errors.md) and [Common Mistakes](common-mistakes.md).

## Blocks that do not work on firmware 3.2.6

These blocks appear in the GoGo Board 7 palette but do not work as expected on firmware 3.2.6:

- **The List category**: "set list my list at (1) to (100)" (กำหนดค่ารายการ …) and "value of list my list at (1)" (ค่าของรายการ …). They generate `aset` and `aget`, which firmware 3.2.6 has removed: `aset` stores nothing and `aget` always gives 0. Lists made with these blocks do not work on a GoGo Board 7. **Firmware 4.0** is the same. The text list commands (`list_create`, `list_get`, `list_set` …) do work.
- **"move cursor to position"**: it compiles, but the board stops the program with error beeps. **Firmware 4.0**: harmless.
- **"set broadcast password to"**: no longer compiles. The command was removed from the language.
- **"reset min/max of filtered variable"**: generates the wrong command and does not compile. A fix is pending in the editor.
- **"play note …" blocks**: they run, but the notes they send are probably too low to hear on 3.2.6. See [Display, Sound and Keyboard](display-sound-keyboard.md).
- **"set tap key duration" and the keyboard blocks** work over USB only. The free-text keyboard blocks fail to compile when left empty.
- **Loudness**: reading loudness always gives 0 on 3.2.6, because the microphone is not supported yet.

## Adding else and else if to an if block

The Logic "if ( ) do" block has **＋ and − buttons** on the block itself. Use them to add or remove "else if" and "else" branches. There is no gear pop-up as in some other block editors.

The palette also has a ready-made "if … else" block. To add an "else" to an "if" you already placed, use the ＋ button; do not drag in a new block.

See [Control Flow](control-flow.md) for how "if", "else if" and "else" run.
