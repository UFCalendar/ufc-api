# UFC API examples

Runnable examples for getting **UFC data as JSON**: the schedule, results, fight stats, the official rankings on any date since 2013, a fighter's ranking history and consensus odds.

They call the [UFC API](https://www.ufcalendar.com/developers/ufc-api) of the MMA Fight Data API by UFCalendar. The same key and the same schema also cover PFL, OKTAGON, BKFC, RIZIN and KSW (see the [MMA API](https://www.ufcalendar.com/developers/mma-api) page).

There is no official public UFC API. This one is independent and has a free plan: 100 requests a month, no card.

- Free key: https://mmadataapi.com/free-api-key
- Reference with real responses (no key needed to look): https://mmadataapi.com/reference
- Base URL: `https://api.ufcalendar.com/v1` · auth: `Authorization: Bearer <key>`

```bash
export UFCALENDAR_API_KEY=ufcalendar_...
```

| Example | What it prints |
| --- | --- |
| [`curl/ufc-schedule.sh`](curl/ufc-schedule.sh) | Every upcoming UFC card with its start time |
| [`curl/ufc-rankings-on-a-date.sh`](curl/ufc-rankings-on-a-date.sh) | A division's official UFC rankings as they stood on a date (`lightweight 2016-11-14`) |
| [`python/ufc_results.py`](python/ufc_results.py) | Results of the last UFC card: winner, method, round, time |
| [`python/ufc_fighter_rank_history.py`](python/ufc_fighter_rank_history.py) | Every official board a fighter appeared on, newest first |
| [`node/ufc-fight-stats.mjs`](node/ufc-fight-stats.mjs) | The last UFC main event by the numbers: strikes by target, takedowns, control |
| [`node/ufc-odds.mjs`](node/ufc-odds.mjs) | One consensus line per bout on the next card, opening and current (information only, not betting advice) |

The Python and Node examples have no dependencies (Python 3.9+, Node 18+). The curl examples need `jq`.

Sample output of `python/ufc_results.py`:

```
UFC Fight Night: Prochazka vs Stirling
  Navajo Stirling def. Jiri Prochazka · KO/TKO · R2 4:58
  Kevin Vallejos def. Aljamain Sterling · Decision - Unanimous · R3 5:00
  Dan Hooker def. Brian Ortega · Decision - Unanimous · R3 5:00
```

More: round-by-round stats and judges' scorecards in [UFCalendar/mma-api](https://github.com/UFCalendar/mma-api) · [Python SDK](https://mmadataapi.com/sdks/python) (`pip install ufcalendar`) · [TypeScript SDK](https://mmadataapi.com/sdks/typescript) · [MCP server for Claude, ChatGPT and Cursor](https://mmadataapi.com/mcp)

UFCalendar is an independent data aggregator, not affiliated with, endorsed by or licensed by UFC or any other promotion. MIT licensed examples.
