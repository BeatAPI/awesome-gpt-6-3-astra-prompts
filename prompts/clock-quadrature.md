<!-- Generated case -->

# Budget a numerical integration study

BeatAPI Engineering Blueprint · BeatAPI · Persistent Mode

BeatAPI original • [collection](../README.md)

Source date: 2026-12-12

Clock budget: 4h

## Instructions

~~~~text
Given an empty Python project, integrate x^4 on [0,1] with midpoint and Simpson rules at four doubled mesh sizes. Use 1/5 as the independent reference. Record error and observed convergence order for each size in results.csv. Write a Clock checkpoint with elapsed minutes, remaining allowance and next experiment after each sweep. Add a failing odd-grid test for Simpson. Stop when convergence and test criteria pass, or after four hours. Include failed trials in the report.
~~~~

SHA-256 · `317e0d872c6f5b2f21de15df4044e9dabe964d00eaf597ba04bc5a01ae01140e`

BeatAPI Engineering Blueprint. Target workflow and acceptance criteria; no measured model result.

[Run the Python reference](../examples/quadrature.py) with `python3 examples/quadrature.py` to print eight CSV measurements.

[Back to the gallery](../README.md) · [Interactive Gallery](https://beatapi.io/gpt-6-3-astra-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-gpt-6-3-astra-prompts) · [Model API](https://beatapi.io/gpt-6-3-astra-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-gpt-6-3-astra-prompts)
