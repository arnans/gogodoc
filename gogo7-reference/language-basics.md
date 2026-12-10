# GoGo Logo Language Basics

> For GoGo Board 7 with firmware 3.2.6. Differences in the coming firmware 4.0 are marked **Firmware 4.0**.

The editor turns your blocks into a text language called GoGo Logo. This page explains the rules of that language, so you can understand error messages and write code by hand.

## Contents

- [From blocks to the board](#from-blocks-to-the-board)
- [Procedures](#procedures)
- [Procedure inputs and output](#procedure-inputs-and-output)
- [Variables](#variables)
- [Numbers](#numbers)
- [Operators](#operators)
- [Text](#text)
- [Comments and layout](#comments-and-layout)
- [Program size and saving](#program-size-and-saving)
- [Auto-run on power-up](#auto-run-on-power-up)

## From blocks to the board

1. You build blocks at code.gogoboard.org. The editor turns them into GoGo Logo text.
2. When you click Download, the editor sends the text to the GoGo cloud compiler, together with your board type and firmware version. You need an internet connection.
3. If compiling fails, the editor shows the error message and nothing is downloaded. If the compiled program is longer than 2048 bytes, the editor shows "The Logo code is too large! I don't have enough memory to hold it".
4. Otherwise the program is written to the board. The board saves it in its flash memory, so the program stays after you switch the board off.
5. The program runs when you press Run in the editor or on the board's Run Program screen, or when an IR remote sends code 149. It runs on the board without the computer.

## Procedures

All code lives in procedures. A procedure starts with `to` and a name, and ends with `end`. Code outside `to … end` is an error ("I don't understand 'beep'").

```
to start
  beep
end
```

- `to` and `end` must be lowercase, and each must be on its own line. `end beep` gives "'end' must be alone on its line". A `to` with no name gives "'to' needs a procedure name".
- The **first** procedure in the text is the main one. The board runs it when you press Run. In blocks, it is the "to main" block, which you cannot delete and which the editor always puts first.
- Names can use letters, digits and `_`. They cannot start with a digit or contain spaces. Upper and lower case count as different letters.
- Two procedures with the same name give "Error: Procedure X already defined."
- If you name a procedure like a built-in command (`to beep`), it compiles, but calling `beep` still runs the built-in command.
- A procedure cannot be empty.

## Procedure inputs and output

```
to start
  show double 4
end

to double :n
  output n * 2
end
```

- Declare inputs with a colon on the `to` line (`:n`). Read them with the bare name (`n`) in the body. Writing `:n` in the body is an error.
- A procedure can have at most **6 inputs**. More gives "procedure 'f' has N inputs. A procedure can have at most 6 inputs."
- `output value` returns a value. `stop` returns without one. Do not confuse `output value` with the port selector `output1,`.
- Inputs are greedy: `double 4 + 1` means `double (4 + 1)`.
- A minus sign between inputs subtracts: `foo 1 -1` means `foo (1 - 1)`. Write `foo 1 (-1)` instead.
- `set n …` inside `to foo :n` does **not** change the input. It creates a global variable named `n`. **Firmware 4.0** adds local variables.

## Variables

```
set counter 0
set counter counter + 1
show counter
```

- `set name value` creates or changes a variable. All variables are global. Use the bare name to read it.
- Upper and lower case count: `set X 1` and then `show x` gives "I don't know the expression 'x'".
- Reading a variable that no `set` in the program writes is also an error: "I don't know the expression 'x'".
- In blocks, every variable you use gets `set name 0` at the start of the main procedure. Spaces in variable names become `_` ("my variable" becomes `my_variable`).
- A variable can hold a number or text.

Avoid these variable names, because they clash with other parts of the language:

- names that start with `n` and a digit (`n1`)
- names that start with `message`, `talkto` or `getultrasonic`
- the uppercase constants `PI`, `E`, `LN2`, `LN10`, `SQRT2`, `SQRT1_2`, `PHI`, `INFINITY`

> **Lists:** The **List** category blocks, "set list … at … to …" (กำหนดค่ารายการ) and "value of list … at …" (ค่าของรายการ), generate `aset` and `aget`. Firmware 3.2.6 has removed these: `aset` stores nothing and `aget` always gives 0. So **the List blocks do not work on a GoGo Board 7.** **Firmware 4.0** is the same. The text list commands (`list_create`, `list_get`, `list_set`, `list_push` …) do work.

## Numbers

- Every value on the board is a decimal (floating-point) number. Whole numbers are exact up to 16,777,216.
- `=` compares exactly, so `0.1 + 0.2 = 0.3` can be false.
- A decimal needs digits on both sides of the dot. `.5` is **not** a number: the dot is silently dropped, so `wait .5` becomes `wait 5`. Write `0.5`.
- Where the board needs a whole number, it drops the fraction: `wait 0.5` waits 0 ms, and `repeat 2.7` repeats twice.
- `show` displays numbers with one decimal place: `show 5` shows `5.0`.

## Operators

- Arithmetic: `+`, `-`, `*`, `/`, `%` (remainder), `**` (power)
- Comparison: `=`, `<`, `>`, `<=`, `>=`
- Logic: `and`, `or`, `xor`, `not`
- Bitwise: `&`, `|`, `^`, `<<`, `>>`

> **There is no "not equal" operator.** `!=` compiles exactly like `=` (the `!` is silently dropped), and `<>` is an error. Write `not ( a = b )`, or put an "=" block inside the "not" block (ไม่).

**Order of operations**, from loosest to tightest:

1. `or`, `xor`
2. `and`
3. `not`
4. `&`, `|`, `^`
5. `<<`, `>>`
6. comparisons (`=`, `<`, `>`, `<=`, `>=`)
7. `+`, `-`
8. `*`, `/`, `%`
9. unary minus (`-x`)
10. `**`

So `not a = b` means `not (a = b)`, and `6 & 3 = 2` means `6 & (3 = 2)`. Use brackets when in doubt.

Other rules:

- Dividing by 0 with `/` gives infinity or "not a number".
- `%` by 0 and `random 0` will probably restart the board. **Firmware 4.0** gives 0 instead.
- `and` and `or` return 1 or 0. They always work out both sides.
- `random N` gives a whole number from 0 to N−1. The "pick random (1) to (100)" block (สุ่มตัวเลขจาก … ถึง …) generates `( 1 + random ( ( 100 - 1 ) + 1 ) )`.

## Text

- Put text in double quotes: `show "hello"`. Single quotes are dropped, so `'hi'` is read as a variable named `hi`.
- A piece of text can be at most 255 characters. You get no error if it is longer.
- **Thai text stops the program.** When the board reaches Thai text, it halts with three error beeps. **Firmware 4.0** is the same. Use English text on the display.
- Thai letters cannot be used in variable or procedure names either. They are silently dropped.
- Text commands include `textlength`, `textcontains`, `textat`, `tonumber`, `totext` and more (see the Text category).

## Comments and layout

- `;` starts a comment that runs to the end of the line. Comments on blocks become `;` lines in the GoGo Logo code.
- Commands need no separators. Several can share a line, for example `output1, on`.
- Keywords are lowercase. `Beep` and `FOREVER` give "I don't understand".

> **Unknown characters vanish without warning.** Any character the language does not use (`! ? @ # $ , . '`, Thai letters …) is deleted without an error, unless it is part of a word such as `output1,` or `newir?`. This causes the `!=`, `stop!` and `.5` traps.

See [Common Mistakes](common-mistakes.md) and [Compile Errors](compile-errors.md) for more.

## Program size and saving

- A program can be at most **2048 bytes** after compiling. The editor checks this before downloading.
- The program is saved in the board's flash memory and stays after power-off.
- Downloading a new program stops any program that is running.

## Auto-run on power-up

- Auto-run is a board setting that starts the saved program about 1.2 seconds after you switch the board on. It is off by default. You can turn it on or off on the board's Status & Settings screen.
- **Every download changes this setting.** If the first procedure is named `autorun` (in any capitalisation), the editor turns auto-run on. Otherwise it turns auto-run off.

> **Tip:** To make a program start on power-up, name the main procedure `autorun`.
