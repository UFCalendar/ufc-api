"""A fighter's UFC ranking history, newest first: every official board they appeared on.

    python ufc_fighter_rank_history.py islam-makhachev

Python 3.9+, no dependencies. Rank 0 is the champion.
"""
import json
import os
import sys
import urllib.request

API = "https://api.ufcalendar.com/v1"
KEY = os.environ["UFCALENDAR_API_KEY"]
slug = sys.argv[1] if len(sys.argv) > 1 else "islam-makhachev"

req = urllib.request.Request(
    f"{API}/fighters/{slug}/rankings?limit=50", headers={"Authorization": f"Bearer {KEY}"}
)
with urllib.request.urlopen(req) as res:
    rows = json.load(res)["data"]

for row in rows:
    if row["board"] != "official":
        continue
    place = "champion" if row["is_champion"] else f"#{row['rank']}"
    print(f"{row['snapshot_date']}  {row['division']:<24} {place}")
