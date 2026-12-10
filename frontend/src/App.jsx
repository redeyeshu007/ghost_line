import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Routes, Route, useLocation } from 'react-router-dom';

import { EmotionProvider } from './context/EmotionContext';
import { AuthProvider } from './context/AuthContext';

import AmbientGlow from './components/effects/AmbientGlow';
import LoadingScreen from './components/effects/LoadingScreen';
import Navbar from './components/layout/Navbar';

import Landing from './pages/Landing';
import EmotionSelect from './pages/EmotionSelect';
import Feed from './pages/Feed';
import Rooms from './pages/Rooms';
import SoulMatch from './pages/SoulMatch';
import Chat from './pages/Chat';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import Login from './pages/Login';
import NotFound from './pages/NotFound';

import useLenis from './hooks/useLenis';

export default function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  useLenis();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <AuthProvider>
      <EmotionProvider>
        <LoadingScreen visible={loading} />
        <AmbientGlow />
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/emotion" element={<EmotionSelect />} />
            <Route path="/feed" element={<Feed />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/rooms/:id" element={<Chat />} />
            <Route path="/soulmatch" element={<SoulMatch />} />
            <Route path="/chat/:id" element={<Chat />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </EmotionProvider>
    </AuthProvider>
  );
}
