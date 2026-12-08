import { techNews, businessNews } from './data';
import NewsCard from './NewsCard';

export default function TechBusiness() {
  return (
    <section className="section alt">
      <div className="container grid grid-2">
        <div>
          <h2 className="section-title">Technology</h2>
          <div className="grid grid-2">{techNews.map((n) => <NewsCard key={n.id} tag="Tech" {...n} />)}</div>
        </div>
        <div>
          <h2 className="section-title">Business</h2>
          <div className="grid grid-2">{businessNews.map((n) => <NewsCard key={n.id} tag="Business" {...n} />)}</div>
        </div>
      </div>
    </section>
  );
}
