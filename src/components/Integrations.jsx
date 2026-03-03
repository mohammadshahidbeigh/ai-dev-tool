import { useEffect, useRef } from 'react';
import './Integrations.css';

const platforms = [
    { name: 'GitHub', icon: '🐙' },
    { name: 'GitLab', icon: '🦊' },
    { name: 'Bitbucket', icon: '🪣' },
    { name: 'Azure DevOps', icon: '☁️' },
    { name: 'VS Code', icon: '💻' },
    { name: 'JetBrains', icon: '🧠' },
    { name: 'Slack', icon: '💬' },
    { name: 'Jira', icon: '📋' },
];

const stats = [
    { value: '150K+', label: 'Repositories' },
    { value: '10M+', label: 'PRs Reviewed' },
    { value: '50K+', label: 'Developers' },
    { value: '99.9%', label: 'Uptime' },
];

export default function Integrations() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) entry.target.classList.add('visible');
                });
            },
            { threshold: 0.1 }
        );
        const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
        elements?.forEach((el) => observer.observe(el));
        return () => elements?.forEach((el) => observer.unobserve(el));
    }, []);

    return (
        <section className="section integrations" ref={sectionRef}>
            <div className="container">
                <div className="integrations__header animate-on-scroll">
                    <span className="section-label">🔗 Integrations</span>
                    <h2 className="section-title">
                        Works with your <span className="gradient-text">favorite tools</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>
                        Seamlessly integrates with the platforms and tools your team already uses.
                    </p>
                </div>

                <div className="integrations__logos animate-on-scroll">
                    {platforms.map((platform, index) => (
                        <div key={index} className="integrations__logo-item glass-card">
                            <span className="integrations__logo-emoji">{platform.icon}</span>
                            <span className="integrations__logo-name">{platform.name}</span>
                        </div>
                    ))}
                </div>

                <div className="integrations__stats animate-on-scroll">
                    {stats.map((stat, index) => (
                        <div key={index} className="integrations__stat">
                            <span className="integrations__stat-value">{stat.value}</span>
                            <span className="integrations__stat-label">{stat.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
