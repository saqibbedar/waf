export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">
          <span>N</span><span>E</span><span>W</span><span>S</span>
          <strong>Daily</strong>
        </div>
        <form className="search" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Search news, topics and more" />
          <button type="submit">Search</button>
        </form>
        <div className="auth">
          <button className="btn-outline">Sign In</button>
          <button className="btn">Register</button>
        </div>
      </div>
    </header>
  );
}
