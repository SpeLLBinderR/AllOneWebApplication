import { useState } from 'react';
import './TopBar.css';

export default function TopBar() {
  const [query, setQuery] = useState('');

  return (
    <header className="topbar">
      <h1 className="topbar-title">Content hub</h1>
      <div className="topbar-search">
        <span className="topbar-search-icon">🔍</span>
        <input
          placeholder="Search anything..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <button className="topbar-bell">🔔</button>
    </header>
  );
}
