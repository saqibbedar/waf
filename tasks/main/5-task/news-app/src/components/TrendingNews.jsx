import { trending, liveUpdates, related } from './data';
import Weather from './Weather';

export default function TrendingNews() {
  return (
    <aside className="panel">
      <h2 className="section-title">Most Read</h2>
      <ol className="trending">
        {trending.map((t, i) => <li key={i}><span>{i + 1}</span>{t}</li>)}
      </ol>
      <Weather />
      <h2 className="section-title"><span className="live-dot" /> Live Updates</h2>
      <ul className="live">
        {liveUpdates.map((u) => <li key={u.time}><b>{u.time}</b> {u.text}</li>)}
      </ul>
      <h2 className="section-title">Related</h2>
      <ul className="related">
        {related.map((r) => <li key={r}><a href="#">{r}</a></li>)}
      </ul>
    </aside>
  );
}
