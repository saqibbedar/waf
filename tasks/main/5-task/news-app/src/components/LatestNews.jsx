import { latestNews } from "./data";

export default function LatestNews() {
  return (
    <aside className="panel">
      <h2 className="section-title">Latest News</h2>
      {latestNews.map((n) => (
        <article key={n.id} className="latest-item">
          <span className="time">{n.time}</span>
          <h3>{n.title}</h3>
          <p>{n.desc}</p>
        </article>
      ))}
    </aside>
  );
}
