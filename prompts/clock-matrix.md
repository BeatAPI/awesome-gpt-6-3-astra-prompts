<!-- Generated case -->

# Resume a CPU matrix-kernel experiment

BeatAPI Engineering Blueprint · BeatAPI · Persistent Mode

BeatAPI original • [collection](../README.md)

Source date: 2026-12-12

Clock budget: 24h

## Instructions

~~~~text
Start with a seeded 128×128 FP32 matrix pair and a scalar CPU reference. Compare blocked multiplication at tile sizes 8, 16 and 32. Save compiler flags, dimensions and CPU model. For each pass measure a warm-up and five repeats, keep the median, and reject candidates whose max absolute error exceeds 1e-3. Persist a JSON checkpoint before changing tiles. Resume from the last completed trial. Limit wall time to 24 hours and return the fastest passing trial with raw timings.
~~~~

SHA-256 · `fbe419a193d4f389e8e6d1ad74026d9b1bfbeee3d9d105de801fd5410518dcf8`

BeatAPI Engineering Blueprint. Target workflow and acceptance criteria; no measured model result.

[Back to the gallery](../README.md) · [Interactive Gallery](https://beatapi.io/gpt-6-3-astra-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-gpt-6-3-astra-prompts) · [Model API](https://beatapi.io/gpt-6-3-astra-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-gpt-6-3-astra-prompts)
