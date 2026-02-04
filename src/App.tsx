import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AllVersesPage from './pages/AllVersesPage';
import MukhpathPage from './pages/MukhpathPage';
import MukhpathVersePage from './pages/MukhpathVersePage';
import ContinueReadingPage from './pages/ContinueReadingPage';
import VersePage from './pages/VersePage';
import SectionPage from './pages/SectionPage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import { useAppStore } from './lib/store';
import { supabase } from './lib/supabase';
import OfflineNotification from './components/OfflineNotification';
import InstallPWA from './components/InstallPWA';
import SplashScreen from './components/SplashScreen';

function App() {
  const { setUser, user, isSplashScreenVisible, dismissSplashScreen } = useAppStore();

  useEffect(() => {
    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
      }
    );

    // Automatically dismiss the splash screen after 2 seconds
    const timer = setTimeout(() => {
      dismissSplashScreen();
    }, 2000);

    return () => {
      clearTimeout(timer);
      subscription.unsubscribe();
    };
  }, [setUser, dismissSplashScreen]);

  // If splash screen is visible, don't show the main app yet
  if (isSplashScreenVisible) {
    return <SplashScreen />;
  }

  // Protected route component
  const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    if (!user) {
      return <Navigate to="/login" replace />;
    }
    return <>{children}</>;
  };

  return (
    <Router>
      <OfflineNotification />
      <InstallPWA />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="all-verses" element={<AllVersesPage />} />
          <Route path="mukhpath" element={<MukhpathPage />} />
          <Route path="mukhpath/:id" element={<MukhpathVersePage />} />
          <Route path="continue-reading" element={
            <ProtectedRoute>
              <ContinueReadingPage />
            </ProtectedRoute>
          } />
          <Route path="verse/:id" element={<VersePage />} />
          <Route path="section/:id" element={<SectionPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="profile" element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          } />
          <Route path="settings" element={
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          } />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;