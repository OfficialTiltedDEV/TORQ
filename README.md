# TORQ

**A free racing-style dashboard for the Kukirin G2 e-scooter.**

TORQ turns a ~150 kr ESP32 touch screen, the 2.8" "Cheap Yellow Display", into a bright,
racing-style speedometer for your G2. Speed, battery, motor power, headlight and ride stats come
straight from the scooter over Bluetooth. Nothing is wired into the scooter and nothing on it is
changed.

### [Install TORQ from your browser →](https://officialtilteddev.github.io/TORQ/)

**What's new:** see the [release notes](https://officialtilteddev.github.io/TORQ/news/) for every version, with screenshots.

![TORQ](og.png)

<p>
  <img src="docs/screen-needle.png" width="32%" alt="Needle gauge">
  <img src="docs/screen-digital.png" width="32%" alt="Digital speedometer">
  <img src="docs/screen-arc.png" width="32%" alt="Arc gauge">
</p>

> **Beta (0.14.0).** TORQ is new and still being tested on real scooters. Expect rough edges,
> and screens and settings may change. Updates are free and installed the same way.

---

## Contents

- [Features](#features)
- [What you need](#what-you-need)
- [Install](#install)
- [Updating](#updating)
- [SD card](#sd-card)
- [Phone app](#phone-app)
- [First ride](#first-ride)
- [Controls](#controls)
- [Settings](#settings)
- [What the screen shows](#what-the-screen-shows)
- [Which scooters work](#which-scooters-work)
- [Troubleshooting](#troubleshooting)
- [Safety and privacy](#safety-and-privacy)
- [Help and feedback](#help-and-feedback)
- [Credits and licence](#credits-and-licence)

---

## Features

- **Three speedometer styles:** a needle gauge, big digital numbers with a segmented bar, or an arc gauge
- **Two themes:** **Moto**, like a motorcycle TFT with a curved bar tach, and **Racing**, with shift lights, a huge italic number and F1 start lights at power-on. Each has its own stats and settings screens
- **Warning speed:** above your chosen speed the gauge changes colour and the edge of the screen flashes
- **Seven colours:** red, orange, lime, cyan, purple, white and silver
- **km/h or mph**
- **Battery:** voltage from the scooter, shown as a percentage of the 48 V pack, smoothed so it doesn't jump under load
- **Motor power bar** from the load the scooter reports
- **Headlight indicator** while the light is on
- **Trip, odometer and ride time;** the odometer is saved and survives power-off
- **Ride stats page:** top speed, moving average, trip, ride time, odometer and battery voltage
- **TORQ intro** with a needle sweep every time the scooter powers on
- **Settings on the touch screen,** saved between rides
- **Wireless:** connects to the scooter over Bluetooth, no wires

<p>
  <img src="docs/screen-warning.png" width="32%" alt="Warning speed">
  <img src="docs/screen-stats.png" width="32%" alt="Ride stats">
  <img src="docs/screen-arc-cyan.png" width="32%" alt="Arc gauge in cyan">
</p>
<p>
  <img src="docs/screen-moto.png" width="32%" alt="Moto theme">
  <img src="docs/screen-racing.png" width="32%" alt="Racing theme">
  <img src="docs/screen-racing-start.png" width="32%" alt="Racing start lights at power-on">
</p>

## What you need

| Part | Notes | Price |
|---|---|---|
| **ESP32-2432S028R** "Cheap Yellow Display" | 2.8" touch screen. Both versions work: **one micro-USB port**, or **two ports** (micro-USB + USB-C). Count the ports; the installer asks which one you have. | ~150 kr |
| USB data cable | Micro-USB (or USB-C on two-port boards). Many phone-charging cables only carry power and won't work for installing. | |
| Small USB power bank | Powers the screen on the handlebar. | |
| A mount | Any phone or handlebar mount that holds a 2.8" board. | |
| A computer with Chrome or Edge | Only for installing. Windows, Mac, Linux or ChromeOS. | |

## Install

1. Open **[officialtilteddev.github.io/TORQ](https://officialtilteddev.github.io/TORQ/)** in **Chrome** or **Edge** on a computer.
2. Plug the screen into the computer with the USB data cable.
3. Choose your board, **One USB port** or **Two USB ports**.
4. Click **Install TORQ** and choose the port called *USB Serial*, *CH340* or *wchusbserial*.
5. Click **Install** and wait about a minute. The screen restarts with the TORQ intro.

Installing uses Web Serial, which phones, Safari and Firefox don't support. Once TORQ is
installed, the screen doesn't need a computer.

## Updating

Download the update file for your board. These links always give the newest version:

| Your board | Update file |
|---|---|
| One USB port (micro-USB) | **[torq-latest.bin](https://officialtilteddev.github.io/TORQ/firmware/torq-latest.bin)** |
| Two USB ports (micro-USB + USB-C) | **[torq-latest-2usb.bin](https://officialtilteddev.github.io/TORQ/firmware/torq-latest-2usb.bin)** |

Older versions and the files with version numbers are in the [`firmware`](firmware/) folder.
Then pick one way:

- **Over Wi-Fi, from a phone.** Hold the screen for 1 second to open settings and tap **UPDATE**.
  Join the Wi-Fi network it shows (name and password are on the screen), open **192.168.4.1**
  in the browser and choose the file. Works on iPhone and Android, no app needed.
- **From an SD card.** Copy the file to the top folder of the card, put it in the screen and
  switch on. It installs by itself and renames the file to `.done`, so it only installs once.
- **With a cable.** Use the installer on the website again. When it asks to erase the device,
  choose **No** to keep your odometer and settings.

Your settings, saved scooter and odometer are kept. If an update fails, the old version keeps running.

> Coming from a version before **0.11**? Install once with a cable. 0.11 changed how the
> memory is split up to make room for updates; after that, Wi-Fi and SD card updates work.

## SD card

Optional. A microSD card (FAT32, up to 32 GB) in the slot on the back of the screen adds:

- **Ride logs.** Every ride is saved as a CSV file in a `rides` folder, one row a second:
  time, speed, battery voltage and %, trip, odometer and motor power. Opens in Excel or
  Google Sheets. A ride ends after 5 minutes standing still. About 50 KB per hour of riding.
- **Updates from the card**, as above.

The card's status is shown on the **UPDATE** screen. Without a card everything works as before.

## Phone app

No screen yet? **[TORQ Ride](https://officialtilteddev.github.io/TORQ/app/)** runs the same dashboard
in your phone's browser and connects to the G2 over Bluetooth. Nothing to buy or install.

| Phone | Use |
|---|---|
| Android | **Chrome** |
| iPhone | The free **Bluefy** browser from the App Store (Safari can't use Bluetooth from a web page) |

1. Fully close any other app connected to the scooter and switch the scooter on.
2. Open the link, tap **Connect scooter** and pick your scooter.
3. Tap the dashboard to switch between needle, digital and arc. The gear button opens settings.

It works in portrait and landscape, keeps the screen on while you ride, and can be added to the
home screen like an app. The phone keeps its own trip and odometer.

## First ride

1. Mount the screen and power it from the USB power bank.
2. **Fully close any other app connected to the scooter** on your phone (swipe it away). The G2 accepts only one
   Bluetooth connection at a time.
3. Switch the scooter on. TORQ plays its intro, searches for the scooter and shows **LIVE** in the
   top corner when it's connected, usually within a few seconds.
4. Check the speed against the stock display on a short ride.

## Controls

| Action | What it does |
|---|---|
| Tap the screen | Switch between the speed page and the ride stats page |
| Hold the screen for 1 second | Open settings |
| In settings: tap a row | Change that setting |
| In settings: tap **DONE** | Back to the speed page |
| Tap **BOOT** (button on the back) | Next page: speed → stats → settings |
| Hold **BOOT** for 2 seconds | Reset the trip, ride time and top speed |
| Tap the screen or press **BOOT** during the intro | Skip the intro |
| Hold **BOOT** for 6 seconds | Opens *Relay / Learn*, a tool for developers. Hold **BOOT** for 3 seconds to go back. |

## Settings

<img src="docs/screen-settings.png" width="48%" align="right" alt="Settings page">

| Setting | Choices |
|---|---|
| Speedometer | Digital, Needle, Arc, Moto, Racing |
| Gauge max | 30, 40, 50, 60, 80 km/h |
| Warning | Off, 20, 25, 30, 35, 40 km/h |
| Colour | Red, Orange, Lime, Cyan, Purple, White, Silver |
| Units | km/h, mph |
| Brightness | 25, 50, 75, 100 % |
| Screen | Normal, Inverted, Swap R/B, Inv + swap. Fixes wrong colours on some boards. The screen restarts after each change. |
| Scooter | Shows the scooter TORQ has remembered: it saves the first G2 it gets data from and only connects to that one after. Tap it to open the **Bluetooth check**. |
| **UPDATE** (top of the page) | Update over Wi-Fi, see [Updating](#updating). |

The default warning speed is 25 km/h. Every choice is saved right away and kept after power-off.
You can try all the settings in the demo on the
[website](https://officialtilteddev.github.io/TORQ/) before installing.

<br clear="right">

## What the screen shows

**Top bar:** battery cells and percentage, battery voltage, the headlight symbol when the light is
on, and a status tag:

| Tag | Meaning |
|---|---|
| **LIVE** | Connected and receiving data from the scooter |
| **SEARCH** | Looking for the scooter. Close other apps connected to it and switch the scooter on. |
| **NO DATA** | Connected, but no data has arrived for a moment |

**Right edge:** the motor power bar. **Bottom:** trip distance, odometer and ride time.

## Which scooters work

| Scooter | Status |
|---|---|
| **Kukirin G2** with Bluetooth | Works out of the box over Bluetooth |
| Kukirin G2 Master 2025, Version C (controller `C-LENZOD52V25A-FM-G2-Master`) | Supported through a wired connection. Needs soldering and a custom build. |
| G2 Pro, G2 Max, older G2 Master, G2 without Bluetooth | Not supported yet |

A quick test: if your scooter connects to a phone over Bluetooth, TORQ should work with it. If you
have a model that isn't supported yet, get in touch through the website.

## Troubleshooting

<details>
<summary><b>The port doesn't show up when installing</b></summary>

- Try another USB cable. Many cables only charge.
- On Windows, install the [CH340 driver](https://www.wch-ic.com/downloads/CH341SER_EXE.html) and reload the page.
- Try another USB port on the computer.
</details>

<details>
<summary><b>The installer is stuck on "Connecting"</b></summary>

Hold the **BOOT** button on the back of the screen while you click Install, and let go when
installing starts.
</details>

<details>
<summary><b>TORQ says SEARCH and never connects</b></summary>

- Fully close any other app connected to the scooter. The scooter only accepts one connection.
- Switch the scooter off and on again.
- Keep the screen within a couple of metres of the scooter while it searches.
- Open **Settings → SCOOTER** for the Bluetooth check. It shows whether TORQ is connected, which
  scooter it has saved, and every Bluetooth device it can see, strongest first. A device marked
  **G2** has the scooter's data service. If your scooter isn't marked, or a different one is saved,
  tap **FORGET SCOOTER** (twice). A photo of this screen is the best thing to send when asking for help.
</details>

<details>
<summary><b>The touch screen reacts in the wrong place</b></summary>

Some boards have the touch panel mounted differently. Everything except changing settings also
works with the BOOT button. Please report your board through the website so it can be supported.
</details>

<details>
<summary><b>The colours look wrong or the screen stays white</b></summary>

- **Colours wrong** (for example red shows as blue, or everything looks like a negative): hold the
  screen for 1 second to open settings and tap **SCREEN** until the colours look right. The screen
  restarts after each change and remembers your choice.
- **Screen stays white or black:** you probably installed the version for the other board. Count
  the USB ports on your board and install again with the matching choice.
</details>

<details>
<summary><b>The speed doesn't match the stock display</b></summary>

TORQ shows the speed value the scooter reports, so the two should match. If they don't, please
report it with your scooter model.
</details>

## Safety and privacy

- **TORQ only listens to the scooter.** It reads the data the G2 already sends to the Kukirin
  app and never sends commands. It can't change settings, the speed limit or anything else on
  the scooter.
- **The scooter's Bluetooth data is not authenticated.** The G2 uses no pairing, bonding or
  signing, so anything nearby can read it, and nothing proves a packet really came from your
  scooter. That's fine for a display, and it's why TORQ only uses it to show information. If you
  build on TORQ, don't use this data to trigger anything that matters for security, such as
  alarms, locking, unlocking or anti-theft.
- **Nothing leaves the screen.** TORQ has no internet connection and collects no data.
- Mount the screen securely and keep your eyes on the road. Don't change settings while riding.
- TORQ shows the speed your scooter reports. Follow the speed limits where you ride.

## Help and feedback

- **Community and quick help:** join the [TORQ Discord](https://discord.gg/gwgTDgt5Qh). Install and connection help,
  builds, ride clips and news about updates.
- **Questions, problems or a scooter that isn't supported:** use the contact form on the
  [website](https://officialtilteddev.github.io/TORQ/#contact).
- **Bugs:** open an [issue](https://github.com/OfficialTiltedDEV/TORQ/issues) with your scooter
  model, what you did and what happened. A photo of the screen helps.

## Credits and licence

TORQ is licensed under **GPL-3.0**, see [LICENSE](LICENSE).

Built with [LovyanGFX](https://github.com/lovyan03/LovyanGFX) and the ESP32 Arduino core.
The browser installer is [ESP Web Tools](https://esphome.github.io/esp-web-tools/) (Apache 2.0).

TORQ is an independent hobby project. It isn't made, approved or supported by Kukirin.
Use at your own risk.
