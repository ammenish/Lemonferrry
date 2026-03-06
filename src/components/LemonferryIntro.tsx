import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

const translations = [
    'Lemonferry',
    'लेमनफेरी',
    'レモンフェリー',
    'Лемонферри',
    'లెమన్ఫెర్రీ',
];

interface Props {
    onComplete: () => void;
}

export function LemonferryIntro({ onComplete }: Props) {
    const [textIndex, setTextIndex] = useState(0);
    const [settled, setSettled] = useState(false);
    const [showProduction, setShowProduction] = useState(false);

    const stableComplete = useCallback(onComplete, [onComplete]);

    useEffect(() => {
        const cycleInterval = setInterval(() => {
            setTextIndex((prev) => (prev + 1) % translations.length);
        }, 350);

        const settleTimer = setTimeout(() => {
            clearInterval(cycleInterval);
            setTextIndex(0);
            setSettled(true);
            setShowProduction(true);
        }, 2800);

        const completeTimer = setTimeout(() => {
            stableComplete();
        }, 4500);

        return () => {
            clearInterval(cycleInterval);
            clearTimeout(settleTimer);
            clearTimeout(completeTimer);
        };
    }, [stableComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{
                position: 'fixed',
                inset: 0,
                background: '#000',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 100,
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                {/* Cycling / Settled Text */}
                <div
                    className="pixel-glow"
                    style={{
                        fontFamily: settled ? "var(--font-pixel)" : "var(--font-body)",
                        fontSize: settled ? 'clamp(1.2rem, 3vw, 2rem)' : 'clamp(1.5rem, 4vw, 2.5rem)',
                        fontWeight: 400,
                        color: 'var(--white)',
                        minWidth: '220px',
                        textAlign: 'right',
                        transition: 'all 0.3s ease',
                        letterSpacing: settled ? '0.15em' : '0',
                    }}
                >
                    {translations[textIndex]}
                </div>

                {/* "Production" label */}
                <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={showProduction ? { opacity: 0.6, x: 0 } : {}}
                    transition={{ duration: 0.4 }}
                    style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 'clamp(0.9rem, 2vw, 1.4rem)',
                        color: 'var(--gray-4)',
                        letterSpacing: '0.25em',
                        borderLeft: '2px solid var(--gray-2)',
                        paddingLeft: '1rem',
                        textTransform: 'uppercase',
                    }}
                >
                    Production
                </motion.div>
            </div>

            {/* Wabi Sabi */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }}
                transition={{ delay: 0.5, duration: 1 }}
                style={{
                    position: 'absolute',
                    bottom: '3rem',
                    fontFamily: 'var(--font-body)',
                    fontSize: '1.8rem',
                    color: 'var(--gray-3)',
                    letterSpacing: '0.5em',
                }}
            >
                侘寂
            </motion.div>
        </motion.div>
    );
}
