"""Failure tests for the independent EXP-04 verification boundary."""

import hashlib
import json
from pathlib import Path
import tempfile
import unittest

import verify


class VerificationTest(unittest.TestCase):
    def test_modified_analysis_output_is_rejected_before_statistics(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            directory = Path(temporary)
            expected = hashlib.sha256(b"original").hexdigest()
            manifest = {"inputs": {}, "implementation": {}, "outputs": {"data.json": expected}}
            (directory / "manifest.json").write_text(json.dumps(manifest), encoding="utf-8")
            (directory / "data.json").write_bytes(b"changed")

            with self.assertRaisesRegex(ValueError, "Changed outputs: data.json"):
                verify.verify(directory)

    def test_null_is_distinct_from_zero(self) -> None:
        with self.assertRaisesRegex(ValueError, "Null mismatch"):
            verify.close(None, 0)

    def test_changed_case_mean_or_dropped_repetition_is_rejected(self) -> None:
        parents = []
        means = []
        for case in range(120):
            for mode in ("LLM_ONLY", "SINGLE_STAGE", "ADAPTIVE"):
                parents.extend({"caseId": str(case), "mode": mode, "score": {"value": 0.5}}
                               for _ in range(5))
                means.append({"caseId": str(case), "mode": mode, "mean": 0.5,
                              "lowerBound": 0.5, "upperBound": 0.5})

        verify.verify_means(parents, means)

        with self.assertRaisesRegex(ValueError, "five scheduled repetitions"):
            verify.verify_means(parents[1:], means)

        means[0]["mean"] = 0.51

        with self.assertRaisesRegex(ValueError, "Numeric mismatch"):
            verify.verify_means(parents, means)


if __name__ == "__main__":
    unittest.main()
