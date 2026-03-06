import './Walls.css';

export function WallCover() {
    return (
        <div className="wall-content wall-cover">
            {/* Decorative corner markers */}
            <div className="corner-mark tl">┌</div>
            <div className="corner-mark tr">┐</div>
            <div className="corner-mark bl">└</div>
            <div className="corner-mark br">┘</div>

            <div className="cover-center">
                <div className="cover-pre pixel-glow">CHAPTER I</div>

                <h1 className="cover-name pixel-glow">
                    MANISH<br />BISAI
                </h1>

                <div className="cover-line" />

                <p className="cover-tagline pixel-glow">
                    Developer &bull; Creator &bull; Engineer
                </p>

                <p className="cover-jp">
                    開発者 &bull; クリエイター &bull; エンジニア
                </p>

                <div className="cover-stats">
                    <div className="stat-block">
                        <span className="stat-value">500+</span>
                        <span className="stat-label">COMMITS</span>
                    </div>
                    <div className="stat-divider">│</div>
                    <div className="stat-block">
                        <span className="stat-value">20+</span>
                        <span className="stat-label">PROJECTS</span>
                    </div>
                    <div className="stat-divider">│</div>
                    <div className="stat-block">
                        <span className="stat-value">3+</span>
                        <span className="stat-label">DOMAINS</span>
                    </div>
                </div>

                <div className="cover-scroll-hint blink">
                    ▼ NAVIGATE WALLS TO EXPLORE ▼
                </div>
            </div>
        </div>
    );
}
