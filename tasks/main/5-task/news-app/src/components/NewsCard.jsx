export default function NewsCard({ image, tag, title, desc }) {
  return (
    <article className="card">
      <img src={image} alt={title} />
      <div className="card-body">
        {tag && <span className="tag">{tag}</span>}
        <h3>{title}</h3>
        {desc && <p>{desc}</p>}
      </div>
    </article>
  );
}
