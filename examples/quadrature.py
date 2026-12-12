"""Reference run for the four-grid numerical integration blueprint. Python 3, no packages."""
import csv
import math
import sys


def midpoint(n):
    return sum(((i + 0.5) / n) ** 4 for i in range(n)) / n


def simpson(n):
    if n <= 0 or n % 2:
        raise ValueError("Simpson requires a positive even number of intervals")
    return (1 + sum((4 if i % 2 else 2) * (i / n) ** 4 for i in range(1, n))) / (3 * n)


def main():
    out = csv.writer(sys.stdout)
    out.writerow(("method", "intervals", "estimate", "absolute_error", "observed_order"))
    for func in (midpoint, simpson):
        previous = None
        for n in (8, 16, 32, 64):
            estimate = func(n)
            error = abs(estimate - 0.2)
            order = math.log2(previous / error) if previous else None
            out.writerow((func.__name__, n, estimate, error, "" if order is None else order))
            previous = error
        expected = 2 if func is midpoint else 4
        assert abs(order - expected) < 0.01
    try:
        simpson(3)
    except ValueError:
        return
    raise AssertionError("An odd grid must fail")


if __name__ == "__main__":
    main()
