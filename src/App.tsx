import { useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useStore } from './store';
import { LemonferryIntro } from './components/LemonferryIntro';
import { FloatingCube } from './components/FloatingCube';
import { CubeRoom } from './components/CubeRoom';
import './index.css';
import './App.css';

function App() {
  const phase = useStore((s) => s.phase);
  const setPhase = useStore((s) => s.setPhase);

  const handleIntroComplete = useCallback(() => {
    setPhase('floating');
  }, [setPhase]);

  return (
    <>
      {/* CRT Effects — Always visible */}
      <div className="scanlines" />
      <div className="crt-vignette" />
      <div className="noise-overlay" />

      <AnimatePresence mode="wait">
        {phase === 'intro' && (
          <LemonferryIntro key="intro" onComplete={handleIntroComplete} />
        )}

        {(phase === 'floating' || phase === 'entering') && (
          <FloatingCube key="floating" />
        )}

        {(phase === 'inside' || phase === 'exiting') && (
          <CubeRoom key="room" />
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
