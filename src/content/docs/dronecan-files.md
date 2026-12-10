---
title: 'Manage files on a DroneCAN node'
description: 'Browse and edit node files in text, hex and NPY views, then verify uploads and recover failed transfers.'
order: 32
reviewedAt: '2026-12-10'
---

On the ground, open **Settings → Instruments and connection**, select the intended node and choose **Files**. File operations depend on the node's supported standard DroneCAN file services and access permissions.

**Editing changes a local working copy. Only Upload to device writes it back to the node.** Back up files before changing or deleting them, and before a [firmware update](/docs/firmware-updates/), which may erase device files.

## Open, create or back up a file

Browse the directory list or enter a known path. A node without directory listing support may still allow a known path to be opened. You can create an empty text file, create an NPY table, import a local file or export the working copy. Android exports through the share sheet; Linux uses a save-file dialog.

Files opened, imported, edited or uploaded are limited to **32 KiB**. Paths are limited to 200 UTF-8 bytes and cannot contain NUL. Creating/importing prepares a local document; it does not immediately create or replace a remote file. Rename and directory creation are not offered.

The file list and editor appear side by side at window widths of 900 logical pixels or more. Narrower windows show them one at a time. Text, hex and NPY share the same local bytes and undo/redo history. Unsaved changes require confirmation before leaving and do not survive app termination.

## Choose an editor

### Text

Edit strict UTF-8 with find/replace, wrapping and undo/redo. Existing BOM and CRLF conventions are preserved. Invalid UTF-8 remains editable in hex.

<div class="docs-screenshots">
  <figure class="docs-screenshot">
    <a class="docs-shot-light" href="/assets/dronecan/files-text-light.webp" target="_blank" rel="noopener">
      <img src="/assets/dronecan/files-text-light.webp" alt="DroneCAN file browser and text editor showing a synthetic device configuration" width="1280" height="800" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/dronecan/files-text-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/dronecan/files-text-dark.webp" alt="DroneCAN file browser and text editor showing a synthetic device configuration" width="1280" height="800" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Rendered app interface · Simulated data. Test node and sample configuration text.</figcaption>
  </figure>
</div>

### Hex

Inspect offsets, hexadecimal bytes and ASCII. Go to a decimal or hexadecimal offset, search bytes, overwrite, insert or delete bytes. The view scrolls continuously rather than paging through blocks.

<div class="docs-screenshots">
  <figure class="docs-screenshot">
    <a class="docs-shot-light" href="/assets/dronecan/files-hex-light.webp" target="_blank" rel="noopener">
      <img src="/assets/dronecan/files-hex-light.webp" alt="DroneCAN hex editor showing a generated binary byte pattern" width="1280" height="800" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/dronecan/files-hex-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/dronecan/files-hex-dark.webp" alt="DroneCAN hex editor showing a generated binary byte pattern" width="1280" height="800" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Rendered app interface · Simulated data. Generated binary fixture, not device memory captured from real hardware.</figcaption>
  </figure>
</div>

### NPY table

Edit supported numeric/bool arrays in NPY versions 1.0, 2.0 and 3.0, including one-dimensional structured tables with named fields. Higher-dimensional homogeneous arrays allow selection of displayed axes and remaining indices. Unsupported data types remain accessible in hex; the table does not decode object/pickle, strings, complex or float16 values.

<div class="docs-screenshots">
  <figure class="docs-screenshot">
    <a class="docs-shot-light" href="/assets/dronecan/files-npy-light.webp" target="_blank" rel="noopener">
      <img src="/assets/dronecan/files-npy-light.webp" alt="DroneCAN NPY editor showing synthetic rpm, correction and enabled columns" width="1280" height="800" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <a class="docs-shot-dark" href="/assets/dronecan/files-npy-dark.webp" target="_blank" rel="noopener">
      <img src="/assets/dronecan/files-npy-dark.webp" alt="DroneCAN NPY editor showing synthetic rpm, correction and enabled columns" width="1280" height="800" loading="lazy" decoding="async" />
      <span class="docs-enlarge" aria-hidden="true">Enlarge</span>
    </a>
    <figcaption>Rendered app interface · Simulated data. Mixed numeric/bool lookup table with sample values.</figcaption>
  </figure>
</div>

To create a table, choose **New file → NPY**, enter a `.npy` path and define 1–256 columns with individual numeric/bool types and optional unique names. It starts with zero stored rows. Complete the blank input row and choose **Add row**. A partially entered row must be added or discarded before upload, export or editor switching.

Edit stored cells directly. Enter moves down, Tab/Shift+Tab moves between cells and Escape restores the value from when the cell gained focus. Invalid input blocks upload/export and switching editors until corrected or undone. Paste a tab/newline-separated rectangle within existing rows and columns; paste does not append rows. Select a row to delete it. In multidimensional arrays, adding/deleting affects a slice along the selected rows axis across all other dimensions.

## Upload and verify

1. Check the node identity, path and local changes. Correct invalid cells or unfinished NPY drafts.
2. Choose **Upload to device**. Read any replacement or uncertain-destination confirmation.
3. Keep power and the link stable while progress is shown. Transfers can be cancelled between requests.
4. Wait for successful read-back verification before treating the document as saved.

For sparse edits, the app compares the remote file with the local baseline, then writes changed byte ranges. A changed, missing or unreadable baseline blocks the sparse write. Every upload is read back and compared with the working copy. Multi-range writes are **not guaranteed to be atomic**.

## Recover from failure or cancellation

Local edits remain after a failed or cancelled transfer, but the remote file may already be partly changed. A retry sends a full replacement of the current document and verifies it again. A failed/mismatched read-back keeps the document unsaved. Review destination confirmations and do not assume cancellation restored the remote contents.

Deleting an entry requires confirmation. Directory deletion is recursive according to the DroneCAN service definition. File editing/upload is separate from the [firmware update](/docs/firmware-updates/) workflow.

## Implementation reference

This guide describes [the source implementation](https://github.com/jobes/stork/blob/cbbcdf6ff1eae63585da5b543705317424ff25df/documentation/features/dronecan-files.md) at commit `cbbcdf6`. Implemented in source does not imply a published app package; check [Downloads & source code](/downloads/).
