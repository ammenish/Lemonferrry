import './Walls.css';

const skills = [
    {
        icon: '⚡',
        title: 'FULL-STACK DEV',
        desc: 'Building end-to-end digital experiences with modern frameworks.',
        techs: ['React', 'Node.js', 'TypeScript', 'Python', 'PostgreSQL'],
    },
    {
        icon: '🧠',
        title: 'AI / MACHINE LEARNING',
        desc: 'Crafting intelligent systems that learn, adapt, and evolve.',
        techs: ['TensorFlow', 'PyTorch', 'Computer Vision', 'NLP', 'Deep Learning'],
    },
    {
        icon: '🔌',
        title: 'ELECTRONICS & EMBEDDED',
        desc: 'Bridging the physical and digital worlds through hardware.',
        techs: ['Arduino', 'Raspberry Pi', 'IoT', 'Circuit Design', 'Firmware'],
    },
];

export function WallSkills() {
    return (
        <div className="wall-content wall-skills">
            <div className="wall-header">
                <span className="wall-chapter">II</span>
                <h2 className="wall-title pixel-glow">THE PROTAGONIST ARC</h2>
                <div className="wall-line" />
            </div>

            <div className="skills-list">
                {skills.map((skill, i) => (
                    <div key={i} className="skill-block pixel-border">
                        <div className="skill-header-row">
                            <span className="skill-icon">{skill.icon}</span>
                            <h3 className="skill-name">{skill.title}</h3>
                        </div>
                        <p className="skill-desc">{skill.desc}</p>
                        <div className="skill-techs">
                            {skill.techs.map((t) => (
                                <span key={t} className="tech-chip">{t}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
