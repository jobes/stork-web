---
title: 'Contributing'
description: 'Prepare a reproducible bug report, focused pull request or documentation contribution to STORK.'
order: 7
reviewedAt: '2026-11-29'
---

Pilots, developers and electronics enthusiasts can help improve STORK. Start with the application's [contributor guide](https://github.com/jobes/stork/blob/main/CONTRIBUTING.md), [Code of Conduct](https://github.com/jobes/stork/blob/main/CODE_OF_CONDUCT.md) and [license](https://github.com/jobes/stork/blob/main/LICENSE).

## Report a bug

Search [existing issues](https://github.com/jobes/stork/issues) first, then use the repository's issue template when available. Include:

- App version or commit, Android version and device model.
- Steps to reproduce on the ground, with expected and actual behaviour.
- Whether the problem occurs online, offline or with connected equipment.
- Relevant source, receiver or sensor configuration and units, without credentials.
- A minimal log or screenshot if it helps explain the issue.

Inspect attachments before sharing. Remove API keys, passwords, account information, private aircraft identities and precise flight or home-location data. Reproduce with synthetic or redacted data where possible.

For a security vulnerability, follow [SECURITY.md](https://github.com/jobes/stork/blob/main/SECURITY.md) and its private reporting process rather than a public issue.

## Suggest an improvement

Describe the task you are trying to complete, the current difficulty and an example of the intended outcome. Distinguish observed app behaviour from a proposed feature. Field feedback should include relevant conditions and limitations without requiring unsafe in-flight testing.

## Contribute code

1. Read the repository [setup instructions](https://github.com/jobes/stork#readme) and [architecture documentation](https://github.com/jobes/stork/tree/main/documentation).
2. Discuss a substantial change through an issue before investing in implementation.
3. Keep the change focused and follow the current contributor guide, including localization and code generation where applicable.
4. Run the required formatting, analysis and tests. The app guide specifies `dart format`, `dart analyze` and `flutter test`.
5. Open a pull request using the repository template. Explain the problem, resulting behaviour, validation and relevant limitations; link the issue and update affected documentation.

The [repository contributor guide](https://github.com/jobes/stork/blob/330c6e296a84e876f51f6668c9e9ac06c45b5f9e/CONTRIBUTING.md) is the source for these app-specific requirements. Follow the target repository's own instructions when contributing to firmware or this website.

## Improve documentation or hardware concepts

Documentation contributions can clarify a workflow, add a verified screenshot or correct an outdated statement. Use English for this website's public copy, identify the source revision you checked and state coverage and equipment requirements explicitly.

For hardware feedback, identify the module, proposed interface and evidence behind your suggestion. Publish specifications, compatibility claims and test results only when supported. Firmware source and hardware design files are separate contributions; check their respective licenses in [Licensing & branding](/docs/licensing/).
