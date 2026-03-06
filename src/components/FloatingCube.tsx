import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store';
import { SFX } from '../sounds';
import './FloatingCube.css';

export function FloatingCube() {
    const setPhase = useStore((s) => s.setPhase);
    const phase = useStore((s) => s.phase);
    const theme = useStore((s) => s.theme);
    const toggleTheme = useStore((s) => s.toggleTheme);
    const [hovered, setHovered] = useState(false);
    const [stars] = useState(() =>
        Array.from({ length: 60 }, () => ({
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() > 0.7 ? 2 : 1,
            delay: Math.random() * 3,
            duration: 2 + Math.random() * 3,
        }))
    );

    const handleEnter = () => {
        if (phase === 'entering') return;
        SFX.enter();
        setPhase('entering');
        setTimeout(() => {
            setPhase('inside');
        }, 1200);
    };

    useEffect(() => {
        if (hovered) SFX.hover();
    }, [hovered]);

    return (
        <motion.div
            className="floating-scene"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'entering' ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: phase === 'entering' ? 1 : 0.8 }}
        >
            {/* Pixel Stars Background */}
            {stars.map((star, i) => (
                <div
                    key={i}
                    className="pixel-star"
                    style={{
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        width: `${star.size}px`,
                        height: `${star.size}px`,
                        animationDelay: `${star.delay}s`,
                        animationDuration: `${star.duration}s`,
                    }}
                />
            ))}

            {/* LEMONFERRY Ghost Text */}
            <div className="ghost-text pixel-glow">LEMONFERRY</div>

            {/* Theme Toggle */}
            <button
                className="theme-toggle"
                onClick={(e) => {
                    e.stopPropagation();
                    SFX.click();
                    toggleTheme();
                }}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
                {theme === 'dark' ? '☀ LIGHT' : '☾ DARK'}
            </button>

            {/* 3D Floating Metallic Cube */}
            <div
                className={`cube-wrapper ${hovered ? 'hovered' : ''} ${phase === 'entering' ? 'entering' : ''}`}
                onClick={handleEnter}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                <div className="cube-3d">
                    <div className="cube-face face-front">
                        <div className="face-bevel" />
                    </div>
                    <div className="cube-face face-back">
                        <div className="face-bevel" />
                    </div>
                    <div className="cube-face face-left">
                        <div className="face-bevel" />
                    </div>
                    <div className="cube-face face-right">
                        <div className="face-bevel" />
                    </div>
                    <div className="cube-face face-top">
                        <div className="face-bevel" />
                    </div>
                    <div className="cube-face face-bottom">
                        <div className="face-bevel" />
                    </div>
                </div>
            </div>

            {/* Floor Shadow */}
            <div className={`cube-shadow ${phase === 'entering' ? 'hidden' : ''}`} />

            {/* TAP TO ENTER */}
            <div className={`enter-prompt ${phase === 'entering' ? 'hidden' : ''}`}>
                <span className="blink">{'>'}</span> CLICK TO ENTER <span className="blink">{'<'}</span>
            </div>
        </motion.div>
    );
}
