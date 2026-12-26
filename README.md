<p align="center">
  <a href="https://officialtilteddev.github.io/TORQ/try/"><img src="readme/header.jpg" width="100%" alt="The TORQ logo above three screens that show the Drive, Formula and X-ray looks"></a>
</p>

<h1 align="center">A new dash for your Kukirin G2</h1>

<p align="center">
  TORQ turns a 150 kr touch screen into a dashboard for the Kukirin G2 electric scooter.<br>
  Speed, battery, riding modes and ride stats come over Bluetooth, with no wires into the scooter.
</p>

<p align="center">
  <a href="https://officialtilteddev.github.io/TORQ/news/#v2-4-1"><img src="https://img.shields.io/badge/version-2.4.1_beta-ff1a1a?style=for-the-badge" alt="Version 2.4.1 beta"></a>
  <img src="https://img.shields.io/badge/price-free-1f9d55?style=for-the-badge" alt="Free">
  <img src="https://img.shields.io/badge/board-ESP32--2432S028R-242455?style=for-the-badge&logo=espressif&logoColor=white" alt="Board: ESP32-2432S028R">
  <a href="https://discord.gg/gwgTDgt5Qh"><img src="https://img.shields.io/badge/Discord-join-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Join the Discord"></a>
</p>

<p align="center">
  <b><a href="https://officialtilteddev.github.io/TORQ/try/">Try it live</a></b> &nbsp;·&nbsp;
  <b><a href="https://officialtilteddev.github.io/TORQ/install/">Install</a></b> &nbsp;·&nbsp;
  <b><a href="https://officialtilteddev.github.io/TORQ/news/">What's new</a></b> &nbsp;·&nbsp;
  <b><a href="https://officialtilteddev.github.io/TORQ/app/">Phone app</a></b> &nbsp;·&nbsp;
  <b><a href="https://discord.gg/gwgTDgt5Qh">Discord</a></b>
</p>

---

**On this page:** [Seven looks](#seven-looks) · [Race your last ride](#race-your-last-ride) · [What it does](#what-it-does) · [What you need](#what-you-need) · [Install](#install-it) · [Update](#update-it) · [Using it](#using-it) · [SD card](#the-sd-card) · [How it works](#how-it-works) · [Help](#help) · [Versions](#versions) · [The TORQ family](#the-torq-family)

## Seven looks

Each look is a complete dash with its own intro, menu, ride stats, battery page and settings. Hold the screen to change it, whenever you like.

<p align="center">
  <img src="readme/card-tv.webp" width="400" alt="Formula: race against your own last rides. Every kilometre is a lap.">
  <img src="readme/card-flood.webp" width="400" alt="Flood: the screen fills with colour as you speed up. Too fast, and it all turns red.">
  <img src="readme/card-drive.webp" width="400" alt="Drive: your scooter on the road ahead, with roughly how far you need to stop.">
  <img src="readme/card-xray.webp" width="400" alt="X-ray: see inside your G2. The motor and battery light up as they work.">
  <img src="readme/card-blocks.webp" width="400" alt="Blocks: loud colours and simple shapes, so one glance is enough.">
  <img src="readme/card-halo.webp" width="400" alt="Halo: black and calm. Your speed is a line of light around the edge.">
  <img src="readme/card-arcade.webp" width="400" alt="Arcade: your ride as a pixel game, with hearts for the battery and points for every metre.">
  <a href="https://officialtilteddev.github.io/TORQ/try/"><img src="readme/card-try.webp" width="400" alt="Try all seven live in your browser"></a>
</p>

## Race your last ride

<p align="center">
  <img src="readme/race.gif" width="640" alt="The Formula look during a ride: you start in second place, pass ride R6 and take the lead">
</p>

The Formula look turns your ride into a race broadcast. The list on the left is you against your own last rides at the same distance: **R6** is your ride number 6, and **-6.9** means it was 6.9 seconds quicker to this point.

| You see | It means |
|---|---|
| **S1 S2 S3** | Every kilometre is a lap in three parts |
| Purple | Your best so far |
| Green | Quicker than the lap before |
| Yellow | Slower |
| Grey | Doesn't count, because you were above your warning speed |
| Yellow flag | You're above your warning speed. Slow down |
| **BOX BOX** | Time to charge |
| Five red lights | You're standing still. They go out when you set off |

Waiting at a red light costs no time. With fewer than four saved rides you also race for gold, silver and bronze.

## What it does

| Feature | What you get |
|---|---|
| **Speed first** | Big numbers you can read while the road shakes. Pick a warning speed, and every look tells you in its own way when you pass it. km/h or mph. |
| **Battery** | Percent and volts straight from the scooter. Below 15 % it asks you to charge. |
| **Riding modes** | Eco, Sport and Race from the screen. It takes two taps, so a bump can't switch it. |
| **Your last ten rides** | Distance, time, top speed, average and a speed curve for each one. |
| **Everything on an SD card** | Rides, laps and settings are saved every ten seconds, and come back if the board is ever erased. |
| **Night look** | Drive, Blocks, Arcade and Formula go dark when you switch the headlight on. |
| **Updates without a cable** | From your phone over Wi-Fi, or from an SD card. If a new version doesn't start, the board goes back to the one before. |
| **Nothing to open** | Your normal display stays connected and keeps working. TORQ sits next to it. |

## What you need

| Part | Good to know |
|---|---|
| **ESP32-2432S028R** touch screen, 2.8" | Also sold as "Cheap Yellow Display", about 150 kr on AliExpress. One or two USB ports, both work |
| USB cable that carries data | Only for installing. Many phone-charging cables don't carry data |
| A computer with Chrome or Edge | Only for installing |
| Small USB power bank | Powers the screen on the handlebar |
| microSD card | Optional. FAT32, up to 32 GB |

The black case in the pictures is a design study. The board comes without a case, so you need one of your own.

### Does it fit my scooter?

| Scooter | TORQ |
|---|---|
| **Kukirin G2 with Bluetooth** | ✅ Works. If your scooter connects to a phone, TORQ can read it |
| G2 Master 2025 Version C | 🔧 Only through a data wire, with the older TORQ 0.16. [Ask on Discord](https://discord.gg/gwgTDgt5Qh) first |
| G2 Pro, G2 Max, older G2 Master, G2 without Bluetooth | ❌ Not yet. [Tell us your model](https://discord.gg/gwgTDgt5Qh) |

## Install it

It takes about two minutes, and there's nothing to download.

1. **Plug the screen in** to your computer with a USB cable that carries data.
2. Open the **[installer](https://officialtilteddev.github.io/TORQ/install/)** in Chrome or Edge.
3. **Count the USB ports** on your board and pick the matching version, then click **Install**.
4. Choose the port called *USB Serial*, *CH340* or *wchusbserial*, and wait for the TORQ intro.
5. **Ride.** Power the screen from a power bank, close any other app connected to the scooter, and switch the scooter on. TORQ finds it by itself and remembers it.

<details>
<summary><b>The computer doesn't see the board</b></summary>

Try another USB cable first. On Windows you may need the [CH340 driver](https://www.wch-ic.com/downloads/CH341SER_EXE.html). Stuck on "Connecting"? Hold the **BOOT** button on the back while you click Install.
</details>

<details>
<summary><b>Taps land in the wrong place, the colours look odd, or the screen stays white</b></summary>

Hold **BOOT** on the back for 6 seconds and tap the marks. After that TORQ asks if the colours match. If the screen stays white, install again and pick the other board.
</details>

## Update it

- **From your phone:** download the update file from the [installer page](https://officialtilteddev.github.io/TORQ/install/). On the screen, open Settings, System, **Update**, join the TORQ Wi-Fi it shows, open **192.168.4.1** and pick the file.
- **With an SD card:** copy the update file to the card and switch the board on. It installs by itself.
- **With a cable:** use the installer again. When it asks to erase the device, choose **No** to keep your settings.

## Using it

| Do this | What happens |
|---|---|
| Tap the ride page | The menu opens |
| Hold the ride page | Pick another look |
| Swipe right | Back |
| Tap the message while TORQ isn't connected | The list of scooters nearby |
| Press **BOOT** on the back | Jump between the ride page and the menu |
| Hold **BOOT** for 2 seconds | Start a new ride |
| Hold **BOOT** for 6 seconds | Set up touch and colours |

## The SD card

Put a microSD card in the slot on the back before you switch the board on. From then on TORQ keeps everything there.

| On the card | What it is |
|---|---|
| `rides/rides.csv` | Every ride, one line each: distance, time, average, top speed |
| `rides/laps.csv` | Every lap with its three sector times |
| `rides/ride-0001.csv` and so on | The whole ride, once a second: speed, battery, distance, power |
| `torq/` | What TORQ remembers. If you erase the board or get a new one, this brings it all back |

The lists open in any spreadsheet.

## How it works

```mermaid
flowchart LR
  G2["Kukirin G2"] -- "Bluetooth, about 3 times a second" --> ESP["ESP32 board"]
  ESP --> LCD["Touch screen"]
  ESP --> SD["microSD card"]
  ESP -. "only when you tap it" .-> G2
```

TORQ mostly listens. It only sends something when you change it on the screen: the riding mode, or the KuKirin app's own 20 km/h limit. Those are the same commands the app sends, and TORQ never goes above the factory speeds.

<details>
<summary><b>What the G2 sends, for the curious</b></summary>

The data comes on Bluetooth service `FFF0`, characteristic `FFF2`. Two real messages at about 25 km/h:

```
27 22 82 17 2C 15 53 00 00 00 11 02 19 00 74 07 19 00 42 00
F2 B0 11 1C 50 60 00 B4 15 1B 12 00 19 09 02 00 00 42 00 00
```

In the first one, with the low byte first:

| Bytes | Meaning | How we know |
|---|---|---|
| 4–5 | Battery voltage, 0.01 V | 54.3 V at rest, 53.8 V at full throttle |
| 6–7 | Motor load | Drops to 0 the moment you let go of the throttle |
| 10–11 | Wheel speed, rpm | 529 rpm on a 10" wheel is 25 km/h |
| 12–13 | Speed, km/h | Read 55 when the stock display showed 55 |
| 18, bit 0x08 | Headlight | Changes when you switch the light |

The second message repeats the wheel speed, the motor load and the flags.
</details>

## Help

<details>
<summary><b>It keeps searching and never connects</b></summary>

The G2 accepts one Bluetooth connection at a time. Close any other app that's connected to it completely, switch the scooter off and on, and keep the screen within a couple of metres. Then tap the message on the ride page: your G2 is at the top of the list. Tap it to connect.
</details>

<details>
<summary><b>The screen restarts by itself</b></summary>

Install the newest version first. If it still happens, open Settings, System, **About** and look at **Last start**. *Power or RST button* means the power dropped out, or something pressed the button on the back. *Too little power* means you need another cable or power bank. If it says that TORQ crashed, send a photo of the crash report on [Discord](https://discord.gg/gwgTDgt5Qh).
</details>

<details>
<summary><b>Can TORQ damage my scooter?</b></summary>

It reads what the scooter already sends, and only uses commands that the KuKirin app uses too. Your normal display stays in charge of throttle, brakes and lights.
</details>

<details>
<summary><b>Does the speed match the normal display?</b></summary>

It should. TORQ shows the speed that the scooter itself reports.
</details>

<details>
<summary><b>Does it work with an iPhone?</b></summary>

The screen doesn't need a phone at all, and you can update it from an iPhone. TORQ Ride, the phone app, needs the free Bluefy browser on an iPhone, because Safari can't use Bluetooth.
</details>

<details>
<summary><b>Can I go back to the older TORQ?</b></summary>

Yes. The installer also has TORQ 0.16 with its needle, digital and arc gauges. Your odometer and saved scooter come along.
</details>

## Versions

| Version | Date | What's new |
|---|---|---|
| **2.4.1** beta | 26 Dec 2026 | Finds out which board it is on, and cable installs keep your kilometres |
| **2.4.0** beta | 26 Dec 2026 | A new start for the Drive look: ride through the Q |
| **2.3.0** beta | 25 Dec 2026 | The new logo, and the TV look is now called Formula |
| **2.2.1** beta | 25 Dec 2026 | Everything saved on the SD card, lists of rides and laps |
| **2.2.0** beta | 25 Dec 2026 | The Formula look: race your last rides, laps and sectors |
| **2.1.0** beta | 24 Dec 2026 | The Bluetooth page: pick your scooter yourself |
| **2.0.1** beta | 23 Dec 2026 | Touch, colours and restarts fixed |
| **2.0.0** beta | 23 Dec 2026 | TORQ 2.0, a new system with six looks |

The [News page](https://officialtilteddev.github.io/TORQ/news/) has every release since 0.9.0, with screenshots.

TORQ is in beta. Touch, colours and the restart fix are confirmed on a real board. Versions 2.2 to 2.4 have passed their tests on a computer and are now waiting for their first real rides, so [tell us how it goes](https://discord.gg/gwgTDgt5Qh).

## The TORQ family

<p align="center">
  <a href="https://officialtilteddev.github.io/TORQ/app/"><img src="readme/card-ride.webp" width="400" alt="TORQ Ride 2: no screen yet? All seven looks run on your phone too, right in the browser."></a>
  <a href="https://officialtilteddev.github.io/TORQ/lab/"><img src="readme/card-lab.webp" width="400" alt="TORQ Lab 2: for the curious. See what your scooter sends, and find out what it means."></a>
</p>

Both are completely new. [What's new in TORQ Ride 2](https://officialtilteddev.github.io/TORQ/news/#ride-2) · [What's new in TORQ Lab 2](https://officialtilteddev.github.io/TORQ/news/#lab-2)

## In this repository

This is the website with the installer and the ready-to-install files.

| Folder | What's in it |
|---|---|
| `firmware/` | The install and update files |
| `torq2/` | The live demo: the firmware's own drawing code, running in a browser |
| `app/` | TORQ Ride, the phone app |
| `lab/` | TORQ Lab for the Cardputer |
| `install/`, `help/`, `guide/` | The installer, questions and answers, and the wired guide |
| `stage/` | The 3D dash on the front page |
| `news/` | Every release with its notes |

## Join in

The best way to help is to ride with it and say what works and what doesn't. Show your build, ask questions or suggest a look on **[Discord](https://discord.gg/gwgTDgt5Qh)**.

---

<sub>TORQ is an independent hobby project. It isn't made, approved or supported by Kukirin. The installer is [ESP Web Tools](https://github.com/esphome/esp-web-tools) 10.5.2 (Apache 2.0, licence in `vendor/esp-web-tools/LICENSE`). The fonts on the screen are under the SIL Open Font License.</sub>
