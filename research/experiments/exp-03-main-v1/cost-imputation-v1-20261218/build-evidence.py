"""Build the user-authorized OpenAI cost estimate from sealed retry evidence."""

from datetime import datetime, timezone
from decimal import Decimal, ROUND_HALF_EVEN, localcontext
from pathlib import Path
import hashlib
import json


ROOT = Path(__file__).resolve().parents[4]
OUTPUT = Path(__file__).resolve().parent
SOURCE = OUTPUT.parent / "primary-retry-v1-20261218"
DOCUMENT = ROOT / "docs/research/EXP-03-cost-imputation-v1.md"
QUANTUM = Decimal("0.000000000001")


def load(path: Path) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def save(path: Path, value: object) -> None:
    with path.open("x", encoding="utf-8") as stream:
        json.dump(value, stream, ensure_ascii=False, indent=2)
        stream.write("\n")


def verify_source() -> int:
    manifest = load(SOURCE / "evidence-manifest.json")

    for path, expected in manifest["files"].items():
        assert sha256(SOURCE / path) == expected, path

    for path, expected in manifest["externalBindings"].items():
        assert sha256(Path(path)) == expected, path

    return len(manifest["files"]) + len(manifest["externalBindings"])


def main() -> None:
    source_bindings = verify_source()
    report = load(SOURCE / "report.json")
    source_summary = load(SOURCE / "summary.json")
    calls = [
        row for row in report["combinedAccounting"]["input"]["calls"]
        if row["accounting"]["provider"] == "openai"
        and row["accounting"]["phase"] == "ONLINE"
    ]
    known = [row for row in calls if row["accounting"]["cost"]["totalUsd"] is not None]
    unknown = [row for row in calls if row["accounting"]["cost"]["totalUsd"] is None]
    assert len(calls) == 2405 and len(known) == 2402 and len(unknown) == 3
    assert len({row["accounting"]["attemptId"] for row in calls}) == len(calls)

    selected_229 = next(row for row in report["primarySelections"] if row["position"] == 229)
    assert selected_229["result"]["outcome"] == "DOMAIN_VALID_SUCCESS"
    execution_229 = next(row for row in report["executions"] if row["originalPosition"] == 229)
    replacement_calls = [
        row for row in known
        if row["executionId"] == execution_229["inspection"]["correlation"]["executionId"]
    ]
    assert len(replacement_calls) == 1
    replacement_call = replacement_calls[0]
    last_success_cost = Decimal(replacement_call["accounting"]["cost"]["totalUsd"])
    assert last_success_cost == Decimal("0.0383105")

    original_229 = report["originalPrimary"]["operations"][228]
    original_1887 = report["originalPrimary"]["operations"][1886]
    historical_229 = next(row for row in report["historicalSecondaryRetries"] if row["position"] == 229)
    targets = {
        original_229["result"]["body"]["response"]["executionId"]: (229, "ORIGINAL", original_229["requestId"]),
        historical_229["executionId"]: (229, "HISTORICAL_RETRY_1", historical_229["requestId"]),
        original_1887["result"]["body"]["response"]["executionId"]: (1887, "ORIGINAL", original_1887["requestId"]),
    }
    assert {row["executionId"] for row in unknown} == set(targets)
    latest_timestamp = replacement_call["accounting"]["timestamp"]
    same_operation_execution_ids = {
        execution_id for execution_id, target in targets.items() if target[0] == 229
    } | {replacement_call["executionId"]}
    assert len(same_operation_execution_ids) == 3
    assert all(
        row["accounting"]["timestamp"] <= latest_timestamp
        for row in calls if row["executionId"] in same_operation_execution_ids
    )

    with localcontext() as context:
        context.prec = 50
        known_sum = sum((Decimal(row["accounting"]["cost"]["totalUsd"]) for row in known), Decimal(0))
        assert known_sum == Decimal(report["combinedOpenai"]["cost"]["knownSubtotalUsd"])
        mean = (known_sum / len(known)).quantize(QUANTUM, rounding=ROUND_HALF_EVEN)
        replacements = []

        for row in unknown:
            position, role, request_id = targets[row["executionId"]]
            estimate = last_success_cost if position == 229 else mean
            replacements.append({
                "position": position,
                "originalBatch": (position - 1) // 100 + 1,
                "positionWithinBatch": (position - 1) % 100 + 1,
                "attemptRole": role,
                "executionId": row["executionId"],
                "requestId": request_id,
                "attemptId": row["accounting"]["attemptId"],
                "recordedCostUsd": None,
                "imputedCostUsd": str(estimate),
                "method": "LAST_SUCCESS_SAME_OPERATION" if position == 229 else "MEAN_KNOWN_OPENAI_ONLINE_CALLS",
                "referenceAttemptId": replacement_call["accounting"]["attemptId"] if position == 229 else None,
                "referenceRequestId": selected_229["requestId"] if position == 229 else None,
            })

        imputed_sum = sum((Decimal(row["imputedCostUsd"]) for row in replacements), Decimal(0))
        total = known_sum + imputed_sum
        # Each real call remains in the inventory once, with an estimate only for missing cost.
        imputed_by_id = {row["attemptId"]: Decimal(row["imputedCostUsd"]) for row in replacements}
        projected_sum = sum((
            Decimal(row["accounting"]["cost"]["totalUsd"])
            if row["accounting"]["cost"]["totalUsd"] is not None
            else imputed_by_id[row["accounting"]["attemptId"]]
            for row in calls
        ), Decimal(0))
        assert total == projected_sum == Decimal("14.302339702814")
        assert len(imputed_by_id) == 3 and len(replacements) == 3

    decision = {
        "schemaVersion": "exp-03-cost-imputation-v1-decision-v1",
        "authorizedDate": "2026-12-18",
        "instructionVerbatim": "Posisi 229 dari batch 3 sebelumnya sudah berhasil di-retry, apakah kamu tidak mencatat biayanya? Gunakan biaya dari attempt terakhir yang berhasil. Untuk posisi 1887 dari batch 87, gunakan mean dari biaya inference OpenAI",
        "positionClarification": "1887 = batch 19, posisi dalam batch 87",
        "scope": "ESTIMATE_ALL_THREE_HISTORICAL_UNKNOWN_OPENAI_CALLS",
        "position229": "Use latest successful same-operation call cost for each of two unknown historical calls; latest successful call remains counted once separately",
        "position1887": "Arithmetic mean across 2402 observed-cost OpenAI ONLINE calls, including successful/failed/retry calls with known cost; exclude unknown and imputed values",
        "meanPrecisionUsd": "0.000000000001",
        "meanRounding": "ROUND_HALF_EVEN",
        "recordedUsageAndCostPreserved": True,
        "historicalBudgetReservationsPreserved": True,
        "postMainCostAnalysisAmendment": True,
        "providerCalls": 0,
    }
    summary = {
        "schemaVersion": "exp-03-cost-imputation-v1-summary-v1",
        "costAnalysisVersion": "exp-03-cost-imputation-v1",
        "primaryAnalysisVersion": report["primaryAnalysisVersion"],
        "postMainCostAnalysisAmendment": True,
        "sourceReport": str((SOURCE / "report.json").relative_to(ROOT)),
        "recordedOpenaiCost": report["combinedOpenai"]["cost"],
        "openaiCost": {
            "currency": "USD", "status": "ESTIMATED_WITH_IMPUTATION",
            "totalUsd": str(total), "knownSubtotalUsd": str(known_sum),
            "imputedSubtotalUsd": str(imputed_sum),
            "callCount": len(calls), "knownCostCallCount": len(known),
            "imputedCallCount": len(replacements), "remainingUnimputedCallCount": 0,
            "actualUnknownCallCount": len(unknown),
        },
        "meanReference": {
            "numeratorKnownCostUsd": str(known_sum), "denominatorCallCount": len(known),
            "meanCostUsd": str(mean), "includesImputedValues": False,
            "population": "ALL_OBSERVED_COST_OPENAI_ONLINE_CALLS_INCLUDING_RETRIES",
        },
        "imputations": replacements,
        "amendedOperationOutcomes": source_summary["amendedOperationOutcomes"],
        "amendedParentOutcomes": source_summary["amendedParentOutcomes"],
        "historicalBudgetUnchanged": source_summary["budget"],
        "hfCostsImputed": False, "usageImputed": False, "providerCalls": 0,
    }

    save(OUTPUT / "decision.json", decision)
    save(OUTPUT / "summary.json", summary)
    document = f"""# EXP-03: imputasi biaya OpenAI historis

Tanggal: 18 Desember 2026. Task: EXP-03. Versi biaya: `exp-03-cost-imputation-v1`.

Atas instruksi pengguna, total biaya analisis OpenAI kini diestimasi sebesar
USD{total}. Known subtotal USD{known_sum} ditambah imputasi USD{imputed_sum}.
Seluruh 2.405 panggilan tetap dihitung, termasuk attempt asli dan retry.

Untuk posisi 229 batch 3, biaya attempt terakhir yang sukses adalah
USD{last_success_cost}, berdasarkan tarif dan usage pada retry primer revisi.
Angka ini dipakai untuk masing-masing dari dua attempt historis yang biayanya
unknown. Biaya retry sukses itu sendiri sudah ada dalam known subtotal dan
tetap dihitung satu kali. Penggantian kedua nilai unknown merupakan estimasi
biaya attempt lama, bukan pengukuran ulang usage.

Posisi 1887 berada di batch 19, urutan ke-87. Satu biaya unknown pada attempt
aslinya memakai mean USD{mean} per panggilan: USD{known_sum} / {len(known)}
panggilan OpenAI ONLINE yang biayanya diketahui. Populasi mencakup semua
operasi dan retry dengan biaya tersedia; nilai unknown dan hasil imputasi
tidak masuk perhitungan mean. Mean dibulatkan ke 12 desimal USD dengan
ROUND_HALF_EVEN. Ini mean per panggilan, bukan per komponen tarif atau parent.

`summary.json.openaiCost.totalUsd` adalah total estimasi setelah imputasi,
dengan status `ESTIMATED_WITH_IMPUTATION`. `recordedOpenaiCost` mempertahankan
total null dan tiga biaya unknown pada data sumber. Usage/token tidak diisi
dengan data sintetis. Biaya HF tetap unknown dan tidak termasuk estimasi ini.
Reservasi serta guard budget historis tetap sesuai receipt saat eksekusi.

Ini perubahan analisis biaya setelah main berdasarkan keputusan pengguna.
Nilai imputasi tidak menyatakan tagihan provider telah direkonsiliasi.
Hasil primer revisi tetap 2.333 sukses/67 POST_VALIDATION_FAILED operasi dan
1.733 sukses/67 FAILED parent. Manifest frozen serta arsip sebelumnya tetap
menjadi bukti historis; dokumen ini menjadi tambahan metode analisis biaya.

Verifikasi offline mencocokkan seluruh hash sumber, memastikan tepat tiga
attempt unknown diberi estimasi, memakai biaya terbaru pada posisi 229,
menghitung ulang total dari seluruh call tanpa duplikasi, serta memastikan
mean mengecualikan nilai imputasi. Tidak ada panggilan provider baru.

- [Ringkasan biaya setelah imputasi](../../research/experiments/exp-03-main-v1/cost-imputation-v1-20261218/summary.json).
- [Keputusan dan metode](../../research/experiments/exp-03-main-v1/cost-imputation-v1-20261218/decision.json).
- [Verifikasi](../../research/experiments/exp-03-main-v1/cost-imputation-v1-20261218/verification.json).
- [Primer revisi dan biaya sumber](EXP-03-primary-retry-v1.md).
"""
    with DOCUMENT.open("x", encoding="utf-8") as stream:
        stream.write(document)

    assert verify_source() == source_bindings
    save(OUTPUT / "verification.json", {
        "schemaVersion": "exp-03-cost-imputation-v1-verification-v1",
        "checkedAt": datetime.now(timezone.utc).isoformat(), "status": "PASS",
        "sourceBindingsVerifiedBeforeAndAfter": source_bindings,
        "sourceUnchanged": True, "sourceUnknownCostsRetained": 3,
        "lastSuccess229CostUsd": str(last_success_cost),
        "lastSuccess229ChronologyVerified": True,
        "exactThreeAuthorizedUnknownAttemptIds": True,
        "meanExcludesUnknownAndImputedCalls": True,
        "allCallProjectedSumMatchesSubtotalPlusImputation": True,
        "callCountPreservedWithoutDuplicates": len(calls),
        "budgetAndPrimaryOutcomesUnchanged": True, "providerCalls": 0,
    })
    files = {
        str(path.relative_to(OUTPUT)): sha256(path)
        for path in sorted(OUTPUT.iterdir()) if path.is_file()
    }
    save(OUTPUT / "evidence-manifest.json", {
        "schemaVersion": "exp-03-cost-imputation-v1-evidence-v1",
        "createdAt": datetime.now(timezone.utc).isoformat(), "files": files,
        "externalBindings": {str(DOCUMENT.relative_to(ROOT)): sha256(DOCUMENT)},
        "sourceEvidenceManifest": str((SOURCE / "evidence-manifest.json").relative_to(ROOT)),
        "sourceEvidenceManifestSha256": sha256(SOURCE / "evidence-manifest.json"),
        "status": "COST_IMPUTATION_COMPLETE",
    })
    print(json.dumps(summary["openaiCost"], indent=2))


if __name__ == "__main__":
    main()
