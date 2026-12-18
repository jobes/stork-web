---
title: 'Contributing'
description: 'Prepare a reproducible bug report, focused pull request or documentation contribution to STORK.'
order: 7
reviewedAt: '2026-11-29'
---

Pilots, developers and electronics enthusiasts can help improve STORK. Start with the contribution guidelines, code of conduct and license in the [application repository](https://github.com/jobes/stork).

## Community

Community forum: [STORK Community](https://community.stork-nav.app/).

## Report a bug

Search [existing issues](https://github.com/jobes/stork/issues) first, then use the repository's issue template when available. Include:

- App version or commit, Android version and device model.
- Steps to reproduce on the ground, with expected and actual behaviour.
- Whether the problem occurs online, offline or with connected equipment.
- Relevant source, receiver or sensor configuration and units, without credentials.
- A minimal log or screenshot if it helps explain the issue.

Inspect attachments before sharing. Remove API keys, passwords, account information, private aircraft identities and precise flight or home-location data. Reproduce with synthetic or redacted data where possible.

For a security vulnerability, follow the security policy and private reporting instructions in the [application repository](https://github.com/jobes/stork).

## Suggest an improvement

Describe the task you are trying to complete, the current difficulty and an example of the intended outcome. Distinguish observed app behaviour from a proposed feature. Field feedback should include relevant conditions and limitations without requiring unsafe in-flight testing.

## Contribute code

1. Read the setup and architecture guidance in the [application repository](https://github.com/jobes/stork).
2. Discuss a substantial change through an issue before investing in implementation.
3. Keep the change focused and follow the current contributor guide, including localization and code generation where applicable.
4. Run the required formatting, analysis and tests. The app guide specifies `dart format`, `dart analyze` and `flutter test`.
5. Open a pull request using the repository template. Explain the problem, resulting behaviour, validation and relevant limitations; link the issue and update affected documentation.

The application repository's contributor guide defines these app-specific requirements. Follow the target repository's own instructions when contributing to firmware or this website.

## Improve documentation or hardware concepts

Documentation contributions can clarify a workflow, add a verified screenshot or correct an outdated statement. Use English for this website's public copy, identify the source revision you checked and state coverage and equipment requirements explicitly.

For hardware feedback, identify the module, proposed interface and evidence behind your suggestion. Publish specifications, compatibility claims and test results only when supported. Firmware source and hardware design files are separate contributions; check their respective licenses in [Licensing & branding](/docs/licensing/).
