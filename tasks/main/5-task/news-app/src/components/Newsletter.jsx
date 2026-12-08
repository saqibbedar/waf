import { useState } from 'react';

export default function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section className="newsletter">
      <div className="container">
        <h2>Get the morning briefing</h2>
        <p>The top stories delivered to your inbox every day.</p>
        {done ? <p className="thanks">Thanks for subscribing!</p> : (
          <form onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
            <input type="email" required placeholder="Enter your email" />
            <button className="btn">Subscribe</button>
          </form>
        )}
      </div>
    </section>
  );
}
