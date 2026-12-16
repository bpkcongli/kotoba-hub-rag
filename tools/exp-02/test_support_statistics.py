"""Synthetic numerical fixtures only; these are not pilot or main outcomes."""

from __future__ import annotations

import itertools
import json
import math
import unittest
from hashlib import sha256

import numpy as np
from scipy import stats

from support_statistics import omnibus_support, paired_case_support, wilcoxon_signed_rank


class PairedSupportTests(unittest.TestCase):
    def test_synthetic_three_case_t_has_analytic_reference(self) -> None:
        result = paired_case_support([1, 2, 3], independence_defensible=True)

        self.assertEqual(result["test"], "paired_t_on_case_differences")
        self.assertEqual(result["meanDelta"], 2)
        self.assertEqual(result["sampleSd"], 1)
        self.assertEqual(result["dz"], 2)
        self.assertAlmostEqual(result["statistic"], math.sqrt(12), places=13)
        # For df=2, the two-sided t survival probability is 1-t/sqrt(t^2+2).
        self.assertAlmostEqual(result["pValue"], 1 - math.sqrt(12 / 14), places=13)

    def test_synthetic_shapiro_skew_and_t_match_pinned_scipy(self) -> None:
        values = [-0.9, -0.3, -0.1, 0.05, 0.2, 0.4, 0.8, 1.1]
        shapiro = stats.shapiro(values)
        paired_t = stats.ttest_rel(np.array(values) + 2, np.full(len(values), 2))

        result = paired_case_support(values, independence_defensible=True)

        self.assertAlmostEqual(result["shapiroWilk"]["statistic"], shapiro.statistic)
        self.assertAlmostEqual(result["shapiroWilk"]["pValue"], shapiro.pvalue)
        self.assertAlmostEqual(
            result["adjustedFisherPearsonSkewness"], stats.skew(values, bias=False)
        )
        self.assertAlmostEqual(result["statistic"], paired_t.statistic)
        self.assertAlmostEqual(result["pValue"], paired_t.pvalue)

    def test_independence_false_retains_descriptive_results_but_no_test(self) -> None:
        result = paired_case_support([1, 2, 3], independence_defensible=False)

        self.assertEqual(result["status"], "NE")
        self.assertEqual(result["reason"], "case_independence_not_defensible")
        self.assertIsNone(result["test"])
        self.assertIsNone(result["pValue"])
        self.assertEqual(result["dz"], 2)
        self.assertEqual(result["shapiroWilk"]["pValue"], 1)

    def test_symmetric_rejected_normality_uses_wilcoxon(self) -> None:
        values = [-10, -1, -1, -1, 0, 0, 0, 1, 1, 1, 10]

        result = paired_case_support(values, independence_defensible=True)

        self.assertEqual(result["test"], "wilcoxon_signed_rank")
        self.assertLess(result["shapiroWilk"]["pValue"], 0.05)
        self.assertEqual(result["adjustedFisherPearsonSkewness"], 0)
        self.assertEqual(result["rankBiserial"], 0)
        self.assertEqual(result["pValue"], 1)

    def test_asymmetric_rejected_normality_is_ne(self) -> None:
        result = paired_case_support([0] * 9 + [10], independence_defensible=True)

        self.assertEqual(result["status"], "NE")
        self.assertEqual(result["reason"], "normality_rejected_skewness_above_one")
        self.assertIsNone(result["pValue"])
        self.assertIsNotNone(result["dz"])

    def test_degenerate_and_missing_values_remain_ne(self) -> None:
        scenarios = [
            ([], "fewer_than_three_cases"),
            ([1, 2], "fewer_than_three_cases"),
            ([0, 0, 0], "all_zero_differences"),
            ([0.1] * 10, "zero_variance"),
            ([1, float("nan"), 3], "nonfinite_input"),
            ([1, float("inf"), 3], "nonfinite_input"),
            ([1, None, 3], "nonfinite_input"),
            ([1, "2", 3], "non_numeric_input"),
            ([1, True, 3], "non_numeric_input"),
            ([1e308, -1e308, 0], "nonfinite_intermediate"),
        ]

        for values, reason in scenarios:
            with self.subTest(values=values):
                result = paired_case_support(values, independence_defensible=True)

                self.assertEqual(result["status"], "NE")
                self.assertEqual(result["reason"], reason)
                self.assertIsNone(result["pValue"])
                json.dumps(result, allow_nan=False)

    def test_flags_must_be_explicit_boolean(self) -> None:
        with self.assertRaises(TypeError):
            paired_case_support([1, 2, 3], independence_defensible="false")


class WilcoxonTests(unittest.TestCase):
    def test_synthetic_three_nonzero_ranks_matches_hand_enumeration(self) -> None:
        # Ranks 1,2,3: observed sum=2; six of eight signs reach |sum| >= 2.
        result = wilcoxon_signed_rank([1, -2, 3])

        self.assertEqual(result["signedRankSum"], 2)
        self.assertEqual(result["pValue"], 0.75)
        self.assertEqual(result["statistic"], 2)
        self.assertEqual(result["rankBiserial"], 1 / 3)
        self.assertEqual(result["permutationCount"], 8)

    def test_synthetic_all_positive_three_ranks_exact_reference(self) -> None:
        result = wilcoxon_signed_rank([1, 2, 3])

        self.assertEqual(result["pValue"], 0.25)
        self.assertEqual(result["rankBiserial"], 1)
        self.assertEqual(result["extremeCount"], 2)

    def test_zero_drop_and_midrank_ties_have_hand_reference(self) -> None:
        # Nonzero midranks 1.5,1.5,3; observed +,+,- gives zero signed sum.
        result = wilcoxon_signed_rank([0, 1, 1, -2])

        self.assertEqual(result["pValue"], 1)
        self.assertEqual(result["statistic"], 3)
        self.assertEqual(result["rankBiserial"], 0)
        self.assertEqual(result["zeroCount"], 1)
        self.assertEqual(result["tieGroupCount"], 1)
        self.assertEqual(result["tiedObservationCount"], 2)

    def test_exact_ties_match_independent_brute_force_signs(self) -> None:
        values = [1, -1, 2, 3, -3]
        # Absolute ranks are [1.5,1.5,3,4.5,4.5], observed signed sum 3.
        ranks = [1.5, 1.5, 3, 4.5, 4.5]
        observed = abs(sum(rank if value > 0 else -rank for rank, value in zip(ranks, values)))
        extreme = sum(
            abs(sum(sign * rank for sign, rank in zip(signs, ranks))) >= observed
            for signs in itertools.product((-1, 1), repeat=len(values))
        )

        result = wilcoxon_signed_rank(values)

        self.assertEqual(result["pValue"], extreme / 32)

    def test_exact_twenty_and_seeded_twenty_one_boundary(self) -> None:
        exact = wilcoxon_signed_rank(list(range(1, 21)))
        monte_carlo = wilcoxon_signed_rank(list(range(1, 22)))
        repeated = wilcoxon_signed_rank(list(range(1, 22)))

        self.assertEqual(exact["permutationMethod"], "exact_sign_enumeration")
        self.assertEqual(exact["pValue"], 2 / 2**20)
        self.assertEqual(monte_carlo, repeated)
        self.assertEqual(monte_carlo["permutationCount"], 100_000)
        self.assertEqual(monte_carlo["pValue"], (monte_carlo["extremeCount"] + 1) / 100_001)
        self.assertEqual(monte_carlo["seed"], "exp-02-v1-wilcoxon-20261214")

    def test_candidate_seed_label_derivation_and_replay_reference(self) -> None:
        values = [-value if value % 3 == 0 else value for value in range(1, 22)]
        label = "exp-02-v1-wilcoxon-20261214"
        # Hex parsing independently verifies the first-eight-byte seed rule.
        expected_numeric_seed = int(sha256(label.encode("utf-8")).hexdigest()[:16], 16)

        result = wilcoxon_signed_rank(values)

        self.assertEqual(expected_numeric_seed, 15388759967036728656)
        self.assertEqual(result["seed"], label)
        self.assertEqual(result["numericSeed"], expected_numeric_seed)
        self.assertEqual(
            result["seedDerivation"],
            "sha256_utf8_first_8_bytes_big_endian_unsigned",
        )
        self.assertEqual(result["randomGenerator"], "numpy.random.PCG64")
        # Synthetic replay reference pins both draw order and the tail criterion.
        self.assertEqual(result["extremeCount"], 28865)
        self.assertEqual(result["pValue"], 28866 / 100001)


class OmnibusTests(unittest.TestCase):
    def test_synthetic_friedman_perfect_rank_reference(self) -> None:
        rows = [[1, 2, 3], [2, 3, 4], [3, 4, 5]]

        result = omnibus_support(
            rows, independence_defensible=True, parametric_assumptions_defensible=False
        )

        self.assertEqual(result["test"], "friedman_tie_corrected")
        self.assertEqual(result["statistic"], 6)
        self.assertAlmostEqual(result["pValue"], math.exp(-3), places=13)
        self.assertEqual(result["kendallsW"], 1)

    def test_synthetic_friedman_ties_match_scipy(self) -> None:
        rows = [[1, 1, 3], [2, 2, 4], [1, 3, 3], [2, 1, 4]]
        expected = stats.friedmanchisquare(*np.array(rows).T)

        result = omnibus_support(
            rows, independence_defensible=True, parametric_assumptions_defensible=False
        )

        self.assertAlmostEqual(result["statistic"], expected.statistic)
        self.assertAlmostEqual(result["pValue"], expected.pvalue)

    def test_synthetic_rm_anova_matches_independent_ss_and_contrasts(self) -> None:
        rows = np.array(
            [[2, 4, 5], [3, 3, 4], [5, 4, 8], [2, 3, 4], [4, 6, 7], [3, 5, 5]],
            dtype=float,
        )
        grand = rows.mean()
        treatment_ss = len(rows) * np.sum((rows.mean(axis=0) - grand) ** 2)
        subject_ss = 3 * np.sum((rows.mean(axis=1) - grand) ** 2)
        total_ss = np.sum((rows - grand) ** 2)
        error_ss = total_ss - treatment_ss - subject_ss
        expected_f = (treatment_ss / 2) / (error_ss / 10)
        # Orthonormal Helmert contrasts give the two nonzero covariance roots.
        contrasts = np.array([
            [1 / math.sqrt(2), 1 / math.sqrt(6)],
            [-1 / math.sqrt(2), 1 / math.sqrt(6)],
            [0, -2 / math.sqrt(6)],
        ])
        covariance = np.cov(rows @ contrasts, rowvar=False)
        epsilon = np.trace(covariance) ** 2 / (2 * np.trace(covariance @ covariance))

        result = omnibus_support(
            rows, independence_defensible=True, parametric_assumptions_defensible=True
        )

        self.assertEqual(result["test"], "repeated_measures_anova_greenhouse_geisser")
        self.assertAlmostEqual(result["statistic"], expected_f)
        self.assertAlmostEqual(result["greenhouseGeisserEpsilon"], epsilon)
        self.assertAlmostEqual(result["pValue"], stats.f.sf(expected_f, 2 * epsilon, 10 * epsilon))
        self.assertAlmostEqual(
            result["partialEtaSquared"], treatment_ss / (treatment_ss + error_ss)
        )

    def test_omnibus_ne_guards(self) -> None:
        scenarios = [
            ([[1, 2, 3]] * 3, False, False, "case_independence_not_defensible"),
            ([[1, 1, 1]] * 3, True, False, "no_within_case_variation"),
            ([[1, 2, 3]] * 3, True, True, "zero_residual_variance"),
            ([[1, 2], [2, 3], [3, 4]], True, False, "expected_case_by_three_mode_matrix"),
            ([[1, 2, 3], [2, 3, float("nan")], [3, 4, 5]], True, False, "nonfinite_input"),
        ]

        for rows, independent, parametric, reason in scenarios:
            with self.subTest(reason=reason):
                result = omnibus_support(
                    rows,
                    independence_defensible=independent,
                    parametric_assumptions_defensible=parametric,
                )

                self.assertEqual(result["status"], "NE")
                self.assertEqual(result["reason"], reason)
                self.assertIsNone(result["pValue"])
                json.dumps(result, allow_nan=False)

    def test_residual_rejection_selects_predeclared_friedman_branch(self) -> None:
        rows = [[0, 0, 0]] * 8 + [[10, 0, 0], [0, 10, 0], [0, 0, 10]]

        parametric = omnibus_support(
            rows, independence_defensible=True, parametric_assumptions_defensible=True
        )
        nonparametric = omnibus_support(
            rows, independence_defensible=True, parametric_assumptions_defensible=False
        )

        self.assertEqual(parametric["status"], "EVALUABLE_CONDITIONAL")
        self.assertEqual(parametric["selectionReason"], "residual_normality_rejected")
        self.assertFalse(parametric["residualShapiroWilk"]["normalityNotRejected"])
        self.assertEqual(parametric["test"], "friedman_tie_corrected")
        self.assertEqual(parametric["pValue"], nonparametric["pValue"])
        self.assertEqual(nonparametric["test"], "friedman_tie_corrected")
        self.assertEqual(nonparametric["pValue"], 1)


if __name__ == "__main__":
    unittest.main()
