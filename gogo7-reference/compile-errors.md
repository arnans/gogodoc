# Compile Errors and Download Messages

> For GoGo Board 7 with firmware 3.2.6. Notes about the coming firmware 4.0 are marked **Firmware 4.0**.

When you press Download, the editor first turns your blocks into a program the board can run. This step is called compiling. This page explains the error messages you may see and what to do about them. Search this page for the words in your message.

## Contents

- [How compile errors appear](#how-compile-errors-appear)
- [I don't understand X or what came before it](#i-dont-understand-x-or-what-came-before-it)
- [The expression seems incomplete](#the-expression-seems-incomplete)
- [I don't know the expression x](#i-dont-know-the-expression-x)
- [Messages about procedures](#messages-about-procedures)
- [Messages about firmware and removed commands](#messages-about-firmware-and-removed-commands)
- [Messages about typed-in text](#messages-about-typed-in-text)
- [Errors with no clear message](#errors-with-no-clear-message)
- [Problems the compiler does not catch](#problems-the-compiler-does-not-catch)
- [The program is too large](#the-program-is-too-large)
- [Download messages that are not compile errors](#download-messages-that-are-not-compile-errors)

## How compile errors appear

- The editor compiles when you press Download. If there is an error, nothing is downloaded and the editor shows the message.
- Most messages start with `Compile Error, At line N,` and show the line with a `^` under the problem.
- Only the **first** error is shown. Fix it, then download again to see if there are more.
- The line shown is often the one **after** the real mistake. For example, a missing `]` is reported at the next `end`.
- The line number counts lines of the GoGo Logo code the editor makes from your blocks, which you do not see. In that code, the main procedure comes first, then the variable set-up and the event blocks, then your other blocks in order. Use the line shown with the `^` to work out which block it came from.

## I don't understand X or what came before it

The message is:

```
I don't understand 'X' or what came before it
```

This is the general syntax error. The compiler met a word it did not expect. Common causes:

- A keyword typed with a **capital letter**, or a typo (`Beep`, `forver`).
- **An empty slot in a block.** An empty "wait until" (รอจนกว่า) gives "I don't understand ']'". An empty number in "repeat ( ) times" (ทำซ้ำ ( ) ครั้ง) gives "I don't understand '['".
- A missing `]` or an extra word. This is reported at the following `end`.
- Two lists after `if` in GoGo Logo. Use `ifelse` instead.

Sometimes `X` is a name you never typed:

| You see | The cause |
|---|---|
| `'OP_GREATER'` | You typed `<>` |
| `'READDATA_MQTT'` | A variable whose name starts with `message` |
| `'1'` | A variable named `n1` |

## The expression seems incomplete

The message is:

```
the expression seems incomplete. I expected something after the operator here
```

It means a line ends with an operator or an opening bracket. In block programs the usual causes are:

- **"talk to output" (สั่งงานเอาต์พุต) with no port ticked.**
- **An empty C-block:** a "forever", "repeat", "if" or "while" with nothing inside. The `^` points at `[`.
- A math or comparison block with an empty slot.

## I don't know the expression x

The message is:

```
I don't know the expression 'x'
```

The compiler found a name that is not a variable, not an input of this procedure, and not a command. Causes:

- A variable that is used but never set. The "set … to" (กำหนดค่า … เป็น) block is missing.
- Different capital letters (`X` and `x` are different names).
- `sensor9` or higher.
- Text in single quotes (`'hi'`), or text with a missing closing quote.
- The Voice Recorder "Select Track N" (เลือกแทร็ก N) block with its placeholder `N` still in it.

A related message is `I don't know the array 'a'`. It appears when a list is read before any "set list" block.

## Messages about procedures

| Message | What to do |
|---|---|
| `'end' must be alone on its line. Put the code after 'end' on the next line.` | Move the code after `end` to a new line. |
| `'to' needs a procedure name (e.g. 'to myprocedure').` | Give the procedure a name. |
| `this procedure has no 'end'. Every 'to' needs a matching 'end' line.` | Add the missing `end`. |
| `Unexpected end of file. (Did you forget 'end' or ']'?)` | Add the missing `end` or `]`. |
| `Error: Procedure X already defined.` | Two procedures have the same name. Rename one. |
| `procedure 'f' has N inputs. A procedure can have at most 6 inputs.` | Use 6 inputs or fewer. |
| `the 'while' loop body is too long. Move part of it into a procedure.` | The blocks inside "while" are too long (over 255 bytes). Move some of them into a procedure. |

## Messages about firmware and removed commands

```
This program uses 'for_loop' which requires firmware v4 or newer. Your board has firmware v3. Please update your board's firmware.
```

You see this for `for` and `foreach`, and the same message for `broadcastwithvalue`. **Firmware 4.0** is not released yet, so you cannot use these for now.

```
the command 'setbroadcastpassword' was removed -- broadcast does not use a password any more. Delete this line.
```

This comes from the "set broadcast password to" block, which is still in the palette. Delete the block.

```
setbroadcastchannel: non-numeric channel needs firmware >= 4
```

Use a number for the broadcast channel.

## Messages about typed-in text

Some commands need text typed straight into the block. A variable or a calculation does not work there. You see messages such as:

- `command 'sendkey' requires a literal string` (and the same for `presskey`)
- `requires literal strings for SSID and Password` (for `connectwifi`)

The same rule applies to `setiftttkey`, `setlinetoken`, `broadcast`, `whenreceivebroadcast`, `mqttsubscribe`, `showimage` and others.

Other messages about text:

- `broadcast names cannot contain / + or # characters.` — Remove those characters from the name.
- `'cloudrecord' record names must use English (ASCII) characters.` — Use only English letters, digits and `_`. The editor may stop you first with `There is an invalid input in command 'cloud record'`.
- `Error in set input filter: cannot apply filter to input port with variable` — The filter blocks need a fixed port number, not a variable.

## Errors with no clear message

Some mistakes make the compiler fail completely. The editor then shows one of these:

- `Syntax Error.`
- `Cloud Service is unavailable or no internet connection or Unknow Error.`

Known causes:

- The keyboard blocks "tap key", "press and hold key" or "release key" with the key box left **empty**.
- `servo1angle + 10` typed in GoGo Logo. Use `( geta 1 ) + 10` instead. `output1power + 5` very likely fails in the same way.

> **Tip:** if you see the "Cloud Service is unavailable" message while your internet connection works, look for one of these causes.

## Problems the compiler does not catch

These compile without any error, but do the wrong thing:

- `!=` works like `=`. Use "not ( )" (ไม่ ( )) around "=" instead.
- `stop!` is the same as `stop`.
- `.5` is read as `5`.
- `wait 0.5` waits 0 ms.
- Thai text in "show text" (แสดงตัวหนังสือ) stops the program on the board with error beeps.
- "move cursor to position" (ย้ายตำแหน่งเคอร์เซอร์ไปยัง) stops the program on the board with error beeps.
- The List category blocks store nothing.
- Loudness is always 0.
- `repcount` compiles, but stops the program on firmware 3.2.6.
- `stop` in the main procedure stops the program with error beeps.

See [Common Mistakes](common-mistakes.md) for more.

## The program is too large

```
The Logo code is too large! I don't have enough memory to hold it
```

The compiled program is over **2048 bytes**. Make it shorter:

- Turn repeated stacks of blocks into one procedure, and call it several times.
- Shorten long text in "show text". Each letter uses one byte.

## Download messages that are not compile errors

| Message | What it means |
|---|---|
| `GoGo Board is not connected!` | No board was found over USB or Wi-Fi. |
| `Please update GoGo Board firmware. The minimum supported version is …` | Update the firmware from the editor's menu. See [Firmware Versions](firmware-versions.md). |
| `Cloud Service is unavailable or no internet connection` | Compiling needs the internet. Check your connection. |

See also: [Common Mistakes](common-mistakes.md), [Language Basics](language-basics.md), [Blocks Editor](blocks-editor.md).
