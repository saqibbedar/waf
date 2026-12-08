import { useState } from 'react';
import { categories } from './data';

export default function Navbar() {
  const [active, setActive] = useState('Home');
  return (
    <nav className="navbar">
      <ul className="container">
        {categories.map((c) => (
          <li key={c}>
            <a href="#" className={active === c ? 'active' : ''} onClick={(e) => { e.preventDefault(); setActive(c); }}>
              {c}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
