# TORQ

A free dash for the Kukirin G2 electric scooter, on a 150 kr touch screen.
**[Try it live and install it](https://officialtilteddev.github.io/TORQ/)**

![The seven looks of TORQ 2.0](news/img/2.2.0-looks.webp)

**TORQ 2.0** (beta) is a new system with seven looks: Flood, Drive, X-ray, Blocks, Halo, Arcade and TV.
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

TORQ 0.16 and TORQ 2.0 have their own version numbers: `TORQ_VERSION` in `src/config.h` and `TORQ2_VERSION` in `src/os2/os.h`.

1. Change the version number, then build: `pio run -e cyd -e cyd2usb -e silverstar -e silverstar2usb -e ssmodern -e ssmodern2usb`
   for 0.16, or `pio run -e torq2 -e torq2_2usb -e torq2_silverstar -e torq2_silverstar2usb` for 2.0.
2. Run `python3 tools/release16.py` or `python3 tools/release2.py`. It makes the install files and their manifests and checks them.
3. Change the version shown in `index.html` and `silverstar/index.html`, and write a News entry.
4. Upload the changed files. Everyone who clicks Install gets the new version.

## Credits

The installer is ESP Web Tools 10.5.2 (Apache 2.0, licence in `vendor/esp-web-tools/LICENSE`).
