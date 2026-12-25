<!-- Generated case -->

# Roll out a compatible field across three services

BeatAPI Engineering Blueprint · BeatAPI · Coding & C++ Cinema

BeatAPI original • [collection](../README.md)

Source date: 2026-12-12

Clock budget: 4h

## Instructions

~~~~text
Use a local toy monorepo with an orders producer, a queue consumer and a web view. Add optional delivery_window while preserving reads of old JSON. Build fixtures for absent, null and populated values. Trace the value at every boundary and migrate the consumer before the producer. Run the three fixture cases through the whole flow, record output snapshots and test rollback by restoring the old producer. Deliver the diff, test commands and compatibility matrix.
~~~~

SHA-256 · `97db49d82300c34c0a02dcd84864528a01585857c2b902c3aa85d22544327d48`

BeatAPI Engineering Blueprint. Target workflow and acceptance criteria; no measured model result.

[Back to the gallery](../README.md) · [Interactive Gallery](https://beatapi.io/gpt-6-3-astra-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-gpt-6-3-astra-prompts) · [Model API](https://beatapi.io/gpt-6-3-astra-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-gpt-6-3-astra-prompts)
