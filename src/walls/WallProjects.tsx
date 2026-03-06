import './Walls.css';

const projects = [
    {
        num: '01',
        title: 'OPEN SOURCE',
        desc: 'Building tools that empower developers worldwide. Code that lives beyond the author.',
        tags: ['500+ Commits', '20+ Repos', 'Global Impact'],
    },
    {
        num: '02',
        title: 'TECH ARCHITECTURE',
        desc: 'Designing systems that scale. From monoliths to microservices, every decision matters.',
        tags: ['Enterprise Scale', 'High Availability', 'Performance First'],
    },
    {
        num: '03',
        title: 'INNOVATION',
        desc: 'Pushing boundaries. Where experimentation meets execution.',
        tags: ['AI Integration', 'IoT Solutions', 'Edge Computing'],
    },
];

export function WallProjects() {
    return (
        <div className="wall-content wall-projects">
            <div className="wall-header">
                <span className="wall-chapter">IV</span>
                <h2 className="wall-title pixel-glow">BATTLES & BUILDS</h2>
                <div className="wall-line" />
            </div>

            <div className="projects-list">
                {projects.map((project) => (
                    <div key={project.num} className="project-block pixel-border">
                        <div className="project-num">{project.num}</div>
                        <h3 className="project-title">{project.title}</h3>
                        <p className="project-desc">{project.desc}</p>
                        <div className="project-tags">
                            {project.tags.map((tag) => (
                                <span key={tag} className="project-tag">{tag}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="battle-quote pixel-glow">
                "Every line of code is a battle fought.<br />
                Every deployed project, a victory earned."
            </div>
        </div>
    );
}
