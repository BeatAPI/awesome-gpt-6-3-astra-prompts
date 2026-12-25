<!-- Generated case -->

# Check a tiled image filter against a scalar oracle

BeatAPI Engineering Blueprint · BeatAPI · Coding & C++ Cinema

BeatAPI original • [collection](../README.md)

Source date: 2026-12-12

Clock budget: 6h

## Instructions

~~~~text
In a local image-processing project implement a 3×3 box blur with clamped borders. Generate a constant image, a corner impulse and a seeded random 37×53 image. Run the scalar implementation first and preserve the fixtures. Add a tiled CPU implementation and compare every pixel against the oracle. Verify edge handling separately, benchmark five warmed-up runs and log median latency. Stop on the first mismatch and save its coordinates plus a 3×3 neighborhood.
~~~~

SHA-256 · `737ace2d1d1ad6115d73be0a97bcf0d50314d26ab97ba17e21f311a875fc24df`

BeatAPI Engineering Blueprint. Target workflow and acceptance criteria; no measured model result.

[Back to the gallery](../README.md) · [Interactive Gallery](https://beatapi.io/gpt-6-3-astra-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-gpt-6-3-astra-prompts) · [Model API](https://beatapi.io/gpt-6-3-astra-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-gpt-6-3-astra-prompts)
