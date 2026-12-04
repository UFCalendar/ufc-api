"""Results of the last UFC card: winner, method, round and time. Python 3.9+, no dependencies."""
import json
import os
import urllib.request

API = "https://api.ufcalendar.com/v1"
KEY = os.environ["UFCALENDAR_API_KEY"]


def get(path):
    req = urllib.request.Request(API + path, headers={"Authorization": f"Bearer {KEY}"})
    with urllib.request.urlopen(req) as res:
        return json.load(res)


last = get("/events?org=ufc&status=completed&limit=1")["data"][0]
event = get(f"/events/{last['slug']}")["data"]
print(event["title"])
for bout in sorted(event["card"], key=lambda b: b.get("ordering") or 99):
    a, b, result = bout["fighter_a"], bout["fighter_b"], bout.get("result")
    if not result or not result.get("winner_fighter_id"):
        print(f"  {a['name']} vs {b['name']}: {bout['status']}")
        continue
    winner, loser = (a, b) if result["winner_fighter_id"] == a["id"] else (b, a)
    print(f"  {winner['name']} def. {loser['name']} · {result['method']} · R{result['round']} {result['time']}")
