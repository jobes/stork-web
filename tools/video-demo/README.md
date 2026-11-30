# STORK hero recording kit

This local production kit uses the real Linux app and the existing Cannelloni
mock server. It does not modify either repository, normal STORK preferences,
or personal flight records. Generated files live in the ignored `runtime/`
directory, outside public website assets. Nothing is published automatically.

## Prepare a fresh take

`preset.json` contains the saved visual settings, widget positions, theme and
language. New `prepare` sessions apply it automatically. It excludes pilot and
aircraft identities, connection details, device IDs and navigation routes; those
continue to come from the isolated demo setup.

After adjusting the demo UI, save its new appearance without restarting it:

```bash
python3 -B tools/video-demo/demo.py save-preset
```

Pass `--session PATH` to save another session. Restarting the same session
already retains its preferences; this preset also preserves the appearance
when preparing a new session. The preset is sized for 360 × 640 content.

From `/home/vjoba/Develop/stork-web`:

```bash
python3 -B tools/video-demo/demo.py prepare
python3 -B tools/video-demo/verify.py
```

Each preparation creates a new directory and fresh UTC timestamps. Keep the
same session for both processes. Do not prepare another session between their
launches. To pin a session, pass its absolute directory using `--session`.
Close the previous demo app before preparing another take.

Data includes 10 minutes of **stationary GPS fixes at Prievidza LZPE**, near
its asphalt RWY 22L northeastern end: 48.76925 N, 18.59128 E, 260 m MSL.
The 5 Hz position, altitude and NED velocities remain constant; ground speed
is exactly zero. Engine, fuel, IAS and VHF radio publishers and the radio action handler are disabled
in this local wrapper so their instruments do not occupy the map. The selected demo aircraft does not broadcast its
position publicly.

The recording adapter provides real sensors_plus-format accelerometer and
magnetometer events at 10 Hz. Flat-device gravity and a synthetic magnetic
field produce **220°** through STORK's own compass calculation. These channels
exist only in the demo process; they do not configure real sensors or encode
heading as fictitious GPS movement. The local mock wrapper disables all IAS, engine, fuel and radio output.
Its config validator permits zero in the inactive IAS section, which is not
used to publish data.
It leaves the mock repository unchanged.

The Linux build used for this recording includes a companion STORK fix in
`telemetry_provider.dart` and `cannelloni_service_io.dart`: stationary DroneCAN
fixes preserve device-compass orientation, while GPS track supplies orientation
in flight. Compass updates no longer pass through phone-GPS source suppression.
Raw compass samples refresh heading expiry even when their numeric value stays
constant; Riverpod value equality must not suppress that heartbeat. Regression
tests cover source priority, repeated identical headings and expiry after sensor
silence. This is a real
source change in STORK, separate from the recording-only native adapter.

The authored demo route uses points near Novaky and Partizanske. Positions are
for visual demonstration, not an operational departure procedure. Runway
reference: [LPS VFR manual](https://gis.lps.sk/pdf/VFRM_SR_LZPE_SK.pdf).
The mock replays after 10 minutes; timestamps restart at that boundary but the
stationary position remains identical. Prepare fresh timestamps before a take.

The default route is empty so route creation can appear in the video. For
rehearsal with both waypoints already entered (navigation inactive):

```bash
python3 -B tools/video-demo/demo.py prepare --preset-route
```

The kit uses the mock server's current working code, including its IAS publisher;
it does not replace that code with an older committed version. Python 3.12+
(for `typing.override`), PyYAML and zeroconf are required. The existing Linux
bundle must have its adjacent `lib` and `data` directories and a working Vulkan
renderer. Override paths with `prepare --mock PATH --app PATH --stork-source PATH` when
needed; compiling the adapter requires that source checkout's Linux Flutter headers.

## Start the recording environment

Build the separate recording bundle once (and again after changes to STORK):

```bash
python3 -B tools/video-demo/build_recording.py
```

It runs fixture tests and builds `recording_main.dart` to the separate
`stork/build/recording/` directory. It uses a private Flutter configuration in
this kit's ignored runtime directory, without changing global Flutter settings
or replacing the normal `stork/build/linux/` bundle.

The recording entrypoint uses scoped, recording-only network fixtures in the
isolated demo profile. Those fixtures do not establish actual external-service
conditions. The ordinary app and its normal profile are not edited.

In terminal 1:

```bash
python3 -B tools/video-demo/demo.py mock
```

In terminal 2:

```bash
python3 -B tools/video-demo/demo.py app
```

The app launcher automatically compiles a small recording-only GTK adapter
(`window.c`, `control.c`, `sensors.c`, `record.c`) using `cc` and `pkg-config gtk+-3.0`. It is loaded into this demo
process only via `LD_PRELOAD`. It requests a fixed **360 × 640 logical** content
area, **1× GTK scale** (360 × 640 physical pixels), and no title bar or window
decorations. Text uses normal logical sizing (`GDK_DPI_SCALE=1`). STORK's source
and binary, the desktop scaling settings and other apps are untouched.
The demo uses X11/XWayland (`GDK_BACKEND=x11`) so its GTK scale can be set
independently of the Wayland output scale. An accessible X display is required.

Left-clicks show a light blue ring for 450 ms in a separate transparent 80 × 80
popup above the app. Its input region is empty, pass-through is enabled, and it
cannot take focus. It adds no widgets to the Flutter view. This avoids both the
input interference from GtkOverlay and Flutter painting over a parent draw hook.
The integrated recorder captures the main STORK window's backing surface and
composites the live pulse with the **same Cairo drawing function** used by this
popup. It does not capture the desktop, other windows or the mouse pointer. This
avoids the missing-popup problem in main-window recorders on Wayland. External
recorders must capture the composed screen region if their footage should also
include the separate native popup.
The light blue outline is opaque for the first 75% of the animation, with a 38%
fill and a dark outer stroke; it fades out during the final quarter.

After the first mapped content allocation, actual dimensions and scale are
written to `output/window-geometry.json` inside the session. Check
`matches_request: true` before recording. The compositor may override requested
geometry; the report detects that instead of assuming success. The report
describes GTK content buffer pixels; recorder output must also be verified,
especially on fractionally scaled displays. Close the borderless app with
Alt+F4 or Ctrl+C in its launching terminal. Normal STORK launches retain the
original window size and decorations.

The mock listens on UDP port 20101 and advertises itself via mDNS. STORK
requires discovery even for a preselected address, so the demo profile enables
auto-selection and seeds the advertised service identity and local network IP.
No vcan or external Cannelloni daemon is needed. Port 20101 is separate from the normal mock's
20001; use `prepare --port NUMBER` if occupied. Both app and mock run on the same host; allow local mDNS discovery.
The endpoint is reachable locally as well as through the advertised host IP. UDP verification uses a temporary port and stops its own server.

The app receives isolated XDG data, config and cache directories, a dedicated
documents directory for the black box database, and a dedicated working
directory. The profile uses English, dark mode, km/h, metres and a fictional
aircraft named `STORK Demo`, with live position sharing disabled. External
traffic feeds and the GDL90 listener are disabled to keep this take predictable.
Forecasts and basemap data remain real network data; they are not fabricated.

## Before pressing Record

1. Confirm that the actual app loads these preferences, shows a fixed position
   near 48.76925 N / 18.59128 E, and receives 0 km/h GPS speed with heading 220°; no IAS is transmitted. The data/UDP
   check does not establish that the graphical app renders correctly.
2. Verify `output/window-geometry.json` reports 360 × 640 logical pixels,
   scale 1, 360 × 640 buffer pixels and `matches_request: true`. Use the integrated recorder below, or capture the
   composed screen region including the indicator popup with an external recorder. Confirm the recorder
   produces 360 × 640 with no additional scaling.
   Exclude terminal windows, mouse pointer when idle, and notifications.
3. Warm the map cache by viewing the complete area and the final Follow view.
   Open route forecasts and wait for real forecast data to load. A fresh session
   has a fresh cache, so repeat this warm-up after preparing a new one.
4. Place the desired flight widgets and check that they do not cover controls.
   This kit keeps the app's default widget layout; adjust through the real UI.
5. For route creation, use the waypoint coordinates in `session.json`; use the
   existing point menu in STORK. Do not assume GPX route import is available.
   For a complete rehearsal use `--preset-route`, then a fresh empty-route take.
6. Start the take only after caches and instruments have settled. The position stays fixed while the GPS timestamps advance.
   Allow enough time for map loading and compass startup before recording.

## Local automated UI control

Start the demo with `demo.py app`, then run commands from the website root:

```bash
python3 -B tools/video-demo/control.py info
python3 -B tools/video-demo/control.py click 40 40
python3 -B tools/video-demo/control.py key Escape
python3 -B tools/video-demo/control.py drag 180 350 230 400 --duration 0.8
python3 -B tools/video-demo/control.py shot check.png
```

Coordinates are relative to the **360 × 640 app content**, independent of the
window's screen position. They must be in bounds. The channel targets Flutter's
existing GtkEventBox inside this demo process; it does not inject global desktop
input or reparent Flutter. Automated presses also trigger the same click ring.
Keyboard input uses GTK's event pipeline and the app's current focused field:

```bash
python3 -B tools/video-demo/control.py click 95 40
python3 -B tools/video-demo/control.py type Brno
python3 -B tools/video-demo/control.py key Escape
```

`click`, `drag`, `key`, `type`, screenshots and timed JSON sequences are
implemented. ASCII search text and Escape were checked in the real app; more
complex text input and shortcut combinations require their own verification.
The controller uses a per-launch local Unix socket with permissions 0600 and
no network listener. It reads `output/control.json` in the selected session;
pass `--session PATH` before the command to control a pinned session.

For a repeatable rehearsal, start with the map visible and all menus closed:

```bash
python3 -B tools/video-demo/control.py replay tools/video-demo/ui-rehearsal.json
```

This opens the menu, closes it by clicking outside the drawer, searches for
Brno, returns to the map with Escape, pans and pans back. The pointer is parked
away from toolbar controls after clicks to avoid hover tooltips.
It saves five PNGs in the session's `output/` directory. It does not create a
route or start video capture. Search can depend on cached/online results.
Inspect screenshots when the app changes; fixed coordinates depend on this UI
layout. Checkpoint screenshots omit the separate click indicator. The integrated video
recorder explicitly paints that same live pulse into captured frames.

## Timed 30-second hero scenario

Start with the saved 360 × 640 preset, the map visible in **north-up overview at
zoom 8**, no menus open, and an empty route. The stationary Prievidza GPS and
220° compass must already be active. Warm map and forecast data first; leave the
window position fixed. The hero preflight refuses a nonempty route, a different viewport, changed
zoom/tilt/UI scale or unlocked widgets. The current UI scale is 80%; toolbar
button centers remain unchanged at this size. The visual start state must also be checked.

```bash
python3 -B tools/video-demo/control.py replay tools/video-demo/hero-scenario.json
```

The JSON uses absolute timestamps from one monotonic clock, preventing per-step
delays from accumulating. A dry run saves eight checkpoint images and actual
step times in the session's `output/hero-timing.json`. It does not start a video
recorder. Fixed click coordinates were selected from this exact layout:

| Time      | Action                                                    | Click coordinates |
| --------- | --------------------------------------------------------- | ----------------- |
| 0–2.5 s   | Hold on Prievidza with the aircraft ready for departure.  | —                 |
| 2.5 s     | Select Novaky on the map.                                 | 151, 352          |
| 3.6 s     | Navigate to the selected point.                           | 145, 599          |
| 6.4 s     | Select Partizanske on the map.                            | 98, 401           |
| 7.5 s     | Add the selected point to navigation.                     | 143, 599          |
| 9.8 s     | Open the main menu.                                       | 40, 40            |
| 10.7 s    | Open Route.                                               | 117, 193          |
| 12–14 s   | Hold on route duration, ETA and destination wind.         | —                 |
| 14 s      | Open the Novaky waypoint forecast.                        | 147, 444          |
| 14–20.5 s | Hold on wind, gusts, components and temperature.          | —                 |
| 20.5 s    | Close the forecast.                                       | 296, 68           |
| 21.2 s    | Return to the map.                                        | 28, 28            |
| 23 s      | Final input: switch to Follow.                            | 320, 40           |
| 23–26 s   | Allow the camera rotation and pitch transition to settle. | —                 |
| 26–30 s   | Hold the final Follow view, with no further input.        | —                 |

Both points are selected through STORK's own place features and point menus.
Weather remains real Open-Meteo data. The aircraft never moves; ground speed
stays zero, compass heading stays 220°, and final Follow uses saved zoom 12 and
pitch 60°. This is a visual demo route, not a validated flight plan.

After a **completed** hero take ending on the Follow map, reset it with:

```bash
python3 -B tools/video-demo/control.py replay tools/video-demo/hero-reset.json
```

That returns to north-up overview, opens Route, clears the two demo waypoints
with confirmation, and returns to the empty map. It preserves widget positions
and saved camera settings. Do not run the reset blindly from an interrupted
sequence or an arbitrary page: inspect and restore the expected screen first.

The intended website playback is once, then a persistent final Follow frame.
The homepage integration lives in `src/components/HeroDemo.astro`; recordings are
reviewed and copied into public assets separately.

## Integrated recording

Start `demo.py app` to load the native recording adapter. FFmpeg and ffprobe
must be available on PATH. No desktop capture permission is needed: this exports
only this process's 360 × 640 backing surface, plus its identical live click
pulse. Output is silent H.264 MP4, 30 fps, yuv420p, CRF 18 and fast-start layout.
The window must remain mapped and its size must remain 360 × 640 at 1× scale.

For an eight-second technical test from the map with menus closed:

```bash
python3 -B tools/video-demo/record.py --test-clicks
```

The test opens the main menu at one second and closes it at three seconds.
It writes a uniquely named MP4 and frame-count statistics to the session's
`output/` directory, then verifies dimensions, frame rate, decoded frame count
and absence of audio with ffprobe. This test does not add route points.

When the timed hero scenario is ready, record it with:

```bash
python3 -B tools/video-demo/record.py --scenario tools/video-demo/hero-scenario.json
```

The scene clock uses the recorder's monotonic start timestamp. The encoder gets
exactly 30 frames per second; renderer stalls hold the preceding frame and are
counted in the `.mp4.json` statistics. The recorder does not overwrite existing
files. `--name NAME.mp4` and `--seconds NUMBER` control output name and duration.
Ctrl+C stops capture. Review the video and its click pulses before publishing.

## Export

Keep an original high-quality recording. For a portrait 9:16 source:

```bash
ffmpeg -i recording.mkv -vf "fps=30,scale=360:640:force_original_aspect_ratio=decrease:force_divisible_by=2" -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -an -movflags +faststart hero.mp4
```

The scale preserves the source aspect ratio; capture at 9:16 to obtain exactly
360 × 640. Check small map labels after encoding and lower CRF if necessary.
File size depends on map movement; measure the actual export rather than
assuming a fixed size. Export a matching final-frame still as well.

The homepage now uses approved recordings at `public/assets/video/hero-{dark,light}.mp4`
with matching AVIF/WebP first-frame posters. `HeroDemo.astro` loads the selected
theme in the background, plays once inline and muted, and retains the last frame.
It offers pause/replay controls and disables autoplay for reduced-motion preferences.
The kit does not copy or publish new takes automatically.

## App overview still images

The homepage uses `HeroDemo`. The `/app/` overview has a compact, text-led
introduction and uses stills in `public/assets/app/` within its feature sections. `route-{light,dark}.webp` and
`weather-{light,dark}.webp` are frames extracted at 9 s and 17 s from the
existing public hero recordings. They show a demonstration route, simulated
position and historical example forecast, not current flight information.

`widgets-{light,dark}.webp` are WebP copies of STORK's
`test/visual/goldens/map_widgets_phone_portrait_en_{light,dark}.png` at the
reviewed application snapshot `46f49e4`. These are actual rendered application
widgets using test telemetry. The app overview presents SVG viewBox excerpts
of the original screenshots; the engine figure arranges oil, cylinder/fuel and
RPM excerpts together. It does not invent instrument readings or controls.

These images were inspected for personal data before inclusion. They contain
no profile identities, account credentials or private flight records. Captions
distinguish the recorded app, sample telemetry and schematic illustrations.
Keep those distinctions when replacing the images. The logbook diagram is an explanatory illustration rather than an application
screenshot.

The complete cockpit overview uses `overview-{dark,light}.webp`, converted
from the user-reviewed `app-overview-{dark,light}-20261129.png` captures in
session `20261129T091200363489Z`. The app content was 540 × 864 at scale 1,
using an isolated portrait profile and the full mock's stationary GPS, engine,
fuel and radio data. These are distinct static views for `/app/`; the homepage
video is unchanged. The light capture includes a reported radio error, while
the dark capture shows the radio's status at that earlier instant. Both are
unaltered application captures, with a caption identifying simulated data.

Traffic uses `traffic-{dark,light}.webp`, converted without cropping from
`traffic-20261129-02.png` and `traffic-light-20261129.png` in the same isolated
session. Both 540 × 864 captures show two traffic targets near Boleráz–Štefan
Banič (LZTR) and Trnava, with no displayed aircraft identifiers or personal
profile information. The captures are from different instants; target positions
differ between themes. The caption identifies recorded traffic rather than
current positions. These replace the former traffic schematic on `/app/`.

The engine section now uses one continuous SVG viewBox (`0 656 380 208`)
from `overview-{dark,light}.webp`, preserving the captured engine layout and
readings instead of assembling separate warning-state widgets. The cockpit
customization section compares the existing route capture with the connected
cockpit overview. Both switch with the website theme and retain their original
proportions. The app overview's compact logbook workflow remains explicitly
labelled as a schematic. A separate documentation flight-record capture is
available in the review below.

## Documentation screenshot review — 30 November 2026

The [review gallery](../docs-screenshots/index.html) and
[capture inventory](../docs-screenshots/manifest.json) cover all 26 documentation
`SCREENSHOT[...]` placeholders. There are 32 pairs (64 images) in
`public/assets/docs/`, named `<scene>-light` and `<scene>-dark` with WebP
or SVG extensions.
Original captures are 540 × 864. WebP images were exported losslessly, with
pixel equality checked against the original PNGs. The system-status warning
SVGs expose only the relevant dialog viewport. No controls, labels or readings
were redrawn. The gallery links each scene to its matching placeholder.

The inventory records 19 complete, four partial and three blocked placeholders.
Partial coverage concerns airspace activity/source/validity, QNH controls with
only a GPS altitude source, the right-hand node-table columns, and a separately
distinguishable projected traffic position. A completed offline download, a
populated DroneCAN parameter editor and a firmware transfer were unavailable
in this demo. These counts describe the original capture briefs; the final
integration decisions are recorded below.

Captures use isolated Linux recording profiles. The six user-arranged map
widgets retain their approved positions. Additional engine and radio widgets
occupy the unused lower area in the equipment scenes. GPS, engine and radio
values are synthetic; the `DEMO01` GDL90 target is sent only to localhost.
The flight-record screen renders a seeded synthetic record and public practice
track, explicitly labelled on screen as a documentation fixture. OGN position
sharing remains disabled. Map, forecast and radar captures are recorded
examples, not current operational information.

The two themes were captured at different instants. Forecasts, radio status,
report age and incidental service errors can differ. The original PNGs,
isolated profiles, temporary capture helpers and local action logs remain in
`tools/video-demo/runtime/docs-20261130/`; the inventory identifies each source
PNG and the recording binary's SHA-256. The documentation uses the 19 complete
examples and the four partial examples, with captions limited to what each
capture shows. Images follow the website theme and open in an in-page preview
with an Enlarge control. The source URL remains as a no-JavaScript fallback. The three
uncaptured screenshot requests were removed; the written procedures remain.
The inventory preserves coverage of the original briefs and records each
integration decision and current source location. No screenshot placeholders
remain in the documentation.
