import { featured, newsCards } from './data';
import NewsCard from './NewsCard';

export default function FeaturedNews() {
  return (
    <section className="panel center">
      <article className="featured">
        <img src={featured.image} alt={featured.title} />
        <h1>{featured.title}</h1>
        <p>{featured.desc}</p>
        <span className="meta">{featured.author} · {featured.time}</span>
      </article>
      <div className="grid grid-2">
        {newsCards.map((c) => <NewsCard key={c.id} {...c} />)}
      </div>
    </section>
  );
}
