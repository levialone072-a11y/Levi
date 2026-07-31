import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';
import { useAuth } from './context/AuthContext';

export default function App() {
  const [currentView, setCurrentView] = useState('portfolio'); // 'portfolio' | 'admin'
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [settingsData, setSettingsData] = useState(null);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  const { isAuthenticated } = useAuth();

  const fetchPortfolioData = async () => {
    try {
      const [settingsRes, certsRes] = await Promise.all([
        fetch('/api/settings'),
        fetch('/api/certificates')
      ]);

      if (settingsRes.ok) {
        const settingsJson = await settingsRes.json();
        setSettingsData(settingsJson);
      }

      if (certsRes.ok) {
        const certsJson = await certsRes.json();
        setCertificates(certsJson);
      }
    } catch (err) {
      console.error('Error loading portfolio data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolioData();
  }, []);

  const handleOpenAdminLogin = () => {
    if (isAuthenticated) {
      setCurrentView('admin');
    } else {
      setIsAdminModalOpen(true);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-semibold tracking-wider text-slate-400">Loading Portfolio Experience...</p>
        </div>
      </div>
    );
  }

  const settings = settingsData?.settings || {};
  const skills = settingsData?.skills || [];
  const experience = settingsData?.experience || [];
  const education = settingsData?.education || [];

  return (
    <div className="min-h-screen flex flex-col selection:bg-cyan-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        onOpenAdmin={handleOpenAdminLogin}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />

      {/* Main Content Router View */}
      {currentView === 'admin' && isAuthenticated ? (
        <AdminDashboard
          onExitAdmin={() => setCurrentView('portfolio')}
          initialSettings={settings}
          certificates={certificates}
          onRefreshData={fetchPortfolioData}
        />
      ) : (
        <main className="flex-grow">
          <Hero settings={settings} />
          <About
            settings={settings}
            skills={skills}
            experience={experience}
            education={education}
          />
          <Certificates certificates={certificates} />
          <Contact settings={settings} />
        </main>
      )}

      {/* Public Footer */}
      {currentView === 'portfolio' && (
        <Footer
          onOpenAdmin={handleOpenAdminLogin}
          settings={settings}
        />
      )}

      {/* Admin Auth Modal */}
      {isAdminModalOpen && (
        <AdminLogin
          onClose={() => setIsAdminModalOpen(false)}
          onSuccess={() => {
            setIsAdminModalOpen(false);
            setCurrentView('admin');
          }}
        />
      )}
    </div>
  );
}
