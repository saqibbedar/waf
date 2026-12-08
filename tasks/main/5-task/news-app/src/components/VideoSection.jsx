import { videos } from './data';

export default function VideoSection() {
  return (
    <section className="section dark">
      <div className="container">
        <h2 className="section-title">Video</h2>
        <div className="grid grid-4">
          {videos.map((v) => (
            <article key={v.id} className="video-card">
              <div className="thumb">
                <img src={v.image} alt={v.title} />
                <span className="play">▶ {v.duration}</span>
              </div>
              <h3>{v.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
