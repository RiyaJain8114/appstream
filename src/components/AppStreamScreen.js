import React from 'react';

const AppStreamScreen = () => {
  const apps = [
    {
      name: 'Roblox',
      description: 'Adventure · Huge World',
      icon: '🎮',
      iconColor: '#1E90FF'
    },
    {
      name: 'Instagram',
      description: 'Social · Creative',
      icon: '📷',
      iconColor: '#E4405F'
    },
    {
      name: 'TikTok',
      description: 'Video · Entertaining',
      icon: '🎵',
      iconColor: '#000000'
    },
    {
      name: 'CapCut',
      description: 'Video Editor · Pro',
      icon: '🎬',
      iconColor: '#000000'
    },
    {
      name: 'Spotify',
      description: 'Music · Premium',
      icon: '🎶',
      iconColor: '#1DB954'
    },
    {
      name: 'WhatsApp',
      description: 'Messenger · Secure',
      icon: '💬',
      iconColor: '#25D366'
    },
    {
      name: 'Slack',
      description: 'Communicate · Team',
      icon: '💼',
      iconColor: '#4A154B'
    }
  ];

  return (
    <div className="container">
      {/* Status Bar */}
      <div className="status-bar">
        <div className="status-left">
          <span>12:27</span>
        </div>
        <div className="status-right">
          <span>👤</span>
          <span style={{color: '#FF3B30'}}>●</span>
          <span>📶</span>
          <span>📶</span>
          <span>🔋</span>
        </div>
      </div>

      {/* Header */}
      <div className="header">
        <h1>Apps on AppStream</h1>
      </div>

      {/* Section Header */}
      <div className="section-header">
        <h2 className="section-title">Apps on AppStream</h2>
        <a href="#" className="see-all">See All</a>
      </div>

      {/* Apps List */}
      <div className="app-list">
        {apps.map((app, index) => (
          <div className="app-item" key={index}>
            <div 
              className="app-icon" 
              style={{backgroundColor: app.iconColor, color: 'white'}}
            >
              {app.icon}
            </div>
            <div className="app-info">
              <div className="app-name">{app.name}</div>
              <div className="app-description">{app.description}</div>
            </div>
            <button className="open-btn">OPEN</button>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <div className="nav-bar">
        <div className="nav-item">
          <div className="nav-icon">🔍</div>
          <span>Explore</span>
        </div>
        <div className="nav-item active">
          <div className="nav-icon">📱</div>
          <span>Apps</span>
        </div>
        <div className="nav-item">
          <div className="nav-icon">👤</div>
          <span>Account</span>
        </div>
      </div>
    </div>
  );
};

export default AppStreamScreen;
