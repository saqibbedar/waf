import { worldNews } from './data';
import NewsCard from './NewsCard';

export default function WorldNews() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">World</h2>
        <div className="grid grid-4">
          {worldNews.map((n) => <NewsCard key={n.id} image={n.image} tag={n.region} title={n.title} />)}
        </div>
      </div>
    </section>
  );
}
