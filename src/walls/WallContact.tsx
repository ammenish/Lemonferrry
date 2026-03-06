import { useState } from 'react';
import './Walls.css';

export function WallContact() {
    const [sent, setSent] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSent(true);
        setTimeout(() => setSent(false), 3000);
    };

    return (
        <div className="wall-content wall-contact">
            <div className="wall-header">
                <span className="wall-chapter">V</span>
                <h2 className="wall-title pixel-glow">JOIN THE STORY</h2>
                <p className="wall-subtitle">Every story needs a collaborator</p>
                <div className="wall-line" />
            </div>

            {/* Contact Links */}
            <div className="contact-links-grid">
                <a href="mailto:Manishbisai67@gmail.com" className="contact-item pixel-border">
                    <span className="contact-icon">✉</span>
                    <span className="contact-label">EMAIL</span>
                    <span className="contact-value">Manishbisai67@gmail.com</span>
                </a>
                <a href="tel:+919179272063" className="contact-item pixel-border">
                    <span className="contact-icon">☎</span>
                    <span className="contact-label">PHONE</span>
                    <span className="contact-value">+91 91792 72063</span>
                </a>
                <a href="https://github.com/ammenish" target="_blank" rel="noopener noreferrer" className="contact-item pixel-border">
                    <span className="contact-icon">◈</span>
                    <span className="contact-label">GITHUB</span>
                    <span className="contact-value">github.com/ammenish</span>
                </a>
                <a href="https://www.linkedin.com/in/manish-bisai-08a5941a7" target="_blank" rel="noopener noreferrer" className="contact-item pixel-border">
                    <span className="contact-icon">◆</span>
                    <span className="contact-label">LINKEDIN</span>
                    <span className="contact-value">Manish Bisai</span>
                </a>
                <a href="https://www.instagram.com/manishbisai_" target="_blank" rel="noopener noreferrer" className="contact-item pixel-border">
                    <span className="contact-icon">◎</span>
                    <span className="contact-label">INSTAGRAM</span>
                    <span className="contact-value">@manishbisai_</span>
                </a>
            </div>

            {/* Mini Contact Form */}
            <form className="contact-form-mini" onSubmit={handleSubmit}>
                <div className="form-row">
                    <label>NAME&gt;</label>
                    <input type="text" placeholder="Enter name..." required />
                </div>
                <div className="form-row">
                    <label>EMAIL&gt;</label>
                    <input type="email" placeholder="Enter email..." required />
                </div>
                <div className="form-row">
                    <label>MSG&gt;</label>
                    <textarea placeholder="What shall we build?" rows={3} required />
                </div>
                <button type="submit" className="submit-pixel-btn">
                    {sent ? '> MESSAGE SENT ✓' : '> SEND MESSAGE'}
                </button>
            </form>

            <div className="contact-footer">
                <p>© 2026 Manish Bisai</p>
                <p className="footer-zen">Crafted with intention. — 侘寂</p>
            </div>
        </div>
    );
}
