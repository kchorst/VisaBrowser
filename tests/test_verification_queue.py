import sys
import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from verification_queue import build, classify_rule


class VerificationQueueTests(unittest.TestCase):
    def test_all_passports_and_unique_destinations_scanned(self):
        rows, missing, stats = build()
        self.assertEqual(stats["passport_profiles"], 207)
        self.assertEqual(stats["source_files_loaded"], 202)
        # Independently enumerate the snapshot instead of pinning a historical count.
        data = ROOT / "site" / "data"
        index = json.loads((data / "index.json").read_text())
        expected = {(passport, dest) for passport in index["passports"]
                    if index["sources"][passport].get("lastSuccess")
                    for dest in json.loads((data / "passports" / f"{passport}.json").read_text())["rules"]}
        self.assertGreaterEqual(len(expected), 46929)  # current published coverage floor
        self.assertEqual(stats["unique_rule_pairs"], len(expected))
        self.assertEqual({(r["passport"], r["destination"]) for r in rows}, expected)
        self.assertEqual(len(missing), 5)
        self.assertEqual(len({(r["passport"], r["destination"]) for r in rows}), len(rows))
        self.assertEqual(sum(stats["priority_counts"].values()), len(rows))

    def test_known_official_finding_is_prioritized(self):
        rows, _, _ = build()
        by_id = {(r["passport"], r["destination"]): r for r in rows}
        for pair in [("KW", "NZ"), ("BNO", "GB"), ("CG", "KE")]:
            self.assertIn(pair, by_id)
            self.assertEqual(by_id[pair]["priority"], "P0")
            self.assertIn("official-evidence", by_id[pair]["reason_codes"])
        uk = by_id[("US", "GB")]
        risk = ("free-electronic-authority-label" if "free" in uk["source_options"].split(";")
                else "unclassified-electronic-authority-label")
        self.assertIn(risk, uk["reason_codes"])
        self.assertIn("official-evidence:uk-eta-fee-and-eligibility", uk["reason_codes"])
        self.assertIn("free-with-entry-steps",
                      by_id[("US", "MX")]["reason_codes"])

    def test_rank_is_conservative_and_deduplicated(self):
        src = {"lastSuccess": "2026-11-17", "url": "https://en.wikipedia.org/wiki/X"}
        rule = {
            "options": ["free"],
            "sourceText": "Electronic Travel Authorisation",
            "flags": ["Electronic travel authorization"],
            "notes": ["Fee is USD 40, valid until 2027"],
        }
        priority, score, flags = classify_rule("ZZ", "YY", src, rule)
        self.assertEqual(priority, "P1")
        self.assertEqual(len(flags), len(set(flags)))
        self.assertIn("fee-needs-current-verification", flags)
        self.assertIn("time-sensitive-description", flags)
        self.assertIn("free-electronic-authority-label", flags)
        priority, _, flags = classify_rule("ZZ", "YY", src, {
            "reason": "Unclassified", "sourceText": "Electronic Travel Authorisation"})
        self.assertEqual(priority, "P1")
        self.assertIn("unclassified-electronic-authority-label", flags)
        self.assertNotIn("free-electronic-authority-label", flags)


if __name__ == "__main__":
    unittest.main()
