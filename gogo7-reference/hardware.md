# GoGo Board 7 Hardware

> For GoGo Board 7 with firmware 3.2.6.

This page describes the parts of the GoGo Board 7, where they are on the board, and how to power, wire, connect and update it.

## Contents

- [The board at a glance](#the-board-at-a-glance)
- [Where things are on the board](#where-things-are-on-the-board)
- [The board screens](#the-board-screens)
- [Power and current](#power-and-current)
- [Wiring basics](#wiring-basics)
- [Board revisions](#board-revisions)
- [Connecting to the editor](#connecting-to-the-editor)
- [Firmware updates](#firmware-updates)

## The board at a glance

| Part | Details |
|---|---|
| Processor | ESP32-S3 (16 MB flash, 8 MB RAM). It runs the GoGo firmware and your program. A second processor, an ESP32-C3, runs Tasmota and has its own USB-C port. |
| Sensor inputs | 4 analog ports (white Grove connectors: 5 V, GND, signal). The port powers the sensor with 5 V. The board scales the 0–5 V signal down and reads it as a number from 0 to 1023. An empty port reads 0. |
| DC motor outputs | 4 ports, each with its own motor driver (DRV8837). About 1 A per port is the recommended limit; the peak is 1.8 A. |
| Servo/relay ports | 4 Grove ports at 5 V. They drive hobby servos or relays. |
| Built-in sensors | Accelerometer and gyroscope (LSM6DS3TR-C), light and proximity (LTR-553; LTR-568 on revision 7F), temperature and humidity (GXHT30, compatible with SHT30), digital microphone, IR receiver and IR transmitter. |
| Display and controls | 1.8-inch colour screen (ST7735S), a 5-way joystick, a buzzer, the 3 Run LEDs above the screen, and an RGB LED at every port. |
| Expansion | I2C (black Grove), UART (blue Grove), a motor "chain" port for extension boards, a pin header underneath, and the Tasmota core's Grove ports (2 green GPIO, 1 purple I2C). |
| Power | USB-C and an on/off switch. Three separate 3.3 V regulators power the main processor, the display and the co-processor. |

> On firmware 3.2.6 the microphone and the IR transmitter cannot be used from programs.

For how to read the sensors, see [Sensors and Inputs](sensors-inputs.md). For motors, servos and relays, see [Outputs and Motors](outputs-motors.md).

## Where things are on the board

Hold the board face up with the "GoGo Board" logo readable. These positions are for revision 7F.

- **Sensor inputs 1–4** (ช่องเซ็นเซอร์): white 4-pin connectors along the bottom edge, under "Inputs". Port 1 is on the left.
- **Motor outputs 1–4** (ช่องเอาต์พุต): small white 2-pin connectors along the top edge, under "Outputs". They are numbered 4 to 1 from left to right, so port 1 is the rightmost. Some blocks call them A–D.
- **Servo/relay ports 1–4**: yellow connectors on the upper-left edge ("Servos & Relays"). Port 1 is at the top.
- **Configurable 1 and 2**: green connectors on the lower-left edge. **Multi**: purple, below them. All three belong to the Tasmota co-processor (GPIO, GPIO, I2C).
- **Add-on 1** (I2C): black connector on the lower-right edge. **Add-on 2** (UART): blue, above it.
- **Output extension (chain)**: white connector at the top-right corner, next to the chain-link symbol.
- **On/off switch** and **USB-C** (main): upper-right edge, with the switch above the USB-C port. The Tasmota co-processor's own USB-C port is on the left edge, underneath.
- **Joystick**: to the right of the screen.
- **Boot button** (main processor): underside, upper-right edge, near the switch.
- **Run LEDs** (ไฟแสดงการรันโปรแกรม): the three LEDs marked A, B and C above the screen. They work together as one running-light animation that shows your program is running.
- **Built-in sensors**: below the screen are the IR receiver (left), the accelerometer/gyroscope (middle, X/Y/Z symbol) and the light/proximity sensor (right, hand and sun icons). The temperature/humidity sensor is in the bottom-right corner. The microphone's sound hole is under Run LED B. The IR transmitter is above the joystick. The buzzer is underneath, behind the screen.

> Some older diagrams of revision 7C show the Add-on colours swapped. On the board itself, Add-on 1 is black and Add-on 2 is blue.

## The board screens

You can control the board without any code. Use the joystick to move between screens and to select items.

1. **Home**: the GoGo logo. It also shows text, numbers and images from programs.
2. **Inputs**: live values of the 4 sensor ports.
3. **Outputs**: turn motor ports on and off, change direction and power.
4. **Servo Motors**: set servo angles.
5. **Relay Control**: switch relays and change their power.
6. **Integrated Sensors**: built-in sensor readings.
7. **Vernier**: pair and read Vernier sensors.
8. **Status & Settings**: Wi-Fi, firmware version, brightness, timezone, auto-run on power-up and more.
9. **Run Program**: Run and Stop.

> **Tip:** Use the Inputs, Outputs, Servo and Relay screens to test your wiring without code. It is a quick way to tell a hardware problem from a program problem.

> **Note:** Changes you make on the Outputs screen (selected ports, power, direction) stay in effect for the next program run, because programs use the same settings.

## Power and current

- A normal computer USB port cannot run all four motor ports at full load.
- Weak motors, a dimming screen, or a board that restarts when motors start usually mean too little power. Use a strong USB charger or power bank, or run fewer motors at once.
- Keep each motor port at or below about 1 A. The motor drivers have over-current and thermal protection.
- The servo/relay ports have current limiting and spike protection. Revision 7F made this protection stronger.

## Wiring basics

- Sensors go in the 4 white input ports. DC motors go in the 4 motor ports. Servos and relays go in the 4 servo/relay ports.
- The port number in your program must match the port you plugged into.
- Motor direction depends on which way the plug is inserted. The port LED shows green for clockwise and red for counter-clockwise.
- The joystick has its own analog reading on a separate pin: about 1023 at rest, 0 when pressed, about 160 up, 500 left, 690 down and 830 right.

## Board revisions

These revisions are in use:

| Revision | What is different |
|---|---|
| 7C | The most widely used (about 440 made). Its Boot button is on the back. |
| 7D (Nov 2024) | Plug-in display connector. Configurable port 1 at 5 V (changed back in 7E). |
| 7E (2025) | Configurable port 1 back to 3.3 V. Some parts replaced (temperature/humidity sensor, IR receiver). |
| 7F (Mar 2026) | Stronger servo protection, a better 5 V capacitor, and an LTR-568 light sensor that needs recent firmware. |

## Connecting to the editor

- Connect the board to your computer with USB. In the browser, the editor at code.gogoboard.org talks to the board directly or through the GoGo Plugin app.
- Use a Chrome-family browser.
- Programs are compiled in the cloud, so Download needs an internet connection.
- Common editor messages:
  - "GoGo Board is not connected!"
  - "Please update GoGo Board firmware. The minimum supported version is …"
  - "Cloud Service is unavailable or no internet connection"

For more messages, see [Compile Errors](compile-errors.md).

## Firmware updates

- The editor's menu (the three-line "hamburger" button) shows a red dot when an update is available.
- **Firmware 2.3.8 or newer**: update with one click from the editor.
- **Older than 2.3.8**: update by hand at install-firmware.gogoboard.org with the board in bootloader mode. Hold the Boot button while you switch the board on; the screen goes solid white. The Boot button is on the edge, or on the back of a 7C.
- Use firmware **3.2.6**, the current release. Showing images needs 3.2.4 or newer.
- Firmware 4.0 is in development.
- Known issues in 3.2.6: the microphone and the IR transmitter do not work.

See [Firmware Versions](firmware-versions.md) for what changes between versions.
