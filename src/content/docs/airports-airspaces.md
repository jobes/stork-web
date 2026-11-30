---
title: 'Inspect airports and airspace activity'
description: 'Read airport details, airspace limits, activity validity and available frequencies.'
order: 14
reviewedAt: '2026-11-29'
---

Use map details to identify a feature and read the data supplied for it. A boundary or colour alone does not establish whether entry is permitted.

## Inspect a feature

1. Browse or [search](/docs/map-search/) for the area.
2. Tap an airport symbol or a point inside an airspace. Where features overlap, select the intended airport or airspace from the bottom list.
3. For an airport, inspect available runway information, elevation, type, PPR and published characteristics. Missing fields mean the source has not supplied that information.
4. For an airspace, check its name, class, type and both vertical limits, including their stated references and units.
5. Read available frequencies. With a compatible connected radio, a frequency can be sent to active or standby; follow the [VHF radio guide](/docs/vhf-radio/).

<div class="docs-screenshots">
  <figure class="docs-screenshot" id="docs-airspace-details">
    <a class="docs-shot-light" href="/assets/docs/airspace-details-light.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/airspace-details-light.webp" alt="Airspaces at a public practice location with names, classes and vertical limits" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/docs/airspace-details-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/docs/airspace-details-dark.webp" alt="Airspaces at a public practice location with names, classes and vertical limits" width="540" height="864" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Airspace classes and vertical limits at a public practice location. Non-operational example; check current official information.</figcaption>
  </figure>
</div>

## Check activity and validity

Review active, inactive or unknown activity in the feature details and map styling. Inspect the source and validity interval when supplied. Activity data is fetched automatically near a supported Flight Information Region (FIR), including a surrounding margin so fetching can start before entry. This [fetching buffer](/docs/glossary/#fir-and-activity-fetching-buffer) is a data-loading margin, not an airspace boundary. There is no need to create a download region to trigger it.

Live activity sources cover **Slovakia and Czechia**. Equivalent activity coverage elsewhere is not established. Unknown activity, a failed refresh or an expired interval cannot establish that an airspace is inactive. Compare the information with your current official briefing.

## If details or activity are missing

Check connectivity and the map's [system status](/docs/system-status/). For offline airport and airspace details, verify [metadata downloads](/docs/offline-maps/). Downloaded boundaries and metadata do not make live activity information current.

## Continue with a related task

- [Control a compatible VHF radio](/docs/vhf-radio/) — send a published frequency to standby.
- [Download map details](/docs/offline-maps/) — prepare airport and airspace metadata.
- [Data sources & attribution](/docs/data-sources/) — check coverage and source validity.
