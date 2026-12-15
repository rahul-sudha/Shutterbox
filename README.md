# ShutterBox MK-II

A Bluetooth remote for Sony Alpha cameras that runs in your browser. No app to install: open the page, press **CONNECT**, pick your camera.

Built around a Sony a6400, styled like a small piece of hardware: latching keys, slide switches and a dot-matrix display.

**Use it:** [rahul-sudha.github.io/Shutterbox](https://rahul-sudha.github.io/Shutterbox/)

<p align="center">
  <img src="docs/mockup.webp" alt="ShutterBox running on an iPhone, connected to an a6400 with 12 shots taken" width="100%">
  <br><sub>Mockup by <a href="https://mockuuups.studio">Mockuuups Studio</a></sub>
</p>

## What it does

<p align="center">
  <img src="docs/chrome.webp" alt="ShutterBox in Chrome on a Mac, before connecting a camera" width="100%">
</p>

| Mode | What happens |
|---|---|
| **SINGLE** | Tap SHOOT for one photo. Hold SHOOT for a burst (speed follows the camera's drive mode). |
| **TIMER** | A delay, then 1 to 99 shots with a gap between them. |
| **BULB** | SHOOT opens the shutter, SHOOT again closes it. Optional auto-close. |
| **LAPSE** | Timelapse: interval, number of shots and a start delay. |

Also: **AF** (hold to focus), **RECORD** (video start/stop), **T / W** (zoom, or manual focus when the switch is on focus), **C1** (the camera's C1 function), a **lock** switch, and a **MENU** on the display.

### Editing values
In TIMER, BULB and LAPSE: **SET** moves between values, **+ / −** change them, hold **CLEAR** for one second to reset.

### Menu
Press **MENU**. **+ / −** move, **SET** changes the selected setting, hold **CLEAR** to reset it, **MENU** to leave.

Sound · Brightness · Motion (reduce blinking and scrolling) · Theme (green, amber, ice, LCD) · Keep awake · AF on shoot · Forget camera · About

### Keyboard (desktop)
Space shoot · 1–4 modes · S set · + / − adjust · Backspace (hold) clear · F focus · R record · T / W · C C1 · M menu

## Browser support

Web Bluetooth is needed.

| Device | Browser |
|---|---|
| Mac, Windows, ChromeOS, Linux | Chrome or Edge |
| Android | Chrome |
| iPhone / iPad | Bluefy, free on the App Store. Safari does not support Web Bluetooth. |

## Camera setup

On the camera (a6400 menu names; other Alpha bodies are similar):

1. **Network → Bluetooth Settings → Bluetooth Function: On**
2. **Network → Bluetooth Rmt Ctrl: On**
3. Press **CONNECT** in ShutterBox and choose the camera (it shows as `ILCE-xxxx`). Confirm pairing on the camera if asked.

After the first time, CONNECT reconnects without the picker in browsers that remember devices (Chrome).

## Good to know

- **Keep the screen on.** iOS pauses web pages when the phone locks, which stops timers and timelapses. *Keep awake* in the menu holds the screen on while a camera is connected.
- **Zoom** needs a power-zoom lens (or the camera's digital zoom). **Manual focus** from T / W needs the camera in MF.
- **Burst** speed and shot count come from the camera's drive mode. The app cannot read them.
- The camera only reports focus, shutter and record state over Bluetooth, so battery, shots left and settings are not shown.
- Zoom and manual-focus commands come from community research and may be reversed on some bodies. They are easy to swap in `app.js` (`CMD`).

## Files

```
index.html     the remote
styles.css     all styling
app.js         Bluetooth, keys, display and menu
assets/        fonts, textures, logo and third-party licences
```

No build step and no dependencies. Serve the folder over HTTPS (Web Bluetooth requires it) or open it from `localhost`.

## Credits

- **Handjet** by Rosetta and **Sofia Sans Condensed** by Lettersoup, SIL Open Font License 1.1
- **Material Symbols** by Google, Apache 2.0
- **Lucide** icons, ISC
- Textures **Solid** (Hendrik Lammers) and **Light Aluminum** (Atle Mo) from Subtle Patterns via Transparent Textures, CC BY-SA 3.0
- Key styling inspired by Teenage Engineering's EP-133 K.O. II
- Phone mockup photo by [Mockuuups Studio](https://mockuuups.studio), free personal licence. `docs/mockup.webp` is not covered by the MIT licence.
- Sony Bluetooth remote protocol documented by Greg Leeds and the [freemote](https://github.com/coral/freemote) project

Full licence texts are in `assets/licenses/`.

## Licence

MIT © 2026 Rahul Sudhakaran. See `LICENSE`.

Not affiliated with or endorsed by Sony. Sony and Alpha are trademarks of Sony Group Corporation.
