#!/usr/bin/env bash
# The UFC schedule: every upcoming card with its first bell (UTC). Needs curl and jq.
set -euo pipefail
API=https://api.ufcalendar.com/v1
AUTH="Authorization: Bearer ${UFCALENDAR_API_KEY:?set UFCALENDAR_API_KEY}"
curl -s -H "$AUTH" "$API/events?org=ufc&status=upcoming&order=asc&limit=20" \
  | jq -r '.data[] | "\(.starts_at[0:16])Z  \(.title)\(if .is_ppv then "  [PPV]" else "" end)"'
