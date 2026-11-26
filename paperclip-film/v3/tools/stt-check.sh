#!/bin/sh
# Transcribes the VO preview with ElevenLabs Scribe to check names and wording against the script.
printf 'header = "xi-api-key: %s"\n' "$ELEVENLABS_API_KEY" | curl -sS --fail-with-body -m 280 -K - -X POST https://api.elevenlabs.io/v1/speech-to-text \
  -F model_id=scribe_v1 -F language_code=vie -F file=@assets/vo/preview-full.mp3 -o assets/vo/scribe.json
