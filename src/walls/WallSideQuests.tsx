import './Walls.css';

const quests = [
    {
        frame: '01',
        icon: '📸',
        title: 'PHOTOGRAPHY',
        desc: 'Capturing moments between light and shadow. Finding poetry in the ordinary.',
    },
    {
        frame: '02',
        icon: '🎬',
        title: 'FILMMAKING',
        desc: 'Visual storytelling through motion. Every frame tells a story.',
    },
    {
        frame: '03',
        icon: '🎵',
        title: 'MUSICIAN',
        desc: 'Creating atmospheres with sound. Where silence becomes melody.',
    },
];

export function WallSideQuests() {
    return (
        <div className="wall-content wall-quests">
            <div className="wall-header">
                <span className="wall-chapter">III</span>
                <h2 className="wall-title pixel-glow">SIDE QUESTS</h2>
                <p className="wall-subtitle">The quieter moments that define the journey</p>
                <div className="wall-line" />
            </div>

            <div className="quests-list">
                {quests.map((quest) => (
                    <div key={quest.frame} className="quest-block pixel-border">
                        <div className="quest-frame">{quest.frame}</div>
                        <div className="quest-icon">{quest.icon}</div>
                        <h3 className="quest-title">{quest.title}</h3>
                        <p className="quest-desc">{quest.desc}</p>
                    </div>
                ))}
            </div>

            <div className="quest-quote pixel-glow">
                "Art is not what you see,<br />but what you make others see."
            </div>
        </div>
    );
}
