'use client';
import { useState } from 'react';

export default function Header() {
  const [searchVal, setSearchVal] = useState('');

  return (
    <header className="site-header">
      <div className="container header-inner">
        {/* Logo */}
        <a href="/" className="brand">
          <span className="brand-mark">
            <svg width="24" height="24" viewBox="0 0 40 40" fill="none">
              <path d="M10 32L18 10L24 24L29 16L34 32" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <span className="brand-name">
            <span className="brand-quick">Quick</span><span className="brand-toolify">Toolify</span>
          </span>
        </a>

        {/* Nav */}
        <nav className="nav-links">
          <a href="/" className="nav-item nav-active">Home</a>
          <a href="#categories" className="nav-item">Categories</a>
          <a href="#ai-tools" className="nav-item nav-ai">
            AI Tools
            <span className="nav-new-badge">NEW</span>
          </a>
          <a href="#resources" className="nav-item nav-dropdown">
            Resources
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6"/></svg>
          </a>
          <a href="#pricing" className="nav-item">Pricing</a>
          <a href="#about" className="nav-item">About</a>
        </nav>

        {/* Actions */}
        <div className="header-actions">
          <div className="search-wrap">
            <svg className="search-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2.2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input
              className="search-input"
              type="text"
              placeholder="Search tools..."
              value={searchVal}
              onChange={e => setSearchVal(e.target.value)}
            />
          </div>
          <a href="#login" className="btn-login">Login</a>
          <a href="#get-started" className="btn-get-started">Get Started</a>
        </div>
      </div>
    </header>
  );
}
