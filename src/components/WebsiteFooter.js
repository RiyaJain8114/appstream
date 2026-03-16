import React from 'react';

const WebsiteFooter = () => {
  return (
    <footer className="website-footer">
      <div style={{maxWidth: '1200px', margin: '0 auto', padding: '0 2rem'}}>
        <p style={{margin: '0 0 1rem 0', color: 'var(--text-secondary)'}}>
          © 2024 AppStream. Cloud Computing Platform.
        </p>
        <div style={{display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap'}}>
          <a href="#" style={{color: 'var(--text-secondary)', textDecoration: 'none'}}>Privacy Policy</a>
          <a href="#" style={{color: 'var(--text-secondary)', textDecoration: 'none'}}>Terms of Service</a>
          <a href="#" style={{color: 'var(--text-secondary)', textDecoration: 'none'}}>Support</a>
          <a href="#" style={{color: 'var(--text-secondary)', textDecoration: 'none'}}>Documentation</a>
        </div>
        <p style={{margin: '1rem 0 0 0', fontSize: '12px', color: 'var(--text-secondary)'}}>
          AppStream Version 2.4.1
        </p>
      </div>
    </footer>
  );
};

export default WebsiteFooter;
