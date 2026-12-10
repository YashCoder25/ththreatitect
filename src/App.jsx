import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Route, Routes } from 'react-router-dom';
import Loader from './components/layout/Loader';
import CustomCursor from './components/layout/CustomCursor';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

const MIN_LOADER_MS = 1100;

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const finish = () => {
      const wait = Math.max(0, MIN_LOADER_MS - (performance.now() - start));
      setTimeout(() => setLoading(false), wait);
    };
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
    return () => window.removeEventListener('load', finish);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Home ready={!loading} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MotionConfig>
  );
}
