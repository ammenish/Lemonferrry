// ═══════════════════════════════════════════
// 8-BIT SOUND SYNTHESIZER — Web Audio API
// No external files. Pure retro bleeps.
// ═══════════════════════════════════════════

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
    if (!audioCtx) {
        audioCtx = new AudioContext();
    }
    return audioCtx;
}

function playTone(
    frequency: number,
    duration: number,
    type: OscillatorType = 'square',
    volume: number = 0.15,
    slide?: number
) {
    try {
        const ctx = getAudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(frequency, ctx.currentTime);

        if (slide) {
            osc.frequency.linearRampToValueAtTime(slide, ctx.currentTime + duration);
        }

        gain.gain.setValueAtTime(volume, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + duration);
    } catch (e) {
        // Silently fail if audio not available
    }
}

export const SFX = {
    // Wall rotation — mechanical 8-bit click
    rotate: () => {
        playTone(200, 0.05, 'square', 0.12);
        setTimeout(() => playTone(350, 0.08, 'square', 0.1), 50);
        setTimeout(() => playTone(500, 0.06, 'square', 0.08), 100);
    },

    // Enter cube — retro power-on warp
    enter: () => {
        playTone(100, 0.15, 'square', 0.12, 400);
        setTimeout(() => playTone(400, 0.2, 'square', 0.1, 800), 150);
        setTimeout(() => playTone(800, 0.15, 'square', 0.08, 1200), 350);
    },

    // Exit cube — reverse warp / power-down
    exit: () => {
        playTone(800, 0.15, 'square', 0.1, 400);
        setTimeout(() => playTone(400, 0.2, 'square', 0.08, 100), 150);
    },

    // Hover blip
    hover: () => {
        playTone(600, 0.03, 'square', 0.06);
    },

    // UI click
    click: () => {
        playTone(440, 0.04, 'square', 0.1);
    },
};
