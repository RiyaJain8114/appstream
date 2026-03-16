import React from 'react';

const AccountScreen = () => {
  const metrics = [
    {
      title: 'VRAM Usage',
      value: '77%',
      subtitle: '18.5 GB',
      details: 'RTX 4090 • 24GB',
      progress: 77,
      color: '#007AFF',
      icon: '🖥️'
    },
    {
      title: 'CPU Load',
      value: '45%',
      subtitle: '45%',
      details: 'AMD EPYC • 32C',
      progress: 45,
      color: '#5856D6',
      icon: '⚙️'
    },
    {
      title: 'NVMe I/O',
      value: '60%',
      subtitle: '2.4 GB/s',
      details: 'Read/Write',
      progress: 60,
      color: '#FF9500',
      icon: '💾'
    },
    {
      title: 'Network',
      value: '82%',
      subtitle: '8.2 Gbps',
      details: '10 Gbps Link',
      progress: 82,
      color: '#34C759',
      icon: '🌐'
    }
  ];

  return (
    <div className="main-content">
      <div style={{maxWidth: '800px', margin: '0 auto'}}>
        {/* Header */}
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
          <h1 style={{fontSize: '2rem', fontWeight: '700'}}>Account</h1>
        </div>

        {/* Profile Card */}
        <div className="card" style={{marginBottom: '2rem'}}>
          <div className="profile-card">
            <div className="profile-avatar">O</div>
            <div className="profile-info">
              <h2>Om</h2>
              <p>
                om@appstream.online
                <span className="pro-badge">PRO</span>
              </p>
            </div>
          </div>
        </div>

        {/* Cloud Compute Rig Section */}
        <div style={{marginBottom: '2rem'}}>
          <h3 style={{fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.5rem'}}>CLOUD COMPUTE RIG</h3>
          
          <div className="connection-status" style={{marginBottom: '2rem'}}>
            <div className="status-badge">
              <span className="status-dot"></span>
              Instance Alpha-9 Connected
            </div>
            <button style={{background: 'none', border: 'none', fontSize: 20, cursor: 'pointer'}}>☰</button>
          </div>

          {/* Metrics Grid */}
          <div className="metrics-grid">
            {metrics.map((metric, index) => (
              <div className="metric-card" key={index}>
                <div className="metric-header">
                  <div className="metric-icon">{metric.icon}</div>
                </div>
                <div className="metric-value">{metric.value}</div>
                <div className="metric-subtitle">{metric.subtitle}</div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{width: `${metric.progress}%`, backgroundColor: metric.color}}
                  ></div>
                </div>
                <div className="metric-details">{metric.details}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountScreen;
