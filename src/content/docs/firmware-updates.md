---
title: 'Update firmware on a compatible instrument'
description: 'Select a matching firmware image, monitor its transfer and verify the node after restart.'
order: 27
reviewedAt: '2026-12-10'
---

Update only on the ground, using an image intended for the exact node hardware and bootloader. Obtain the image and recovery instructions from the relevant project or vendor. The app's update support does not establish that a particular firmware image or hardware product is available.

## Prepare the update

For STORK modules, find published firmware on the [Downloads page](/downloads/). Match the image to your hardware revision and connected equipment. Check the module's documentation for compatibility, bootloader requirements and recovery instructions. Initial installation on an unprogrammed board may require a separate procedure; follow the module's setup guide before using the update workflow below.

**Back up device files before updating.** Firmware updates may erase files on the node. If the node supports file access, use [Manage files on a DroneCAN node](/docs/dronecan-files/) to export copies before starting, and follow its recovery guidance for restoring them.

1. Read the node's update and recovery documentation and identify the correct `.bin` image.
2. Save the image on the Android device. Maintain stable node and gateway power and a working CAN and network connection.
3. Open **Settings → Instruments and connection**, identify the node and tap its name.
4. Note the current hardware and software information. Ensure this is the node you intend to update.

## Transfer the image

1. Choose **Update firmware**, select the matching image and review the update dialog's warnings before starting.
2. Keep the app and link available while the node restarts into its bootloader and requests the image.
3. Watch progress and the reported outcome. **100% means the image bytes have been served**, not that the node has validated and booted them.
4. Wait for the upload session to finish and the dialog to close. Final reads or retries can still be in progress after the bar reaches 100%.
5. Wait for the node to report again, then inspect its version, health and normal sensor operation.

## Cancellation and failures

The running dialog prevents ordinary dismissal; its explicit **Cancel** action stops serving the image. Cancellation, lost power or a lost link can leave the node in its bootloader. Follow the node's documented recovery procedure if it does not return. A rejected request or timeout may indicate unsupported update services or a bootloader problem; do not assume that retrying a different image is appropriate.

Use [instrument management](/docs/instrument-management/) to inspect node details and transport diagnostics after recovery.

## Continue with a related task

- [Verify the updated node](/docs/instrument-management/) — check version, health and configuration.
- [Check reported values](/docs/engine-instruments/) — confirm expected sensor operation.
