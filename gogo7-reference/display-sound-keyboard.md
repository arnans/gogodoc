# Display, Sound, Clock and Keyboard

> For GoGo Board 7 with firmware 3.2.6. Differences in the coming firmware 4.0 are marked **Firmware 4.0**.

This page explains the blocks for the board's screen, its beeper, the clock, the USB keyboard and the voice recorder module.

## Contents

- [Show number and show text](#show-number-and-show-text)
- [Clear screen and text style](#clear-screen-and-text-style)
- [Show image](#show-image)
- [Beep and notes](#beep-and-notes)
- [Clock](#clock)
- [Keyboard](#keyboard)
- [Voice recorder module](#voice-recorder-module)

## Show number and show text

- "show number (10)" (แสดงตัวเลข) generates `show 10`. Numbers appear with one decimal place, so `show 5` displays `5.0`.
- "show text " text "" (แสดงตัวหนังสือ) generates `show "text "`. The block adds a space at the end of the text.
- What a program shows appears on the board's **Home** screen. The first `show` clears the screen, unless a background colour was set.
- One value per `show`. `show sensor1 sensor2` does not work. To show a label and a value, show them one after the other with a `wait`, or join text with `+`.

> **Do not type Thai into "show text".** The board cannot display it. When the program reaches that block, it **stops with three error beeps**. This is the same on firmware 4.0. English letters and numbers work.

> `show` is the easiest way to find a bug. Show a sensor value or a variable to see what the program sees.

## Clear screen and text style

- "clear screen" (ล้างหน้าจอ) generates `cls`. It is in Add-on Modules › Display Module.
- **Do not use "move cursor to position"** (ย้ายตำแหน่งเคอร์เซอร์ไปยัง) on the GoGo Board 7. It generates `setpos N`, which **stops the program with error beeps** on firmware 3.2.6. **Firmware 4.0:** the block is ignored.
- Colours and text position have no blocks for the GoGo Board 7. In GoGo Logo text you can use `bgcolor c`, `textcolor c`, `textpos x y` and `textstyle s`.

## Show image

"show image" (แสดงรูปภาพ) generates `showimage "name"`. It shows a picture from the project's Image Gallery on the Home screen.

- It needs firmware 3.2.4 or newer and **Wi-Fi**, because the board downloads the picture.
- The board keeps up to 20 pictures (512 KB at most) and forgets them when it restarts. So the first time you show a picture after power-on, it is slow.
- Pictures in a shared project can be seen by anyone with the link.
- With no picture chosen, the block generates `showimage ""`.

## Beep and notes

- "beep" (ส่งเสียงบี๊บ) generates `beep`. It is a short beep (40 ms) at about 2.7 kHz. The program does not wait for it.
- "set tempo (10) beats per minute" generates `notetempo 10`. The default is 120 beats per minute (500 ms per beat). Do not use `notetempo 0`.
- "play note C for (1) beats" and "play note (5) for (1) beats" generate `note N beats`. The program waits until the note ends.
- The note blocks have no Thai labels. In the Thai editor they appear in English.

> **The notes from the note dropdown are probably too low to hear on firmware 3.2.6.** The dropdown sends C = 0 … B = 11. The board treats 0 as silence and 1 to 12 as its lowest octave (16–31 Hz). Higher numbers give notes you can hear:
>
> | Code | Note |
> |---|---|
> | `note 49 1` | middle C (262 Hz) |
> | `note 61 1` | C5 (523 Hz) |
> | `note 70 1` | A5 (880 Hz) |
>
> This is not yet confirmed on a board.

## Clock

"get second / minute / hour / day / month / year / day of week" (ค่า วินาที / นาที / ชั่วโมง / วัน / เดือน / ปี / ลำดับวันในสัปดาห์) generates `seconds`, `minutes`, `hours`, `day`, `month`, `year` or `dow`. The block is in the Time category and in Add-on Modules › Clock Module.

- The board gets the time from the internet and refreshes it every 15 minutes. So it needs **Wi-Fi**, unless a DS3231 clock module is attached as a backup.
- The timezone is set on the board. The default is UTC+7.

## Keyboard

Over **USB only**, the board can act as a computer keyboard, for example to control a Scratch or browser game.

- "tap key Space" generates `sendkey "space"`.
- "press and hold key …" generates `presskey "…"`.
- "release key …" generates `releasekey "…"`.
- "set tap key duration to 20 ms" generates `sendkeydelay 20`.
- Keyboard blocks do nothing over Wi-Fi or in the remote lab.

Things to know:

- The versions with a free text field ("tap key", "press and hold key", "release key") need a key typed in. If you leave the field empty, the compiler fails and the editor shows an error.
- The key text must be typed in quotes, not taken from a variable. It can be at most 10 characters.

## Voice recorder module

These blocks control an add-on voice recorder module:

| Block | GoGo Logo code |
|---|---|
| "Play Track" (เล่นแทร็ก) | `play` |
| "Next Track" | `nexttrack` |
| "Prev Track" | `prevtrack` |
| "Erase All Tracks" | `erasetracks` |
| "Select Track N" (เลือกแทร็ก N) | `gototrack N` |

> "Select Track N" comes out of the palette with the letter `N` in it. That does not compile ("I don't know the expression 'N'"). Replace N with a track number.
