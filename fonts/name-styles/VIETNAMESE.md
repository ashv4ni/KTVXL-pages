# Vietnamese name fonts

Self-hosted companion families from the official Google Fonts collection:

- Baloo 2 600: https://github.com/google/fonts/tree/main/ofl/baloo2
- Grenze Gotisch 600/700: https://github.com/google/fonts/tree/main/ofl/grenzegotisch
- VT323 400: https://github.com/google/fonts/tree/main/ofl/vt323

The respective OFL licenses are included alongside the WOFF2 files. All Latin,
Latin Extended and Vietnamese subsets are hosted locally; no font request goes
to Google at runtime. File names contain a SHA-256 prefix of the original bytes.

Grenze Gotisch replaces the previous blackletter family for a usable x-height.
For Fredoka, Press Start 2P and Pirata One, the font resolver switches the entire
name to the matching Vietnamese companion when the original lacks its letters.
Names are NFC-normalized first. Never splice fallback accents into a Latin name.
