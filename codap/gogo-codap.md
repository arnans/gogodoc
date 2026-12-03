# Live Data in CODAP

<img src="images/06-result.png" alt="CODAP with the GoGo Live window, a table of readings, and a graph of light over time" width="60%"/>

Send sensor readings from your GoGo Board to [CODAP](https://codap.concord.org), a free web tool for exploring data. A table and a graph fill in while the board measures.

> Requires a **GoGo Board 7** and a **Wi-Fi connection**. For now, the **record to CODAP** block is only in the test editor at [code-coach.gogoboard.org](https://code-coach.gogoboard.org).

---

## Table of Contents
- [Overview](#overview)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Programming the GoGo Board](#programming-the-gogo-board)
  - [Opening GoGo Live in CODAP](#opening-gogo-live-in-codap)
  - [Entering the Channel](#entering-the-channel)
  - [Viewing the Table and Graph](#viewing-the-table-and-graph)
- [If No Data Appears](#if-no-data-appears)
- [Tips, Specs, and Limitations](#tips-specs-and-limitations)

---

## Overview

The **record to CODAP** block sends a value over Wi-Fi. In CODAP, the **GoGo Live** page receives it. The two find each other by a **channel**, a name you choose and enter in both places.

This guide sends the value of the board's built-in light sensor once a second.

---

## Getting Started

### Prerequisites

- A GoGo Board 7 that is **connected to Wi-Fi**.
- A computer with a web browser.

### Programming the GoGo Board

1. Open the **Data Logging** category and drag out the **record to CODAP** block.

   <img src="images/01-block.png" alt="The record to CODAP block in the Data Logging category" width="50%"/>

2. Build this program. The **forever** block is in **Loops**, and the **illuminance** block (the built-in light sensor) is in **Sensing**.

   <img src="images/02-program.png" alt="Program: forever, record illuminance to CODAP as light into channel malee24, each time wait 1000 ms" width="60%"/>

   - **as** is the name of the column in CODAP, such as `light`.
   - **into channel** is your channel. Replace `malee24` with your own, so that your data does not mix with someone else's.

3. Click **Download**, then run the program.

> Anyone who knows your channel can see its data and send to it. Do not send private data.

### Opening GoGo Live in CODAP

1. Go to [codap.concord.org/app](https://codap.concord.org/app). Click **Get started**, then **Create New Document**.

2. Click **Web Page**.

   <img src="images/03-web-page-button.png" alt="The Web Page button on the CODAP toolbar" width="60%"/>

3. Type `https://codap.gogoboard.org/plugin` and click **OK**.

   <img src="images/04-url.png" alt="The URL box with the GoGo Live address" width="50%"/>

### Entering the Channel

1. Type the same channel as in your block.

2. Click **Start**.

   <img src="images/05-channel.png" alt="The GoGo Live window with a channel and the Start button" width="40%"/>

### Viewing the Table and Graph

The first reading makes a table and a graph of `light` over time. Each new reading adds a row and a point. Cover the light sensor with your hand and watch the points drop.

   <img src="images/06-result.png" alt="CODAP with a table of 45 readings and a graph of light over time. The light drops twice." width="70%"/>

> The picture shows simulated readings. If points go off the top of your graph, click the graph and then **Rescale**.

---

## If No Data Appears

If GoGo Live keeps showing **Connected. Waiting for readings…**, check these:

- The program is **running** on the GoGo Board.
- The GoGo Board is **connected to Wi-Fi**.
- The channel is **the same** in the block and in GoGo Live.

If it shows **Use 4 to 20 letters, digits, - or _**, choose another channel and change it in both places.

---

## Tips, Specs, and Limitations

- **Channel:** 4 to 20 lower-case letters, digits, `-` or `_`.
- **Column name:** up to 20 letters, digits or `_`. It cannot start with a digit.
- **More sensors:** Add another **record to CODAP** block with a different name. Each name becomes a column, and the first four also get a graph.
- **Several boards:** Boards can share a channel. Give each one its own names, such as `lightA` and `lightB`, or their readings will mix in one column.
- **Speed:** Keep a wait in your loop. Once a second works well. Above about 10 readings a second per board, some are lost.
- **No history:** CODAP shows only the readings that arrive after you click **Start**.
- **Stopping:** Click **Stop** to stop receiving data. GoGo Live also stops after 20 minutes without readings.
