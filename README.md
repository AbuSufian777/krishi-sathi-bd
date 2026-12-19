# Krishi Sathi BD

A free, offline-first farmer assistant for Bangladesh, in Bangla and English. An original project inspired by student agriculture-assistant ideas; all code and text are new.

## Features
- Crop and leaf problem triage questionnaire (rice, vegetable, fruit, poultry)
- Clear safeguards: this is not a diagnosis, consult your agriculture officer
- Urgency levels with practical next steps
- Soil, water and season tips for Boro, Aman and Rabi
- Crop calendar quick view: typical seedbed/sowing and harvest months for Boro, Aman and Rabi, with a "now" marker for the current month (timing varies by variety and district — confirm with your agriculture officer)
- Fertiliser and chemical safety caution
- Bangla/English toggle covering the full page, including triage notes, actions, safeguards and tips; PWA, offline after first load

## Run locally

Open `index.html` in a browser, or serve the folder with any static server. It is a PWA and works offline after the first load.

## Tests

```bash
node tests/test.js
```

This tool does not diagnose plant or animal disease and does not recommend specific medicines or doses. Always confirm with your local agriculture officer or veterinary doctor.

## Licence

MIT — see `LICENSE`.
