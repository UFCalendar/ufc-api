// The last UFC main event by the numbers: strikes, takedowns, control. Node 18+, no dependencies.
const API = 'https://api.ufcalendar.com/v1';
const headers = { Authorization: `Bearer ${process.env.UFCALENDAR_API_KEY}` };
const get = async (path) => (await (await fetch(API + path, { headers })).json()).data;

const [last] = await get('/events?org=ufc&status=completed&limit=1');
const event = await get(`/events/${last.slug}`);
const main = [...event.card].sort((a, b) => (a.ordering ?? 99) - (b.ordering ?? 99))[0];
const names = { [main.fighter_a.id]: main.fighter_a.name, [main.fighter_b.id]: main.fighter_b.name };
console.log(`${main.fighter_a.name} vs ${main.fighter_b.name} (${event.title})`);
for (const s of await get(`/fights/${main.id}/stats`)) {
  console.log(
    `${(names[s.fighter_id] ?? '?').padEnd(24)} sig ${s.sig_strikes_landed}/${s.sig_strikes_attempted}` +
      `  head ${s.head_landed}  body ${s.body_landed}  leg ${s.leg_landed}` +
      `  TD ${s.takedowns_landed}/${s.takedowns_attempted}  KD ${s.knockdowns}  ctrl ${s.control_time_sec ?? 0}s`,
  );
}
