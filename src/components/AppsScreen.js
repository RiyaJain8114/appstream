import React from 'react';

const AppsScreen = () => {
  const recentApps = [
    {
      name: 'Roblox',
      description: 'Adventure · Huge World',
      icon: '🎮',
      iconColor: '#1E90FF',
      rating: 4.5,
      users: '2M+',
      category: 'Gaming'
    },
    {
      name: 'Instagram',
      description: 'Social · Creative',
      icon: '📷',
      iconColor: '#E4405F',
      rating: 4.8,
      users: '1B+',
      category: 'Social'
    },
    {
      name: 'TikTok',
      description: 'Video · Entertaining',
      icon: '🎵',
      iconColor: '#000000',
      rating: 4.6,
      users: '1B+',
      category: 'Entertainment'
    },
    {
      name: 'CapCut',
      description: 'Video Editor · Pro',
      icon: '🎬',
      iconColor: '#000000',
      rating: 4.4,
      users: '200M+',
      category: 'Productivity'
    },
    {
      name: 'Spotify',
      description: 'Music · Premium',
      icon: '🎶',
      iconColor: '#1DB954',
      rating: 4.7,
      users: '400M+',
      category: 'Music'
    },
    {
      name: 'WhatsApp',
      description: 'Messenger · Secure',
      icon: '💬',
      iconColor: '#25D366',
      rating: 4.5,
      users: '2B+',
      category: 'Communication'
    },
    {
      name: 'Slack',
      description: 'Communicate · Team',
      icon: '💼',
      iconColor: '#4A154B',
      rating: 4.3,
      users: '20M+',
      category: 'Business'
    },
    {
      name: 'Adobe Photoshop',
      description: 'Design · Professional',
      icon: '🎨',
      iconColor: '#31A8FF',
      rating: 4.8,
      users: '30M+',
      category: 'Design'
    }
  ];

  const categories = [
    { name: 'Gaming', icon: '🎮', count: 150 },
    { name: 'Productivity', icon: '💼', count: 89 },
    { name: 'Social', icon: '💬', count: 45 },
    { name: 'Entertainment', icon: '🎬', count: 67 },
    { name: 'Design', icon: '🎨', count: 34 },
    { name: 'Business', icon: '📊', count: 78 }
  ];

  return (
    <div className="main-content">
      {/* Hero Section */}
      <section className="apps-hero">
        <div className="apps-hero-content">
          <h1 className="apps-hero-title">Discover Amazing Apps</h1>
          <p className="apps-hero-subtitle">
            Stream thousands of applications instantly. From productivity tools to entertainment, 
            access everything you need without installation.
          </p>
          <div className="apps-hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-number">1,000+</span>
              <span className="hero-stat-label">Apps Available</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">10M+</span>
              <span className="hero-stat-label">Active Users</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">99.9%</span>
              <span className="hero-stat-label">Uptime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="apps-categories">
        <div className="section-header">
          <h2 className="section-title">Browse by Category</h2>
          <p className="section-subtitle">Find apps that match your needs</p>
        </div>
        <div className="categories-grid">
          {categories.map((category, index) => (
            <div key={index} className="category-card">
              <div className="category-icon">{category.icon}</div>
              <div className="category-info">
                <h3>{category.name}</h3>
                <span>{category.count} apps</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recently Used Section */}
      <section className="recently-used">
        <div className="section-header">
          <div>
            <h2 className="section-title">Recently Used</h2>
            <p className="section-subtitle">Continue where you left off</p>
          </div>
          <button className="btn-secondary">See All</button>
        </div>
        
        <div className="apps-grid">
          {recentApps.slice(0, 6).map((app, index) => (
            <div key={index} className="app-card">
              <div className="app-card-header">
                <div className="app-icon" style={{backgroundColor: app.iconColor}}>
                  {app.icon}
                </div>
                <div className="app-category">{app.category}</div>
              </div>
              <div className="app-card-body">
                <h3 className="app-name">{app.name}</h3>
                <p className="app-description">{app.description}</p>
                <div className="app-meta">
                  <div className="app-rating">
                    <span className="stars">⭐</span>
                    <span>{app.rating}</span>
                  </div>
                  <div className="app-users">{app.users} users</div>
                </div>
              </div>
              <div className="app-card-footer">
                <button className="btn-primary btn-small">Launch Now</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Apps Section */}
      <section className="popular-apps">
        <div className="section-header">
          <div>
            <h2 className="section-title">Popular This Week</h2>
            <p className="section-subtitle">Trending apps in the AppStream community</p>
          </div>
          <button className="btn-secondary">View All</button>
        </div>
        
        <div className="apps-list">
          {recentApps.slice(2, 8).map((app, index) => (
            <div key={index} className="app-list-item">
              <div className="app-list-icon" style={{backgroundColor: app.iconColor}}>
                {app.icon}
              </div>
              <div className="app-list-info">
                <h4 className="app-list-name">{app.name}</h4>
                <p className="app-list-description">{app.description}</p>
                <div className="app-list-meta">
                  <span className="app-list-rating">⭐ {app.rating}</span>
                  <span className="app-list-users">{app.users}</span>
                  <span className="app-list-category">{app.category}</span>
                </div>
              </div>
              <div className="app-list-actions">
                <button className="btn-primary btn-small">Launch</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="apps-cta">
        <div className="cta-content">
          <h2>Can't find what you're looking for?</h2>
          <p>Request any app and we'll make it available on AppStream</p>
          <button className="btn-primary btn-large">Request an App</button>
        </div>
      </section>
    </div>
  );
};

export default AppsScreen;
