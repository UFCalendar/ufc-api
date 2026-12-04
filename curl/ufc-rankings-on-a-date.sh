#!/usr/bin/env bash
# The official UFC rankings as they stood on any date since 2013.
#   ./ufc-rankings-on-a-date.sh lightweight 2016-11-14
# Rank 0 is the champion. Needs curl and jq.
set -euo pipefail
API=https://api.ufcalendar.com/v1
AUTH="Authorization: Bearer ${UFCALENDAR_API_KEY:?set UFCALENDAR_API_KEY}"
division=${1:-lightweight}
date=${2:-2016-11-14}
curl -s -H "$AUTH" "$API/rankings/ufc/$division?date=$date" \
  | jq -r '"UFC \(.data.division), board of \(.data.snapshot_date)", (.data.entries[] | "\(if .is_champion then " C" else (.rank | tostring | if length < 2 then " " + . else . end) end)  \(.name)")'
