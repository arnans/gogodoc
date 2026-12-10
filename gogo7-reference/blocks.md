# All Blocks

Every block in the GoGo Board 7 palette, by category, with the block's Thai label and the GoGo Logo code it makes. ( ) is a slot for a value, [ ] a checkbox.

> Editor release v26008 (code.gogoboard.org). Blocks added later are not listed yet. For what the blocks do, see the topic pages in the [GoGo Board 7 Reference](index.md).

## Contents
- [Common Blocks](#common-blocks) (ทั่วไป)
- [Logic](#logic) (ตรรกะ)
- [Loops](#loops) (การวนซ้ำ)
- [Math](#math) (คณิตศาสตร์)
- [Text](#text)
- [Sensing](#sensing) (เซ็นเซอร์)
- [Output](#output) (เอาต์พุต)
- [Servo/Relay](#servorelay) (เซอร์โว/รีเลย์)
- [Sound](#sound) (เสียง)
- [Time](#time) (เวลา)
- [IR Control](#ir-control) (รีโมตคอนโทรล)
- [Built-in Display](#built-in-display) (หน้าจอ)
- [Communication](#communication)
- [Keyboard](#keyboard)
- [Data Logging](#data-logging)
- [Tasmota](#tasmota) (ทัสโมต้า)
- [Add-on Modules: Display Module](#add-on-modules-display-module) (ส่วนขยาย: โมดูลหน้าจอ)
- [Add-on Modules: Voice Recorder](#add-on-modules-voice-recorder) (ส่วนขยาย: โมดูลเสียง)
- [Add-on Modules: I2C Extension](#add-on-modules-i2c-extension) (ส่วนขยาย: ส่วนขยาย I2C)
- [Advanced: Cloud Services](#advanced-cloud-services)
- [Advanced: Background](#advanced-background)
- [Advanced: Tasmota Core](#advanced-tasmota-core)
- [Advanced: More](#advanced-more) (Advanced: เพิ่มเติม)
- [Advanced: Arduino Core](#advanced-arduino-core)
- [Advanced: Vernier](#advanced-vernier) (Advanced: เวอร์เนียร์)
- [Advanced: Filter](#advanced-filter)
- [Advanced: Uncategorized](#advanced-uncategorized)
- [Definition Blocks](#definition-blocks) (การนิยามเงื่อนไข)
- [Variables](#variables) (ตัวแปร)
- [List](#list) (รายการ)
- [Procedures](#procedures) (กระบวนการ)

## Common Blocks

Thai: ทั่วไป

| Block | Thai | GoGo Logo |
|---|---|---|
| sensor 1 | เซ็นเซอร์ 1 | `sensor1` |
| if ((sensor 1) > (500)) do | ถ้า ((เซ็นเซอร์ 1) > (500)) ทำ | `if ( sensor1 > 500 ) [ ]` |

## Logic

Thai: ตรรกะ

| Block | Thai | GoGo Logo |
|---|---|---|
| if ( ) do | ถ้า ( ) ทำ | `_if 0 [ ]` |
| if ( ) do else | ถ้า ( ) ทำ นอกเหนือจากนี้ | `_if 0 [ ] _else [ ]` |
| if ( ) becomes true do one time | ถ้า ( ) กลายเป็นจริง ทำ ครั้งเดียว | `ifstatechange [ ]` |
| (500) = (500) | (500) = (500) | `( 500 = 500 )` |
| (500) < (500) | (500) < (500) | `( 500 < 500 )` |
| (10) is in between (0) and (100) | (10) มีค่าระหว่าง (0) และ (100) | `(10 > 0) and (10 < 100)` |
| () = () | () = () | `( "" = "" )` |
| ( ) and ( ) | ( ) และ ( ) | `( and )` |
| not ( ) | ไม่ ( ) | `not` |
| true | จริง | `1` |
| false | เท็จ | `0` |

## Loops

Thai: การวนซ้ำ

| Block | Thai | GoGo Logo |
|---|---|---|
| forever do | วนซ้ำตลอด ทำ | `forever [ ]` |
| forever do each time wait (100) ms | วนซ้ำตลอด ทำ แต่ละรอบรอ (100) มิลลิวินาที | `forever [ wait 100 ]` |
| repeat (10) time(s) do | ทำซ้ำ (10) ครั้ง ทำ | `repeat 10 [ ]` |
| wait until ( ) | รอจนกว่า ( ) | `waituntil [ ]` |
| while ( ) do | ทำซ้ำขณะที่ ( ) ทำ | `while [ ]` |
| repeat until ( ) do | ทำซ้ำจนกระทั่ง ( ) ทำ | `while not [ ]` |
| break out of loop | ออกจากการวนซ้ำ | `break` |

## Math

Thai: คณิตศาสตร์

| Block | Thai | GoGo Logo |
|---|---|---|
| 10.25 | 10.25 | `10.25` |
| (3) + (3) | (3) + (3) | `( 3 + 3 )` |
| (3) - (3) | (3) - (3) | `( 3 - 3 )` |
| (3) * (3) | (3) * (3) | `( 3 * 3 )` |
| (3) / (3) | (3) / (3) | `( 3 / 3 )` |
| remainder of (10) / (3) | เศษของการหาร (10) / (3) | `( (10) % (3) )` |
| min of (0) and (100) | ค่าต่ำสุด of (0) และ (100) | `min 0 100` |
| max of (0) and (100) | ค่าสูงสุด of (0) และ (100) | `max 0 100` |
| absolute of (-10) | ค่าสัมบูรณ์ของ (-10) | `abs ( -10 )` |
| square root (90) | รากที่สอง (90) | `sqrt ( 90 )` |
| round (3.14) | ปัดเศษ (3.14) | `round ( 3.14 )` |
| pick random (1) to (100) | สุ่มตัวเลขจาก (1) ถึง (100) | `( 1 + random ( ( 100 - 1 ) + 1 ) )` |
| map (500) from low (0) high (1023) to low (0) high (100) | map (500) from low (0) high (1023) to low (0) high (100) | `map 500 0 1023 0 100` |
| constrain (125) between (0) and (100) | constrain (125) between (0) and (100) | `constrain 125 0 100` |
| π | π | `PI` |
| (0) & (0) | (0) & (0) | `( 0 & 0 )` |
| (0) \| (0) | (0) \| (0) | `( 0 \| 0 )` |
| (0) ^ (0) | (0) ^ (0) | `( 0 ^ 0 )` |
| (1) << (1) | (1) << (1) | `( 1 << 1 )` |
| (8) >> (1) | (8) >> (1) | `( 8 >> 1 )` |

## Text

| Block | Thai | GoGo Logo |
|---|---|---|
|  |  | `""` |
| length of () | length of () | `(textlength "")` |
| () contains () | () contains () | `(textcontains "" "")` |
| charactor from () at (0) | charactor from () at (0) | `(textat "" (0))` |
| convert () to number | convert () to number | `(tonumber "")` |
| convert (0) to text | convert (0) to text | `(totext (0))` |

## Sensing

Thai: เซ็นเซอร์

| Block | Thai | GoGo Logo |
|---|---|---|
| sensor 1 | เซ็นเซอร์ 1 | `sensor1` |
| sensor (1) | เซ็นเซอร์ (1) | `(readsensor 1)` |
| sensor 1 is Green ? | เซ็นเซอร์ 1 เป็น สีเขียว ? | `sensor1 < 300` |
| loudness level | loudness level | `readloudness` |
| proximity | proximity | `(readboardsensor 0)` |
| illuminance | illuminance | `(readboardsensor 1)` |
| temperature (°C) | temperature (°C) | `(readboardsensor 2)` |
| humidity (%) | humidity (%) | `(readboardsensor 3)` |
| acceleration | acceleration | `(readboardsensor 8)` |
| acceleration on axis X | acceleration on axis X | `(readacceleration 0)` |
| board motion/orientation is None ? | board motion/orientation is None ? | `(boardgesture = 0)` |
| switch 1 is pressed? | สวิทช์ 1 ถูกกด? | `sensor1 > 500` |
| if switch 1 just pressed do one time | ถ้าสวิทช์ 1 พึ่งจะถูกกด ทำ ครั้งเดียว | `ifstatechange sensor1 > 500 [ ]` |
| if switch 1 just released do one time | ถ้าสวิทช์ 1 พึ่งจะถูกปล่อย ทำ ครั้งเดียว | `ifstatechange sensor1 < 500 [ ]` |
| set filter average to input 1 | set filter average to input 1 | `setinputfilter 1 0` |
| set rate threshold (10) to input 1 | set rate threshold (10) to input 1 | `setinputthreshold 1 10` |
| set average weight (10) to input 1 | set average weight (10) to input 1 | `setinputweight 1 10` |
| reset min/max value of filtered input 1 | reset min/max value of filtered input 1 | `resetinputminmax 1` |
| read filtered input 1 | read filtered input 1 | `readfilteredinput 1` |
| read filtered input (1) | read filtered input (1) | `(readfilteredinput 1)` |
| new board motion/orientation? | new board motion/orientation? | `newboardgesture?` |
| board motion/orientation | board motion/orientation | `boardgesture` |

## Output

Thai: เอาต์พุต

| Block | Thai | GoGo Logo |
|---|---|---|
| talk to output [ ] 1 [ ] 2 [ ] 3 [ ] 4 | สั่งงานเอาต์พุต [ ] 1 [ ] 2 [ ] 3 [ ] 4 | `output,` |
| turn on | ให้ เปิด | `on` |
| talk to output (1) | สั่งงานเอาต์พุต (1) | `askport 1` |
| turn off | ให้ ปิด | `off` |
| turn on for (100) ms | เปิดเป็นเวลา (100) มิลลิวินาที | `onfor 100` |
| Set power (100) | ตั้งค่าพลังงาน (100) | `setpower 100` |
| turn Clockwise | หมุนตามเข็ม | `cw` |
| turn Counter-Clockwise | หมุนทวนเข็ม | `ccw` |
| reverse direction | กลับทิศ | `rd` |
| motor [x] A [ ] B [ ] C [ ] D switched on? | มอเตอร์ [x] A [ ] B [ ] C [ ] D กำลังทำงานอยู่? | `aon?` |
| motor [x] A [ ] B [ ] C [ ] D turning CW? | มอเตอร์ [x] A [ ] B [ ] C [ ] D กำลังหมุนตามเข็ม? | `athisway?` |

## Servo/Relay

Thai: เซอร์โว/รีเลย์

| Block | Thai | GoGo Logo |
|---|---|---|
| talk to servo/relay [ ] 1 [ ] 2 [ ] 3 [ ] 4 | สั่งงานพอร์ทเซอร์โว/รีเลย์ [ ] 1 [ ] 2 [ ] 3 [ ] 4 | – |
| talk to servo/relay (1) | สั่งงานพอร์ทเซอร์โว/รีเลย์ (1) | `askrelay 1` |
| set servo angle (90) degrees | ตั้งมุมเซอร์โว (90) องศา | `seta 90` |
| servo left turn (10) degrees | หมุนหัวเซอร์โวไปทางซ้าย (10) องศา | `lt 10` |
| servo right turn (10) degrees | หมุนหัวเซอร์โวไปทางขวา (10) องศา | `rt 10` |
| servo angle 1 | มุมเซอร์โว 1 | `(geta 1)` |
| servo angle (1) | มุมเซอร์โว (1) | `(geta 1)` |
| turn on | ให้ เปิด | `relaysetpower 100` |
| turn off | ให้ ปิด | `relaysetpower 0` |
| relay [x] 1 [ ] 2 [ ] 3 [ ] 4 switched on? | รีเลย์ [x] 1 [ ] 2 [ ] 3 [ ] 4 กำลังทำงานอยู่? | `relay1on?` |
| set relay power (50) % | ตั้งค่าพลังงาน (50) % | `relaysetpower 50` |

## Sound

Thai: เสียง

| Block | Thai | GoGo Logo |
|---|---|---|
| beep | ส่งเสียงบี๊บ | `beep` |
| play note C for (1) beats | play note C for (1) beats | `note 0 (1)` |
| play note (5) for (1) beats | play note (5) for (1) beats | `note (5) (1)` |
| set tempo (10) beats per minute | set tempo (10) beats per minute | `notetempo (10)` |

## Time

Thai: เวลา

| Block | Thai | GoGo Logo |
|---|---|---|
| wait (1) second(s) | รอ (1) วินาที | `wait ( 1 * 1000 )` |
| wait (100) ms | รอ (100) มิลลิวินาที | `wait 100` |
| get timer | ค่าไทม์เมอร์ | `timer` |
| reset timer | รีเซ็ตไทม์เมอร์ | `resett` |
| get day | ค่า วัน | `day` |
| get month | ค่า เดือน | `month` |
| get year | ค่า ปี | `year` |
| get hour | ค่า ชั่วโมง | `hours` |
| get minute | ค่า นาที | `minutes` |
| get second | ค่า วินาที | `seconds` |
| get day of week | ค่า ลำดับวันในสัปดาห์ | `dow` |
| Tick every (100) ms | Tick every (100) มิลลิวินาที | `settickrate 100` |
| if Ticked do | if Ticked do | `if tickcount > 0 [ cleartick ]` |
| Ticked? | Ticked? | `(tickcount > 0)` |
| Tick count | Tick count | `tickcount` |
| clear Tick | clear Tick | `cleartick` |

## IR Control

Thai: รีโมตคอนโทรล

| Block | Thai | GoGo Logo |
|---|---|---|
| new infrared? | มีอินฟราเรดใหม่? | `newir?` |
| get infrared | ค่าอินฟราเรด | `ir` |

## Built-in Display

Thai: หน้าจอ

| Block | Thai | GoGo Logo |
|---|---|---|
| show number (10) | แสดงตัวเลข (10) | `show 10` |
| show text " text " | แสดงตัวหนังสือ " text " | `show "text "` |
| show image Select the image | แสดงรูปภาพ Select the image | `showimage ""` |

## Communication

| Block | Thai | GoGo Logo |
|---|---|---|
| connect to wifi SSID with password | connect to wifi SSID with password | `connectwifi "" ""` |
| set broadcast channel to 475232 | set broadcast channel to 335809 | `setbroadcastchannel "475232"` |
| broadcast | broadcast | `broadcast ""` |
| when receive do | when receive do | `whenreceivebroadcast "" [ ]` |
| publish () to MQTT topic | publish () to MQTT topic | – |
| subscribe to MQTT topic with MQTT message do | subscribe to MQTT topic with MQTT message do | `mqttsubscribe "" [ ]` |

## Keyboard

| Block | Thai | GoGo Logo |
|---|---|---|
| tap key Space | tap key Space | `sendkey "space"` |
| press and hold key Space | press and hold key Space | `presskey "space"` |
| release key Space | release key Space | `releasekey "space"` |
| tap key | tap key | `sendkey ""` |
| press and hold key | press and hold key | `presskey ""` |
| release key | release key | `releasekey ""` |
| set tap key duration to 20 ms | set tap key duration to 20 ms | `sendkeydelay 20` |

## Data Logging

| Block | Thai | GoGo Logo |
|---|---|---|
| cloud record (10) as | cloud record (10) as | – |
| public cloud record (10) as into channel | public cloud record (10) as into channel | – |
| offline record (10) as | offline record (10) as | – |

## Tasmota

Thai: ทัสโมต้า

| Block | Thai | GoGo Logo |
|---|---|---|
| set tasmota channel to 0 | set tasmota channel to 0 | `tasmotasetchannel 0` |
| update tasmota values every 300 seconds | update tasmota values every 300 seconds | `tasmotasendcommand "all" "teleperiod" 300` |
| tasmota, turn on this device: | tasmota, turn on this device: | `tasmotasendcommand "" "POWER" 1` |
| tasmota, turn on power1 of device: | tasmota, turn on power1 of device: | `tasmotasendcommand "" "POWER1" 1` |
| when tasmota values of device: update do | when tasmota values of device: update do | `tasmotawhenreceive "" [ ]` |
| tasmota's Temperature | tasmota's Temperature | `tasmotamessage "temperature"` |
| tasmota's Temperature from module: | tasmota's Temperature from module: | `tasmotamessage "/temperature"` |
| update tasmota values now | update tasmota values now | `tasmotasendcommand "all" "status" 10` |
| update tasmota values of device: every 300 seconds | update tasmota values of device: every 300 seconds | `tasmotasendcommand "" "teleperiod" 300` |
| send tasmota command: to device: with value: () | send tasmota command: to device: with value: () | `tasmotasendcommand "" "" ""` |
| tasmota values of device: update? | tasmota values of device: update? | `tasmotanewmessagedevice ""` |
| tasmota's | tasmota's | `tasmotamessage ""` |
| tasmota's of device: | tasmota's of device: | `tasmotamessagedevice "" ""` |
| tasmota's from module: | tasmota's from module: | `tasmotamessage "/"` |
| tasmota's from module: of device: | tasmota's from module: of device: | `tasmotamessagedevice "" "/"` |
| update tasmota values of device: now | update tasmota values of device: now | `tasmotasendcommand "" "status" 10` |

## Add-on Modules: Display Module

Thai: ส่วนขยาย: โมดูลหน้าจอ

| Block | Thai | GoGo Logo |
|---|---|---|
| move cursor to position | ย้ายตำแหน่งเคอร์เซอร์ไปยัง position | `setpos 0` |
| clear screen | ล้างหน้าจอ | `cls` |

## Add-on Modules: Voice Recorder

Thai: ส่วนขยาย: โมดูลเสียง

| Block | Thai | GoGo Logo |
|---|---|---|
| Play Track | เล่นแทร็ก | `play` |
| Next Track | แทร็กถัดไป | `nexttrack` |
| Prev Track | แทร็กก่อนหน้า | `prevtrack` |
| Select Track N | เลือกแทร็ก N | `gototrack N` |
| Erase All Tracks | ลบแทร็กทั้งหมด | `erasetracks` |

## Add-on Modules: I2C Extension

Thai: ส่วนขยาย: ส่วนขยาย I2C

| Block | Thai | GoGo Logo |
|---|---|---|
| I2C Write value (0) to register# (0) on device address# (0) | เขียนค่า I2C (0) ไปยังรีจิสเตอร์# (0) ตำแหน่ง# (0) | `i2c_write_register 0 0 0` |
| I2C Read from register# (0) on device address# (0) | อ่านค่า I2C จากรีจิสเตอร์# (0) ตำแหน่ง# (0) | `( i2c_read_register 0 0 )` |
| to DHT12 Temperature return ((dht12_temp_byte_msb) + ((dht12_temp_byte_lsb) * (0.1))) | กำหนด DHT12 Temperature คืนค่า ((dht12_temp_byte_msb) + ((dht12_temp_byte_lsb) * (0.1))) | – |
| to DHT12 Humidity return ((dht12_humit_byte_msb) + ((dht12_humit_byte_lsb) * (0.1))) | กำหนด DHT12 Humidity คืนค่า ((dht12_humit_byte_msb) + ((dht12_humit_byte_lsb) * (0.1))) | – |
| I2C Start | I2C Start | `i2cstart` |
| I2C Write (0) | I2C Write (0) | `i2cwrite 0` |
| I2C Request (0) | I2C Request (0) | `i2crequest 0` |
| I2C Stop | I2C Stop | `i2cstop` |
| I2C Read | I2C Read | `( i2cread )` |
| I2C Read and Stop | I2C Read and Stop | `( i2creadandstop )` |
| to Temperature of SHT30 (°C) return (((((temp_byte_msb) * (256)) + (temp_byte_lsb)) / (375)) - (45)) | กำหนด Temperature of SHT30 (°C) คืนค่า (((((temp_byte_msb) * (256)) + (temp_byte_lsb)) / (375)) - (45)) | – |
| to Humidity of SHT30 (%) return ((((humi_byte_msb) * (256)) + (humi_byte_lsb)) / (655)) | กำหนด Humidity of SHT30 (%) คืนค่า ((((humi_byte_msb) * (256)) + (humi_byte_lsb)) / (655)) | – |

## Advanced: Cloud Services

| Block | Thai | GoGo Logo |
|---|---|---|
| Set IFTTT webhooks key to | Set IFTTT webhooks key to | `setiftttkey ""` |
| Send IFTTT event name with value (0) | Send IFTTT event name with value (0) | `sendiftttevent "" 0` |
| Set LINE token to with Chat ID | Set LINE token to with Chat ID | `setlinetoken "" ""` |
| Send LINE with message () | Send LINE with message () | `sendlinemessage ""` |
| Send LINE with image from url | Send LINE with image from url | `sendlineimage "" ""` |
| Send LINE with sticker package id: (0) and sticker id: (0) | Send LINE with sticker package id: (0) and sticker id: (0) | `sendlinesticker 0 0 ""` |

## Advanced: Background

| Block | Thai | GoGo Logo |
|---|---|---|
| when ( ) do | when ( ) do | `when [ ]` |
| every (1000) (ms) do | every (1000) (ms) do | `dobackground [ forever [ wait 1000 ] ]` |
| run in background | run in background | `dobackground [ ]` |
| stop run in background | stop run in background | `dobackgroundoff` |

## Advanced: Tasmota Core

| Block | Thai | GoGo Logo |
|---|---|---|
| update tasmota core values every 300 seconds | update tasmota core values every 300 seconds | `tasmotasendcommand "" "teleperiod" 300` |
| tasmota core, turn on | tasmota core, turn on | `tasmotasendcommand "" "POWER" 1` |
| tasmota core, turn on power1 | tasmota core, turn on power1 | `tasmotasendcommand "" "POWER1" 1` |
| when tasmota core values update do | when tasmota core values update do | `tasmotawhenreceive "" [ ]` |
| tasmota core's Temperature | tasmota core's Temperature | `tasmotamessagedevice "" "temperature"` |
| tasmota core's Temperature from module: | tasmota core's Temperature from module: | `tasmotamessagedevice "" "/temperature"` |
| update tasmota core values now | update tasmota core values now | `tasmotasendcommand "" "status" 10` |

## Advanced: More

Thai: Advanced: เพิ่มเติม

| Block | Thai | GoGo Logo |
|---|---|---|
| send tasmota core command: with value: () | send tasmota core command: with value: () | `tasmotasendcommand "" "" ""` |
| tasmota core values update? | tasmota core values update? | `tasmotanewmessagedevice ""` |
| tasmota core's | tasmota core's | `tasmotamessagedevice "" ""` |
| tasmota core's from module: | tasmota core's from module: | `tasmotamessagedevice "" "/"` |

## Advanced: Arduino Core

| Block | Thai | GoGo Logo |
|---|---|---|
| when receive gmessage with key do | when receive gmessage with key do | `whenreceivegmessage "" [ ]` |
| gmessage of key | gmessage of key | `gmessage ""` |
| send gmessage (10) with key | send gmessage (10) with key | `sendgmessage "" 10` |
| send gmessage with key | send gmessage with key | `sendgmessage "" ""` |

## Advanced: Vernier

Thai: Advanced: เวอร์เนียร์

| Block | Thai | GoGo Logo |
|---|---|---|
| vernier's Temperature (°C) | vernier's Temperature (°C) | `vernier_sensor_value "temperature"` |
| vernier's | vernier's | `vernier_sensor_value ""` |
| vernier's Temperature (°C) unit | vernier's Temperature (°C) unit | `vernier_sensor_unit "temperature"` |
| vernier's unit | vernier's unit | `vernier_sensor_unit ""` |

## Advanced: Filter

| Block | Thai | GoGo Logo |
|---|---|---|
| set filter average to variable item1 | set filter average to variable item1 | `setvariablefilter item1 0` |
| set rate threshold (10) to variable item1 | set rate threshold (10) to variable item1 | `setvariablethreshold item1 (10)` |
| set average weight (10) to variable item1 | set average weight (10) to variable item1 | `setvariableweight item1 (10)` |
| reset min/max of filtered variable item1 | reset min/max of filtered variable item1 | `resetvariableminmax item1` |
| read filtered variable item1 | read filtered variable item1 | `(readfilteredvariable item1)` |

## Advanced: Uncategorized

| Block | Thai | GoGo Logo |
|---|---|---|
| runs raw logo | runs raw logo | – |
| raw logo | raw logo | – |

## Definition Blocks

Thai: การนิยามเงื่อนไข

| Block | Thai | GoGo Logo |
|---|---|---|
| define ( ) as name | นิยามเงื่อนไข ( ) เป็น name | – |

## Variables

Thai: ตัวแปร

| Block | Thai | GoGo Logo |
|---|---|---|
| set my variable to (0) | กำหนดค่า my variable เป็น (0) | `set my_variable (0)` |
| increase my variable by (1) | เพิ่มค่า my variable ทีละ (1) | `set my_variable my_variable + 1` |
| decrease my variable by (1) | ลดค่า my variable ทีละ (1) | `set my_variable my_variable - 1` |
| my variable | my variable | `my_variable` |

## List

Thai: รายการ

| Block | Thai | GoGo Logo |
|---|---|---|
| set list my list at (1) to (100) | กำหนดค่ารายการ my list ที่ (1) เป็น (100) | `aset arr_my_list 1 100` |
| value of list my list at (1) | ค่าของรายการ my list ที่ (1) | `(aget arr_my_list 1)` |

## Procedures

Thai: กระบวนการ

| Block | Thai | GoGo Logo |
|---|---|---|
| to do something | กำหนด ทำอะไรบางอย่าง | – |
| to do something2 return ( ) | กำหนด ทำอะไรบางอย่าง2 คืนค่า ( ) | – |
| if ( ) return ( ) | ถ้า ( ) คืนค่า ( ) | – |
| stop this procedure | หยุด | `stop` |
