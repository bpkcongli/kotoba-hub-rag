"""Failure-accounting regression checks against the sealed EXP-03 inventory."""

from copy import deepcopy
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch
import unittest

import reconcile


class ReconciliationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.report = reconcile.load(reconcile.PRIMARY / "report.json")
        cls.cases = reconcile.load(reconcile.ROOT / "research/datasets/ds-02-v2/main.json")["cases"]
        cls.imputation = reconcile.load(reconcile.IMPUTATION / "summary.json")
        cls.rows = reconcile.load(reconcile.LATEST / "audit/judge-import.json")
        cls.audit = reconcile.load(reconcile.LATEST / "audit/analysis.json")
        cls.populations = reconcile.load(reconcile.FROZEN / "populations.json")

    def test_original_selected_and_actual_executions_remain_distinct(self) -> None:
        result = reconcile.reconcile_operations(self.report, self.cases)

        self.assertEqual(result["scheduledOperations"], 2400)
        self.assertEqual(result["actualOperationExecutions"], 2411)
        self.assertEqual(result["originalOperationOutcomes"]["TIMEOUT"], 6)
        self.assertEqual(result["amendedOperationOutcomes"]["FAILED"], 67)

    def test_duplicate_operation_cannot_replace_a_missing_identity(self) -> None:
        report = deepcopy(self.report)
        report["primary"]["operations"][1] = deepcopy(report["primary"]["operations"][0])

        with self.assertRaisesRegex(ValueError, "Duplicate primary operations"):
            reconcile.reconcile_operations(report, self.cases)

    def test_historical_retry_cannot_disappear_from_accounting(self) -> None:
        report = deepcopy(self.report)
        removed = report["historicalSecondaryRetries"][0]["executionId"]
        inventory = report["combinedAccounting"]["input"]
        inventory["executions"] = [row for row in inventory["executions"] if row["executionId"] != removed]

        with self.assertRaisesRegex(ValueError, "Accounting lost or added"):
            reconcile.reconcile_operations(report, self.cases)

    def test_selected_result_must_match_authorized_attempt(self) -> None:
        report = deepcopy(self.report)
        report["primary"]["operations"][200]["requestId"] = "unapproved-replacement"

        with self.assertRaisesRegex(ValueError, "Selected result differs"):
            reconcile.reconcile_operations(report, self.cases)

    def test_unknown_cost_stays_null_while_estimate_is_separate(self) -> None:
        result = reconcile.reconcile_costs(self.report, self.imputation)

        self.assertIsNone(result["recordedOpenaiTotalUsd"])
        self.assertEqual(result["actualUnknownOpenaiCallCount"], 3)
        self.assertEqual(result["estimatedOpenaiTotalUsd"], "14.302339702814")
        self.assertFalse(result["allInclusiveBudgetComplianceVerified"])

    def test_model_call_cannot_be_counted_twice(self) -> None:
        report = deepcopy(self.report)
        calls = report["combinedAccounting"]["input"]["calls"]
        calls.append(deepcopy(calls[0]))

        with self.assertRaisesRegex(ValueError, "Duplicate model-call"):
            reconcile.reconcile_costs(report, self.imputation)

    def test_imputation_cannot_target_a_different_call(self) -> None:
        imputation = deepcopy(self.imputation)
        imputation["imputations"][0]["attemptId"] = "unapproved-target"

        with self.assertRaisesRegex(ValueError, "exactly the unknown calls"):
            reconcile.reconcile_costs(self.report, imputation)

    def test_output_unavailable_cannot_receive_a_judge_score(self) -> None:
        rows = deepcopy(self.rows)
        missing = next(row for row in rows if row["status"] == "OUTPUT_UNAVAILABLE")
        missing["status"] = "SCORED"

        with self.assertRaisesRegex(ValueError, "unavailable output scored"):
            reconcile.reconcile_judge(rows, self.report["primary"]["operations"], self.audit, self.populations)

    def test_selected_judge_session_cannot_be_reused(self) -> None:
        rows = deepcopy(self.rows)
        selected = [row for row in rows if row["taskId"]]
        selected[1]["sessionReference"] = selected[0]["sessionReference"]

        with self.assertRaisesRegex(ValueError, "Duplicate actual judge session"):
            reconcile.reconcile_judge(rows, self.report["primary"]["operations"], self.audit, self.populations)

    def test_binding_tamper_is_rejected(self) -> None:
        with TemporaryDirectory() as directory:
            root = Path(directory)
            path = root / "sealed.json"
            path.write_text('{"status":"FAILED"}\n', encoding="utf-8")
            expected = reconcile.sha256(path)
            path.write_text('{"status":"SCORED"}\n', encoding="utf-8")

            with patch.object(reconcile, "ROOT", root):
                with self.assertRaisesRegex(ValueError, "Changed binding"):
                    reconcile.verify_bindings({"sealed.json": expected}, root)


if __name__ == "__main__":
    unittest.main()
