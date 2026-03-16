import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const WebsiteHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <header className="website-header">
      <nav className="website-nav">
        <Link to="/" className="logo">
          <span style={{marginRight: '8px'}}>☁️</span>
          AppStream
        </Link>
        
        <ul className="nav-links">
          <li>
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') && !isActive('/account') ? 'active' : ''}`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/apps" 
              className={`nav-link ${isActive('/apps') ? 'active' : ''}`}
            >
              Apps
            </Link>
          </li>
          <li>
            <Link 
              to="/search" 
              className={`nav-link ${isActive('/search') ? 'active' : ''}`}
            >
              Search
            </Link>
          </li>
          <li>
            <Link 
              to="/appstream" 
              className={`nav-link ${isActive('/appstream') ? 'active' : ''}`}
            >
              AppStream
            </Link>
          </li>
          <li>
            <Link 
              to="/account" 
              className={`nav-link ${isActive('/account') ? 'active' : ''}`}
            >
              Account
            </Link>
          </li>
        </ul>

        <div className="nav-actions">
          <button className="btn-secondary" style={{marginRight: '1rem'}}>
            Sign In
          </button>
          <button className="btn-primary">
            Get Started
          </button>
        </div>

        <button 
          className="mobile-menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>
      </nav>
    </header>
  );
};

export default WebsiteHeader;
