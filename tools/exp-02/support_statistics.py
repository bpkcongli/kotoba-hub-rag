"""Conditional EXP-02 diagnostics; never supplies primary lesson-group inference.

Inputs are already aggregated paired case means, without imputation or dropping
missing cases. Assumption flags are external judgements, not empirical findings.
All returned numbers are JSON-safe Python scalars; NE values remain None.
"""

from __future__ import annotations

from collections import Counter
from collections.abc import Sequence
from hashlib import sha256
from math import isfinite

import numpy as np
import scipy
from scipy import stats


ALPHA = 0.05
PERMUTATIONS = 100_000
PERMUTATION_SEED = "exp-02-v1-wilcoxon-20261214"
PERMUTATION_NUMERIC_SEED = int.from_bytes(
    sha256(PERMUTATION_SEED.encode("utf-8")).digest()[:8], "big", signed=False
)
PERMUTATION_SEED_DERIVATION = "sha256_utf8_first_8_bytes_big_endian_unsigned"
EXACT_NONZERO_LIMIT = 20

type Result = dict[str, object]


def _ne(reason: str, **fields: object) -> Result:
    return {"status": "NE", "reason": reason, "pValue": None, **fields}


def _differences(values: Sequence[float]) -> tuple[np.ndarray | None, str | None]:
    if any(isinstance(value, (bool, str, bytes)) for value in values):
        return None, "non_numeric_input"

    try:
        data = np.asarray(values, dtype=np.float64)
    except (TypeError, ValueError, OverflowError):
        return None, "non_numeric_input"

    if data.ndim != 1:
        return None, "expected_one_dimensional_differences"
    if not np.isfinite(data).all():
        return None, "nonfinite_input"

    return data, None


def _summary(data: np.ndarray) -> Result:
    if data.size == 0:
        return {"n": 0, "meanDelta": None, "sampleSd": None, "dz": None}

    with np.errstate(over="ignore", invalid="ignore"):
        mean = float(np.mean(data))
        sd = (
            (0.0 if np.all(data == data[0]) else float(np.std(data, ddof=1)))
            if data.size > 1 else None
        )
        dz = mean / sd if sd is not None and isfinite(sd) and sd > 0 else None

    return {
        "n": int(data.size),
        "meanDelta": mean if isfinite(mean) else None,
        "sampleSd": sd if sd is not None and isfinite(sd) else None,
        "dz": dz if dz is not None and isfinite(dz) else None,
    }


def _degenerate(data: np.ndarray, summary: Result) -> str | None:
    if data.size < 3:
        return "fewer_than_three_cases"
    if np.all(data == 0):
        return "all_zero_differences"
    if summary["sampleSd"] is None or summary["meanDelta"] is None:
        return "nonfinite_intermediate"
    if summary["sampleSd"] == 0:
        return "zero_variance"

    return None


def wilcoxon_signed_rank(differences: Sequence[float]) -> Result:
    """Two-sided sign randomization of signed midranks with wilcox zero policy.

    This low-level calculation does not establish independence or symmetry;
    paired_case_support is the assumption-gated public analysis entry point.
    """
    data, error = _differences(differences)
    if error is not None or data is None:
        return _ne(error or "invalid_input")

    summary = _summary(data)
    reason = _degenerate(data, summary)
    if reason is not None:
        return _ne(reason, **summary)

    nonzero = data[data != 0]
    absolute = np.abs(nonzero)
    ranks = stats.rankdata(absolute, method="average")
    ranks_twice = np.rint(ranks * 2).astype(np.int64)
    signed_sum_twice = int(np.sum(np.where(nonzero > 0, ranks_twice, -ranks_twice)))
    threshold = abs(signed_sum_twice)
    ties = Counter(float(value) for value in absolute)
    n = int(nonzero.size)

    if n <= EXACT_NONZERO_LIMIT:
        # Integer doubled ranks preserve exact equality even with midrank ties.
        distribution = Counter({0: 1})
        for rank in ranks_twice:
            next_distribution: Counter[int] = Counter()
            for total, count in distribution.items():
                next_distribution[total + int(rank)] += count
                next_distribution[total - int(rank)] += count
            distribution = next_distribution

        extreme = sum(count for total, count in distribution.items() if abs(total) >= threshold)
        draws = 2**n
        p_value = extreme / draws
        method = "exact_sign_enumeration"
        seed = None
        numeric_seed = None
        seed_derivation = None
    else:
        generator = np.random.Generator(np.random.PCG64(PERMUTATION_NUMERIC_SEED))
        extreme = 0
        draws = PERMUTATIONS
        for offset in range(0, draws, 4096):
            batch_size = min(4096, draws - offset)
            signs = generator.integers(0, 2, size=(batch_size, n), dtype=np.int8)
            totals = (2 * signs - 1) @ ranks_twice
            extreme += int(np.count_nonzero(np.abs(totals) >= threshold))

        p_value = (extreme + 1) / (draws + 1)
        method = "monte_carlo_sign_permutation_plus_one"
        seed = PERMUTATION_SEED
        numeric_seed = PERMUTATION_NUMERIC_SEED
        seed_derivation = PERMUTATION_SEED_DERIVATION

    rank_sum_twice = int(np.sum(ranks_twice))
    positive_rank_sum = float(np.sum(ranks[nonzero > 0]))
    negative_rank_sum = float(np.sum(ranks[nonzero < 0]))

    return {
        "status": "EVALUABLE_CONDITIONAL",
        "reason": None,
        "test": "wilcoxon_signed_rank",
        "pValue": p_value,
        "statistic": min(positive_rank_sum, negative_rank_sum),
        "signedRankSum": signed_sum_twice / 2,
        "rankBiserial": signed_sum_twice / rank_sum_twice,
        "zeroPolicy": "wilcox",
        "zeroCount": int(data.size - nonzero.size),
        "nonzeroCount": n,
        "tieGroupCount": sum(count > 1 for count in ties.values()),
        "tiedObservationCount": sum(count for count in ties.values() if count > 1),
        "permutationMethod": method,
        "extremeCount": extreme,
        "permutationCount": draws,
        "seed": seed,
        "numericSeed": numeric_seed,
        "seedDerivation": seed_derivation,
        "randomGenerator": "numpy.random.PCG64" if seed is not None else None,
        **summary,
    }


def paired_case_support(
    differences: Sequence[float], *, independence_defensible: bool
) -> Result:
    """Select conditional t/Wilcoxon using the prospectively fixed diagnostics."""
    if type(independence_defensible) is not bool:
        raise TypeError("independence_defensible must be an explicit bool")

    data, error = _differences(differences)
    metadata: Result = {
        "scope": "conditional_case_level_support_only",
        "independenceDefensible": independence_defensible,
        "alpha": ALPHA,
        "numpyVersion": np.__version__,
        "scipyVersion": scipy.__version__,
        "shapiroWilk": None,
        "adjustedFisherPearsonSkewness": None,
        "test": None,
        "statistic": None,
        "rankBiserial": None,
        "effectRole": "dz_descriptive_no_quality_threshold_transfer",
    }
    if error is not None or data is None:
        return _ne(error or "invalid_input", **metadata)

    metadata.update(_summary(data))
    reason = _degenerate(data, metadata)
    if reason is not None:
        return _ne(reason, **metadata)
    if data.size > 5000:
        return _ne("shapiro_p_accuracy_not_supported_above_5000", **metadata)

    shapiro = stats.shapiro(data)
    skew = float(stats.skew(data, bias=False))
    if not all(isfinite(float(value)) for value in (shapiro.statistic, shapiro.pvalue, skew)):
        return _ne("nonfinite_diagnostic", **metadata)

    metadata["shapiroWilk"] = {
        "statistic": float(shapiro.statistic),
        "pValue": float(shapiro.pvalue),
        "normalityNotRejected": bool(shapiro.pvalue >= ALPHA),
    }
    metadata["adjustedFisherPearsonSkewness"] = skew
    if not independence_defensible:
        return _ne("case_independence_not_defensible", **metadata)

    if shapiro.pvalue >= ALPHA:
        test = stats.ttest_1samp(data, popmean=0, alternative="two-sided")
        if not isfinite(float(test.statistic)) or not isfinite(float(test.pvalue)):
            return _ne("nonfinite_test_result", **metadata)

        return {
            **metadata,
            "status": "EVALUABLE_CONDITIONAL",
            "reason": None,
            "test": "paired_t_on_case_differences",
            "statistic": float(test.statistic),
            "degreesOfFreedom": int(data.size - 1),
            "pValue": float(test.pvalue),
        }

    if abs(skew) > 1:
        return _ne("normality_rejected_skewness_above_one", **metadata)

    return {**metadata, **wilcoxon_signed_rank(differences)}


def _friedman_result(matrix: np.ndarray, metadata: Result) -> Result:
    n, k = matrix.shape
    test = stats.friedmanchisquare(*matrix.T)
    if not isfinite(float(test.statistic)) or not isfinite(float(test.pvalue)):
        return _ne("degenerate_friedman", **metadata)

    return {
        **metadata,
        "status": "EVALUABLE_CONDITIONAL",
        "reason": None,
        "test": "friedman_tie_corrected",
        "statistic": float(test.statistic),
        "degreesOfFreedom": k - 1,
        "pValue": float(test.pvalue),
        "kendallsW": float(test.statistic) / (n * (k - 1)),
    }


def omnibus_support(
    rows: Sequence[Sequence[float]],
    *,
    independence_defensible: bool,
    parametric_assumptions_defensible: bool,
) -> Result:
    """Additional common-complete-case, three-mode omnibus analysis.

    False for the parametric flag selects tie-corrected Friedman. True makes
    RM-ANOVA eligible subject to Shapiro-Wilk on subject/treatment-centered
    residuals: p >= .05 selects GG-corrected RM-ANOVA, otherwise Friedman.
    This is the prospective branch rule, not selection by the resulting test
    p-value. Independence remains required for both branches. Malformed,
    nonfinite or degenerate inputs return NE without changing tests.
    """
    if (
        type(independence_defensible) is not bool
        or type(parametric_assumptions_defensible) is not bool
    ):
        raise TypeError("assumption flags must be explicit bool values")

    metadata: Result = {
        "scope": "conditional_case_level_omnibus_only",
        "independenceDefensible": independence_defensible,
        "parametricAssumptionsDefensible": parametric_assumptions_defensible,
        "branchSelection": "predeclared_residual_normality_else_friedman",
        "numpyVersion": np.__version__,
        "scipyVersion": scipy.__version__,
        "test": None,
    }
    try:
        if any(isinstance(value, (bool, str, bytes)) for row in rows for value in row):
            return _ne("non_numeric_input", **metadata)
        matrix = np.asarray(rows, dtype=np.float64)
    except (TypeError, ValueError, OverflowError):
        return _ne("non_numeric_input", **metadata)

    if matrix.ndim != 2 or matrix.shape[1] != 3:
        return _ne("expected_case_by_three_mode_matrix", **metadata)
    if not np.isfinite(matrix).all():
        return _ne("nonfinite_input", **metadata)

    n, k = matrix.shape
    metadata["n"] = n
    metadata["modeCount"] = k
    if n < 3:
        return _ne("fewer_than_three_cases", **metadata)
    if not independence_defensible:
        return _ne("case_independence_not_defensible", **metadata)

    centered = matrix - matrix.mean(axis=1, keepdims=True)
    if not np.isfinite(centered).all():
        return _ne("nonfinite_intermediate", **metadata)
    if np.all(centered == 0):
        return _ne("no_within_case_variation", **metadata)

    if not parametric_assumptions_defensible:
        metadata["selectionReason"] = "parametric_assumptions_not_defensible"
        return _friedman_result(matrix, metadata)

    residuals = centered - centered.mean(axis=0, keepdims=True)
    if np.var(residuals) == 0:
        return _ne("zero_residual_variance", **metadata)
    if residuals.size > 5000:
        return _ne("shapiro_p_accuracy_not_supported_above_5000", **metadata)

    shapiro = stats.shapiro(residuals.ravel())
    metadata["residualShapiroWilk"] = {
        "statistic": float(shapiro.statistic),
        "pValue": float(shapiro.pvalue),
        "normalityNotRejected": bool(shapiro.pvalue >= ALPHA),
    }
    if not isfinite(float(shapiro.pvalue)):
        return _ne("nonfinite_diagnostic", **metadata)
    if shapiro.pvalue < ALPHA:
        metadata["selectionReason"] = "residual_normality_rejected"
        return _friedman_result(matrix, metadata)

    metadata["selectionReason"] = "parametric_assumptions_and_residual_normality"

    with np.errstate(over="ignore", invalid="ignore"):
        covariance = np.cov(centered, rowvar=False, ddof=1)
    if not np.isfinite(covariance).all():
        return _ne("nonfinite_contrast_covariance", **metadata)

    eigenvalues = np.linalg.eigvalsh(covariance)
    positive = np.maximum(eigenvalues, 0)
    trace = float(np.sum(positive))
    squared_trace = float(np.sum(positive**2))
    if squared_trace == 0 or not isfinite(squared_trace):
        return _ne("degenerate_contrast_covariance", **metadata)

    epsilon = trace**2 / ((k - 1) * squared_trace)
    epsilon = min(1.0, max(1 / (k - 1), epsilon))
    treatment_ss = float(n * np.sum(centered.mean(axis=0) ** 2))
    error_ss = float(np.sum(residuals**2))
    if error_ss <= 0 or not isfinite(error_ss) or not isfinite(treatment_ss):
        return _ne("zero_or_nonfinite_error_variance", **metadata)

    df1 = float(k - 1)
    df2 = float((n - 1) * (k - 1))
    statistic = (treatment_ss / df1) / (error_ss / df2)
    p_value = float(stats.f.sf(statistic, df1 * epsilon, df2 * epsilon))
    if not isfinite(statistic) or not isfinite(p_value):
        return _ne("nonfinite_test_result", **metadata)

    return {
        **metadata,
        "status": "EVALUABLE_CONDITIONAL",
        "reason": None,
        "test": "repeated_measures_anova_greenhouse_geisser",
        "statistic": statistic,
        "greenhouseGeisserEpsilon": epsilon,
        "numeratorDegreesOfFreedom": df1 * epsilon,
        "denominatorDegreesOfFreedom": df2 * epsilon,
        "pValue": p_value,
        "partialEtaSquared": treatment_ss / (treatment_ss + error_ss),
    }
