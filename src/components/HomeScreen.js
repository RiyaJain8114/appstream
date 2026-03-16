import React from 'react';

const HomeScreen = () => {
  return (
    <div className="main-content">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Stream Any App, Anywhere
          </h1>
          <p className="hero-subtitle">
            Experience the power of cloud computing with AppStream. Run demanding applications 
            on any device without hardware limitations. Access your favorite software instantly 
            with our high-performance streaming platform.
          </p>
          <div className="hero-actions">
            <button className="btn-primary btn-large">
              Start Free Trial
            </button>
            <button className="btn-secondary btn-large">
              Watch Demo
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">10M+</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
            <div className="stat">
              <div className="stat-number">50+</div>
              <div className="stat-label">Apps Available</div>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-graphic">
            <div style={{fontSize: '8rem', textAlign: 'center', opacity: 0.1}}>
              ☁️
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">Why Choose AppStream?</h2>
          <p className="section-subtitle">
            Built for performance, designed for simplicity. Experience the future of cloud computing.
          </p>
        </div>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Lightning Fast</h3>
            <p>Experience lag-free streaming with our optimized global infrastructure and cutting-edge technology.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎮</div>
            <h3>Gaming Ready</h3>
            <p>Play AAA games and run graphics-intensive applications with RTX 4090 performance in the cloud.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Enterprise Security</h3>
            <p>Your data is protected with bank-level encryption and compliance with global security standards.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Cost Effective</h3>
            <p>Pay only for what you use. No expensive hardware purchases or maintenance costs required.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌍</div>
            <h3>Global Access</h3>
            <p>Access your applications from anywhere in the world with our distributed cloud infrastructure.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔄</div>
            <h3>Instant Setup</h3>
            <p>Get started in minutes. No installation, no configuration, just pure cloud computing power.</p>
          </div>
        </div>
      </section>

      {/* Apps Showcase */}
      <section className="apps-showcase">
        <div className="section-header">
          <h2 className="section-title">Popular Apps on AppStream</h2>
          <p className="section-subtitle">
            Stream your favorite applications instantly
          </p>
        </div>
        
        <div className="apps-grid">
          {[
            {name: 'Adobe Photoshop', category: 'Design', icon: '🎨', color: '#31A8FF'},
            {name: 'AutoCAD', category: 'Engineering', icon: '🏗️', color: '#E51120'},
            {name: 'Blender', category: '3D Modeling', icon: '🎬', color: '#F5792A'},
            {name: 'Visual Studio', category: 'Development', icon: '💻', color: '#5C2D91'},
            {name: 'Roblox', category: 'Gaming', icon: '🎮', color: '#1E90FF'},
            {name: 'Spotify', category: 'Music', icon: '🎵', color: '#1DB954'},
            {name: 'Zoom', category: 'Communication', icon: '📹', color: '#2D8CFF'},
            {name: 'Microsoft Office', category: 'Productivity', icon: '📄', color: '#E73225'}
          ].map((app, index) => (
            <div key={index} className="app-showcase-card">
              <div className="app-showcase-icon" style={{backgroundColor: app.color}}>
                {app.icon}
              </div>
              <div className="app-showcase-info">
                <h4>{app.name}</h4>
                <p>{app.category}</p>
              </div>
              <button className="btn-primary btn-small">Launch</button>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section">
        <div className="section-header">
          <h2 className="section-title">Simple, Transparent Pricing</h2>
          <p className="section-subtitle">
            Choose the plan that fits your needs
          </p>
        </div>
        
        <div className="pricing-grid">
          <div className="pricing-card">
            <div className="pricing-header">
              <h3>Starter</h3>
              <div className="pricing-price">
                <span className="price">$9</span>
                <span className="period">/month</span>
              </div>
            </div>
            <ul className="pricing-features">
              <li>✓ 50 hours streaming</li>
              <li>✓ Basic apps access</li>
              <li>✓ 1080p quality</li>
              <li>✓ Email support</li>
            </ul>
            <button className="btn-secondary">Get Started</button>
          </div>

          <div className="pricing-card featured">
            <div className="pricing-badge">Most Popular</div>
            <div className="pricing-header">
              <h3>Professional</h3>
              <div className="pricing-price">
                <span className="price">$29</span>
                <span className="period">/month</span>
              </div>
            </div>
            <ul className="pricing-features">
              <li>✓ 200 hours streaming</li>
              <li>✓ All apps access</li>
              <li>✓ 4K quality</li>
              <li>✓ Priority support</li>
              <li>✓ Team collaboration</li>
            </ul>
            <button className="btn-primary">Get Started</button>
          </div>

          <div className="pricing-card">
            <div className="pricing-header">
              <h3>Enterprise</h3>
              <div className="pricing-price">
                <span className="price">Custom</span>
              </div>
            </div>
            <ul className="pricing-features">
              <li>✓ Unlimited streaming</li>
              <li>✓ Custom apps</li>
              <li>✓ 8K quality</li>
              <li>✓ 24/7 support</li>
              <li>✓ SLA guarantee</li>
              <li>✓ Custom integration</li>
            </ul>
            <button className="btn-secondary">Contact Sales</button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Transform Your Workflow?</h2>
          <p>Join millions of users who are already streaming their favorite apps in the cloud.</p>
          <button className="btn-primary btn-large">Start Your Free Trial</button>
        </div>
      </section>
    </div>
  );
};

export default HomeScreen;
