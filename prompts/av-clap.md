<!-- Generated case -->

# Measure clap-to-flash alignment

BeatAPI Engineering Blueprint · BeatAPI · Native Audio & Video

BeatAPI original • [collection](../README.md)

Source date: 2026-12-12

## Instructions

~~~~text
Supply a ten-second test clip you own with a flash and a clap near seconds 2, 5 and 8. Ask the model to inspect both native audio and video when the client accepts this input. For each pair return the visual frame timestamp, audio onset timestamp, signed offset and confidence. Use ffprobe to record time bases and compare estimates with manually marked events. Replay the largest disagreement once. Report uncertainty to one frame and retain the original file hash.
~~~~

SHA-256 · `0429ca5d18cb84e78620fbed229c40fd84a42991d8c8347884026e9609baedd7`

BeatAPI Engineering Blueprint. Target workflow and acceptance criteria; no measured model result.

[Back to the gallery](../README.md) · [Interactive Gallery](https://beatapi.io/gpt-6-3-astra-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-gpt-6-3-astra-prompts) · [Model API](https://beatapi.io/gpt-6-3-astra-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-gpt-6-3-astra-prompts)
