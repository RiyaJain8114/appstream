import React, { useState } from 'react';

const AccountSettingsScreen = () => {
  const [familySharing, setFamilySharing] = useState(false);
  const [streamQuality, setStreamQuality] = useState(true);
  const [autoUpdate, setAutoUpdate] = useState(true);
  const [notifications, setNotifications] = useState(false);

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
        <h1>Account</h1>
      </div>

      {/* Family Sharing */}
      <div className="card">
        <div className="settings-item">
          <div>
            <div className="settings-label">Family Sharing</div>
            <div style={{fontSize: 12, color: 'var(--text-secondary)', marginTop: 4}}>
              Share apps with family members
            </div>
          </div>
          <div 
            className={`toggle-switch ${familySharing ? 'active' : ''}`}
            onClick={() => setFamilySharing(!familySharing)}
          >
            <div className="toggle-slider"></div>
          </div>
        </div>
      </div>

      {/* Streaming Engine Settings */}
      <div className="settings-section">
        <h3 style={{fontSize: 16, fontWeight: 600, marginBottom: 15}}>STREAMING ENGINE</h3>
        
        <div className="card">
          <div className="settings-item">
            <div>
              <div className="settings-label">Stream Quality</div>
              <div style={{fontSize: 12, color: 'var(--text-secondary)', marginTop: 4}}>
                High quality streaming
              </div>
            </div>
            <div 
              className={`toggle-switch ${streamQuality ? 'active' : ''}`}
              onClick={() => setStreamQuality(!streamQuality)}
            >
              <div className="toggle-slider"></div>
            </div>
          </div>
          
          <div className="settings-item">
            <div>
              <div className="settings-label">Auto-update Apps</div>
              <div style={{fontSize: 12, color: 'var(--text-secondary)', marginTop: 4}}>
                Update apps automatically
              </div>
            </div>
            <div 
              className={`toggle-switch ${autoUpdate ? 'active' : ''}`}
              onClick={() => setAutoUpdate(!autoUpdate)}
            >
              <div className="toggle-slider"></div>
            </div>
          </div>
        </div>
      </div>

      {/* App Preferences */}
      <div className="settings-section">
        <h3 style={{fontSize: 16, fontWeight: 600, marginBottom: 15}}>APP PREFERENCES</h3>
        
        <div className="card">
          <div className="settings-item">
            <div>
              <div className="settings-label">Push Notifications</div>
              <div style={{fontSize: 12, color: 'var(--text-secondary)', marginTop: 4}}>
                Receive app notifications
              </div>
            </div>
            <div 
              className={`toggle-switch ${notifications ? 'active' : ''}`}
              onClick={() => setNotifications(!notifications)}
            >
              <div className="toggle-slider"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Sign Out Button */}
      <div style={{padding: '0 20px'}}>
        <button className="sign-out-btn">
          Sign Out of AppStream
        </button>
      </div>

      {/* Version Info */}
      <div className="version-info">
        AppStream Version 2.4.1
      </div>

      {/* Bottom Navigation */}
      <div className="nav-bar">
        <div className="nav-item">
          <div className="nav-icon">🔍</div>
          <span>Explore</span>
        </div>
        <div className="nav-item">
          <div className="nav-icon">📱</div>
          <span>Apps</span>
        </div>
        <div className="nav-item active">
          <div className="nav-icon">👤</div>
          <span>Account</span>
        </div>
      </div>
    </div>
  );
};

export default AccountSettingsScreen;
