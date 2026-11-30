---
title: 'Set instrument limits'
description: 'Adjust speed and engine thresholds with slider handles or Precise settings, choose ranges and check that values are retained.'
order: 29
reviewedAt: '2026-11-29'
---

Use this procedure for flight-speed and engine thresholds in **Settings → Units and limits**. Select the intended aircraft first: limits and display ranges are saved per aircraft. Use the aircraft and engine documentation to choose values; this guide explains the controls without prescribing operating limits.

## Choose the aircraft, units and range

1. Open the map menu, tap the pilot and aircraft header, and select the aircraft you intend to configure.
2. Open **Settings → Units and limits**. Check the speed, temperature and oil-pressure units before entering any values.
3. Scroll to the instrument section you want to edit, such as flight speed, oil temperature, oil pressure, RPM, CHT, EGT or fuel. Check its heading and the units beside its values.
4. Where offered, use the maximum slider-range control below that instrument's slider to set the scale. Flight speed calls this **Maximum slider range**; RPM uses **Maximum RPM slider range**. Use the minus/plus buttons to adjust the range, or type a value into its number field and submit with the keyboard's enter/done action. Recheck the displayed value: the control clamps it to the range it accepts. Fuel uses a percentage scale.
5. Set the range before setting the thresholds. A range change can adjust or reset thresholds that no longer fit; reread all values afterwards. The top of the display scale is separate from an operating limit.

## Drag a threshold handle

1. Find the handle beside the threshold value you intend to change.
2. Drag horizontally: left decreases the value and right increases it. Check the displayed number as it moves.
3. A handle cannot cross its neighbouring threshold or leave the slider range. If handles touch, use **Precise settings** to identify each field unambiguously.
4. Release the handle and check the resulting values and coloured bands. Slider changes are applied as you drag; there is no separate Save button for the whole settings page.

## Enter exact values

1. Select **Precise settings** below the instrument's slider.
2. Check the dialog title and units. Edit the labelled fields, using the number of decimal places supported by that instrument.
3. Keep values within the current range and in their displayed order from low to high. Each value must be at least as high as the preceding one. Equal values are accepted by the editor, but can remove the width of a displayed band; use the limits appropriate to your aircraft.
4. Select **Save** in the dialog. Invalid numbers, out-of-range values or reversed ordering leave the dialog open with a field error. Correct the indicated field and select **Save** again.
5. Select **Cancel** if you want to discard this dialog's edits. Cancel does not undo earlier slider or range changes already applied on the settings page.

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-instrument-limits-page">
    <a class="docs-shot-light" href="/assets/docs/instrument-limits-page-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/instrument-limits-page-light.webp" alt="Units and limits page with STORK Demo aircraft context and the Oil Temperature threshold slider" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/instrument-limits-page-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/instrument-limits-page-dark.webp" alt="Units and limits page with STORK Demo aircraft context and the Oil Temperature threshold slider" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Oil-temperature slider for the synthetic STORK Demo aircraft. Example thresholds are not operating recommendations.</figcaption>
  </figure>
  <figure class="docs-screenshot" id="docs-instrument-limits-precise">
    <a class="docs-shot-light" href="/assets/docs/instrument-limits-precise-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/instrument-limits-precise-light.webp" alt="Oil Temperature precise settings dialog with ordered threshold fields, units, Save and Cancel" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/instrument-limits-precise-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/instrument-limits-precise-dark.webp" alt="Oil Temperature precise settings dialog with ordered threshold fields, units, Save and Cancel" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Exact threshold fields in degrees Celsius. Demonstration values.</figcaption>
  </figure>
  <figure class="docs-screenshot" id="docs-instrument-limits-validation">
    <a class="docs-shot-light" href="/assets/docs/instrument-limits-validation-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/instrument-limits-validation-light.webp" alt="Oil Temperature editor rejecting the example value 999 as outside the slider range" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/instrument-limits-validation-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/instrument-limits-validation-dark.webp" alt="Oil Temperature editor rejecting the example value 999 as outside the slider range" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Validation of an intentionally invalid sample value. The edit was cancelled.</figcaption>
  </figure>
</div>

## Understand the labels

The fields offered depend on the instrument. Flight speed and several engine readings can include **Inactive (Below minimum)**, **Critically low**, **Dangerously low**, **Dangerously high** and **Critically high**. The slider uses these boundaries to separate inactive, low-limit, operational and high-limit regions. Fuel and other instruments may expose fewer boundaries.

For flight speed, the inactive threshold also affects the distinction between ground and flight state used by [automatic flight recording](/docs/flight-recording/). Review that setting deliberately rather than moving it only to change the gauge appearance.

## Verify the saved configuration

1. Leave **Units and limits**, reopen it and confirm that the same aircraft is selected.
2. Open **Precise settings** again and compare the retained values and units with your intended settings. Check the maximum range too.
3. Return to the map and inspect available readings and [system status](/docs/system-status/). A missing sensor reading does not test whether a threshold is correct.
4. If a setting reverts or a save error appears, resolve it and repeat the check. Do not assume that closing the editor proves persistence.

Changing display units does not redefine the physical limits. After changing units or switching aircraft, review the displayed values again.

## Continue with a related task

- [Read flight instruments and set QNH](/docs/flight-instruments/) — check speed, altitude and position sources.
- [Monitor engine readings](/docs/engine-instruments/) — interpret gauges and missing data.
- [Review instrument alerts](/docs/system-status/) — compare a reported condition with its configured limit.
