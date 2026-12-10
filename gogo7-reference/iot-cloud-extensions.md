# Wi-Fi, Cloud, Data Logging and Extensions

> For GoGo Board 7 with firmware 3.2.6. Differences in the coming firmware 4.0 are marked **Firmware 4.0**.

This page covers the blocks that connect your GoGo Board 7 to Wi-Fi, to other boards, to the cloud, and to extra devices such as Tasmota, Vernier sensors, Arduino boards and I2C modules. Each block is shown with the GoGo Logo code it makes.

## Contents

- [Wi-Fi](#wi-fi)
- [Broadcast between boards](#broadcast-between-boards)
- [Cloud messages](#cloud-messages)
- [Data logging](#data-logging)
- [IFTTT and LINE](#ifttt-and-line)
- [Tasmota](#tasmota)
- [Vernier sensors](#vernier-sensors)
- [Arduino Core and I2C add-ons](#arduino-core-and-i2c-add-ons)

## Wi-Fi

Every cloud feature needs the board on Wi-Fi. This includes broadcast, cloud messages, cloud records, images, the clock, IFTTT, LINE and remote Tasmota devices.

There are two ways to connect:

- **On the board:** the Status & Settings screen shows the Wi-Fi state. You can set the network there through a set-up portal.
- **In a program:** use "connect to wifi SSID … with password …".

| Block | GoGo Logo |
|---|---|
| connect to wifi SSID … with password … | `connectwifi "ssid" "password"` |

- The board saves the network. It beeps once if it connects and three times if it fails.
- Type the SSID and password straight into the block as text. Variables do not work here.

You can download programs over USB, or over Wi-Fi or the remote lab from the editor. Keyboard blocks work only over USB.

## Broadcast between boards

Broadcast lets boards send events to each other. The blocks are in the Communication category.

| Block | GoGo Logo |
|---|---|
| set broadcast channel to 0 | `setbroadcastchannel 0` |
| broadcast … | `broadcast "name"` |
| when receive … do | `whenreceivebroadcast "name" [ … ]` |

- Boards hear each other when they use the **same channel** and the **same event name**.
- Messages travel through the GoGo cloud, so both boards need Wi-Fi.
- "when receive … do" is an event block. It sits loose on the workspace and still runs (see [Background Tasks](background-tasks.md)). It runs once for each message.
- Event names cannot contain `/`, `+` or `#`. If they do, you get the error "broadcast names cannot contain / + or # characters".

> **Note:** "set broadcast password to" is still in the palette, but it no longer works. If you use it, the program will not compile and you see: "the command 'setbroadcastpassword' was removed -- broadcast does not use a password any more. Delete this line." The channel alone decides which boards hear each other.

**Firmware 4.0:** "broadcast with value" (`broadcastwithvalue`, `broadcastvalue`) needs firmware 4.0. On firmware 3.2.6 the program will not compile.

## Cloud messages

Cloud messages send text or numbers to a named **cloud topic**. Any board that subscribes to the topic receives them.

| Block | GoGo Logo |
|---|---|
| publish message … to cloud topic … | `publishmessage "topic" "text"` |
| publish value (10) to cloud topic … | `publishmessage "topic" 10` |
| subscribe to cloud topic … do | `subscribemessage "topic" [ … ]` |
| cloud message | `message` (the text that arrived) |

In GoGo Logo you can also use the newer names `mqttpublish`, `mqttsubscribe` and `mqttmessage`.

- Messages go through the GoGo cloud.
- Numbers are sent with two decimal places (for example, 10 is sent as 10.00).
- "subscribe to cloud topic … do" is an event block. It sits loose on the workspace and still runs (see [Background Tasks](background-tasks.md)).

> **Watch out:** if you leave the topic box empty, the block does nothing at all. There is no error, and nothing is sent.

> **Watch out:** do not start a variable name with `message`. The word `message` belongs to the "cloud message" block, so a variable such as `message1` stops the program from compiling.

## Data logging

The Data Logging category saves sensor readings so you can look at them later.

| Block | GoGo Logo | Where the data goes |
|---|---|---|
| cloud record (10) as … | `cloudrecord (10) "field"` | Your account. View it in the editor's Data Lab. |
| public cloud record (10) as … into channel … | `publiccloudrecord (10) "field" "channel"` | A public channel. |
| offline record (10) as … | `offlinerecord (10) "field"` | Stored on the board and uploaded later. The board holds up to about 300,000 records. |

Rules for the field name (the name after "as"):

- Use only English letters, digits and `_`.
- Do not start it with a digit.
- If the name breaks these rules, the editor shows "There is an invalid input in command 'cloud record'", or the program does not compile and you see "record names must use English (ASCII) characters".

> **Watch out:** if you leave the field name empty, the block does nothing. The program runs, but nothing is recorded.

> **Tip:** put a "wait" in your logging loop (for example 1000 ms or more), so the board does not send data as fast as it can.

## IFTTT and LINE

These blocks are in Advanced › Cloud Services. You set up the IFTTT or LINE account outside the board first.

| Block | GoGo Logo |
|---|---|
| Set IFTTT webhooks key to … | `setiftttkey "key"` |
| Send IFTTT event … with value … | `sendiftttevent "event" value` |
| Set LINE token to … with Chat ID … | `setlinetoken "token" "chatid"` |
| Send LINE with message … | `sendlinemessage "text"` |
| Send LINE with image from url … | `sendlineimage "url" ""` |
| Send LINE with sticker … | `sendlinesticker pkg id ""` |

Type keys and tokens straight into the block as text. Variables do not work here.

## Tasmota

### The Tasmota core on the board

The GoGo Board 7 has a second processor (an ESP32-C3). It runs **Tasmota** by default. It has its own USB-C port and three Grove ports: two green GPIO ports and one purple I2C port. Use them for sensors and actuators that Tasmota supports. You must set up Tasmota for the parts you connect.

The Advanced › Tasmota Core blocks talk to this on-board Tasmota:

| Block | GoGo Logo |
|---|---|
| tasmota core, turn on | `tasmotasendcommand "" "POWER" 1` |
| when tasmota core values update do | `tasmotawhenreceive "" [ … ]` |
| tasmota core's Temperature | `tasmotamessagedevice "" "temperature"` |
| update tasmota core values every 300 seconds | `tasmotasendcommand "" "teleperiod" 300` |

The Tasmota that comes with GoGo firmware 3.2.6 is a special GoGo build of Tasmota (March 2026).

### Other Tasmota devices

The Tasmota category does the same for separate Tasmota devices on Wi-Fi. You pick each device by name, for example "tasmota, turn on this device: …".

## Vernier sensors

The Advanced › Vernier blocks read Vernier Go Direct sensors.

| Block | GoGo Logo |
|---|---|
| vernier's Temperature (°C) | `vernier_sensor_value "temperature"` |
| vernier's Temperature (°C) unit | `vernier_sensor_unit "temperature"` |

- The value is 0 if that measurement is not available.
- Vernier sensors connect through the second processor, which runs the Vernier firmware that comes with 3.2.6 (v1.2.0).
- Pair the sensor on the board's Vernier screen.

**Firmware 4.0:** reading several Vernier sensors by slot needs firmware 4.0.

## Arduino Core and I2C add-ons

### Arduino Core (gmessage)

The Advanced › Arduino Core blocks send key/value messages to an Arduino extension board on the UART port.

| Block | GoGo Logo |
|---|---|
| send gmessage (10) with key … | `sendgmessage "key" 10` |
| gmessage of key … | `gmessage "key"` |
| when receive gmessage with key … do | `whenreceivegmessage "key" [ … ]` |

### I2C Extension

The Add-on Modules › I2C Extension blocks talk to I2C devices on the black I2C Grove port.

| Block | GoGo Logo |
|---|---|
| I2C Write value … to register# … on device address# … (เขียนค่า I2C … ไปยังรีจิสเตอร์# … ตำแหน่ง# …) | `i2c_write_register addr reg value` |
| I2C Read from register# … on device address# … (อ่านค่า I2C จากรีจิสเตอร์# … ตำแหน่ง# …) | `( i2c_read_register addr reg )` |

- There are also low-level blocks: `i2cstart`, `i2cwrite`, `i2crequest`, `i2cread`, `i2creadandstop` and `i2cstop`.
- The category has ready-made procedures that read DHT12 and SHT30 temperature and humidity sensors.

See also: [Hardware](hardware.md), [Background Tasks](background-tasks.md), [Common Mistakes](common-mistakes.md), [All blocks](blocks.md).
