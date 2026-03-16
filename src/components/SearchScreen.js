import React, { useState } from 'react';

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'Top Downloaded Apps',
    'Top Downloaded Games',
    'Top-Selling Apps',
    'Top-Selling Games',
    'Productivity',
    'Action Games'
  ];

  return (
    <div className="main-content">
      <div style={{maxWidth: '800px', margin: '0 auto'}}>
        {/* Header */}
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
          <h1 style={{fontSize: '2rem', fontWeight: '700'}}>Search</h1>
        </div>

        {/* Search Bar */}
        <div className="search-container" style={{marginBottom: '2rem'}}>
          <input
            type="text"
            className="search-bar"
            placeholder="Search apps and games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{width: '100%', padding: '1rem', fontSize: '16px', borderRadius: '12px'}}
          />
        </div>

        {/* Suggested Section */}
        <div className="suggested-section" style={{marginBottom: '2rem'}}>
          <h3 style={{fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.5rem'}}>Suggested</h3>
          
          <div className="suggested-card" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '16px', padding: '2rem', color: 'white', marginBottom: '2rem'}}>
            <div className="suggested-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem'}}>
              <div>
                <div className="suggested-title" style={{fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem'}}>Google Gemini</div>
                <div className="suggested-subtitle" style={{fontSize: '1rem', opacity: 0.9}}>Your AI assistant</div>
              </div>
              <div style={{fontSize: '4rem'}}>✨</div>
            </div>
            <button className="suggested-btn" style={{backgroundColor: 'white', color: '#667eea', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '25px', fontSize: '14px', fontWeight: 600, cursor: 'pointer'}}>GET</button>
          </div>
        </div>

        {/* Browse All Categories */}
        <div style={{marginBottom: '2rem'}}>
          <h3 style={{fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.5rem'}}>Browse All Categories</h3>
          
          <div className="categories-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem'}}>
            {categories.map((category, index) => (
              <button className="category-btn" key={index} style={{backgroundColor: 'var(--card-background)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1rem', textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s', fontSize: '14px', fontWeight: 500}}>
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchScreen;
