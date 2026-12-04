// Consensus odds for the next UFC card: one line per bout, opening and current.
// Information only, not betting advice. Node 18+, no dependencies.
const API = 'https://api.ufcalendar.com/v1';
const headers = { Authorization: `Bearer ${process.env.UFCALENDAR_API_KEY}` };
const get = async (path) => (await (await fetch(API + path, { headers })).json()).data;
const price = (n) => (n > 0 ? `+${n}` : `${n}`);

const [next] = await get('/events?org=ufc&status=upcoming&order=asc&limit=1');
const { event, fights } = await get(`/events/${next.slug}/odds`);
console.log(event.title);
for (const f of fights) {
  const line = f.consensus;
  if (!line) {
    console.log(`  ${f.fighter_a.name} vs ${f.fighter_b.name}: no line yet`);
    continue;
  }
  const open = f.opening ? `  (opened ${price(f.opening.a.american)} / ${price(f.opening.b.american)})` : '';
  console.log(
    `  ${f.fighter_a.name} ${price(line.a.american)}  vs  ${f.fighter_b.name} ${price(line.b.american)}${open}`,
  );
}
