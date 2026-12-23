# TORQ

A free dash for the Kukirin G2 electric scooter, on a 150 kr touch screen.
**[Try it live and install it](https://officialtilteddev.github.io/TORQ/)**

![The six looks of TORQ 2.0](news/img/2.0.0-six.webp)

**TORQ 2.0** (beta) is a new system with six looks: Flood, Drive, X-ray, Blocks, Halo and Arcade.
TORQ 0.16, the version before, is still in the installer. See [what's new](https://officialtilteddev.github.io/TORQ/news/).

# The website

This repository is the public website, ready for GitHub Pages: the page, the one-click
installer, the firmware and the videos.

## Put it online (GitHub Pages, free)

1. Sign in at github.com and create a new **public** repository, for example `torq`.
2. Click **uploading an existing file** and drag in **everything inside this folder**
   (`index.html`, `firmware`, `vendor`, `videos`, `favicon.svg`, `og.png`, `.nojekyll`).
   Commit.
3. Open **Settings → Pages**. Under *Build and deployment* pick **Deploy from a branch**,
   branch **main**, folder **/ (root)**, and save.
4. After a minute the site is live at `https://<your-username>.github.io/torq/`.

The installer only works on https pages, which GitHub Pages gives you automatically.

## Connect the contact form (Formspree, free)

1. Create a free account at formspree.io and add a new form. It emails every message to you.
2. Copy the form's ID (the part after `/f/`, for example `xqkrabcd`).
3. In `index.html`, search for `YOUR_FORM_ID` and replace it with your ID. Upload the file again.

Until then the form politely says it isn't connected yet.

## Release a new firmware version

1. Change `TORQ_VERSION` in `src/config.h`, then build with `pio run`.
2. Make the single install file (run from the project folder):

       python3 ~/.platformio/packages/tool-esptoolpy/esptool.py --chip esp32 merge_bin \
         -o site/firmware/torq-<version>.bin --flash_mode dio --flash_freq 40m --flash_size 4MB \
         0x1000 .pio/build/cyd/bootloader.bin 0x8000 .pio/build/cyd/partitions.bin \
         0xe000 ~/.platformio/packages/framework-arduinoespressif32/tools/partitions/boot_app0.bin \
         0x10000 .pio/build/cyd/firmware.bin

3. Update `version` and `path` in `firmware/manifest.json`, and the version shown in `index.html`.
4. Upload the changed files. Everyone who clicks Install gets the new version.

TORQ 2.0 has its own version number (`TORQ2_VERSION` in `src/os2/os.h`). Build `torq2`, `torq2_2usb`,
`torq2_silverstar` and `torq2_silverstar2usb`, then run `python3 tools/release2.py`: it makes the four install
files and their manifests and checks them.

## Credits

The installer is ESP Web Tools 10.5.2 (Apache 2.0, licence in `vendor/esp-web-tools/LICENSE`).
