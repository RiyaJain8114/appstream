import React from 'react';
import { Routes, Route } from 'react-router-dom';
import WebsiteHeader from './components/WebsiteHeader';
import WebsiteFooter from './components/WebsiteFooter';
import HomeScreen from './components/HomeScreen';
import AccountScreen from './components/AccountScreen';
import AppsScreen from './components/AppsScreen';
import SearchScreen from './components/SearchScreen';
import AppStreamScreen from './components/AppStreamScreen';
import AccountSettingsScreen from './components/AccountSettingsScreen';

function App() {
  return (
    <div className="website-container">
      <WebsiteHeader />
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/account" element={<AccountScreen />} />
          <Route path="/apps" element={<AppsScreen />} />
          <Route path="/search" element={<SearchScreen />} />
          <Route path="/appstream" element={<AppStreamScreen />} />
          <Route path="/settings" element={<AccountSettingsScreen />} />
        </Routes>
      </main>
      
      <WebsiteFooter />
    </div>
  );
}

export default App;
