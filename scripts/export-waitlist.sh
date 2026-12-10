#!/usr/bin/env bash
set -euo pipefail

# Export Phase 0 waitlist signups (with email) and aggregated AMBA zone demand
# (combining email signups + zero-PII anonymous interest) from Cloudflare D1.
#
# Usage:
#   ./scripts/export-waitlist.sh            # Remote production D1 database
#   ./scripts/export-waitlist.sh --local    # Local Wrangler D1 database

MODE="remote"
if [[ "${1:-}" == "--local" ]]; then
  MODE="local"
fi

DB_NAME="${WAITLIST_DB_NAME:-santoahorro-waitlist}"
OUT_DIR="${EXPORT_OUT_DIR:-exports}"
mkdir -p "${OUT_DIR}"

WRANGLER_ARGS=("d1" "execute" "${DB_NAME}" "--json")
if [[ "${MODE}" == "local" ]]; then
  WRANGLER_ARGS+=("--local" "-c" "wrangler.local.toml")
else
  WRANGLER_ARGS+=("--remote")
fi

NOTIFICATIONS_SQL="SELECT email, zone, COALESCE(utm_source, '') AS utm_source, created_at FROM waitlist_notifications ORDER BY created_at ASC;"
SUMMARY_SQL="SELECT zone, SUM(email_signups) AS email_signups, SUM(anonymous_interest) AS anonymous_interest, SUM(email_signups + anonymous_interest) AS total_demand FROM (SELECT zone, COUNT(*) AS email_signups, 0 AS anonymous_interest FROM waitlist_notifications GROUP BY zone UNION ALL SELECT zone, 0 AS email_signups, COUNT(*) AS anonymous_interest FROM waitlist_anonymous_interest GROUP BY zone) GROUP BY zone ORDER BY total_demand DESC, zone ASC;"

NOTIFICATIONS_JSON="$(npx wrangler "${WRANGLER_ARGS[@]}" --command "${NOTIFICATIONS_SQL}")"
SUMMARY_JSON="$(npx wrangler "${WRANGLER_ARGS[@]}" --command "${SUMMARY_SQL}")"

NOTIFICATIONS_JSON="${NOTIFICATIONS_JSON}" OUT_FILE="${OUT_DIR}/waitlist-notifications.csv" python3 - <<'PY'
import csv, json, os

payload = json.loads(os.environ["NOTIFICATIONS_JSON"])
rows = payload[0].get("results", []) if isinstance(payload, list) and payload else []
fields = ["email", "zone", "utm_source", "created_at"]
with open(os.environ["OUT_FILE"], "w", newline="", encoding="utf-8") as fh:
    writer = csv.DictWriter(fh, fieldnames=fields)
    writer.writeheader()
    for row in rows:
        writer.writerow({k: row.get(k, "") for k in fields})
print(f"Wrote {len(rows)} rows -> {os.environ['OUT_FILE']}")
PY

SUMMARY_JSON="${SUMMARY_JSON}" OUT_FILE="${OUT_DIR}/waitlist-zone-summary.csv" python3 - <<'PY'
import csv, json, os

payload = json.loads(os.environ["SUMMARY_JSON"])
rows = payload[0].get("results", []) if isinstance(payload, list) and payload else []
fields = ["zone", "email_signups", "anonymous_interest", "total_demand"]
with open(os.environ["OUT_FILE"], "w", newline="", encoding="utf-8") as fh:
    writer = csv.DictWriter(fh, fieldnames=fields)
    writer.writeheader()
    for row in rows:
        writer.writerow({k: row.get(k, 0) for k in fields})
print(f"Wrote {len(rows)} zone rows -> {os.environ['OUT_FILE']}")
PY
