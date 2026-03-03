import { useEffect, useRef } from 'react';
import './Features.css';

const features = [
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
        ),
        title: 'Intelligent Code Reviews',
        description: 'AI-powered analysis that understands context, patterns, and your codebase conventions to deliver precise feedback.',
        color: '#00d4ff',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
        title: 'Security Scanning',
        description: 'Automatically detect vulnerabilities, insecure patterns, and compliance issues in every pull request.',
        color: '#8b5cf6',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
            </svg>
        ),
        title: 'Auto-Fix Suggestions',
        description: 'Get one-click fix suggestions for common issues. Apply changes directly from the review comments.',
        color: '#10b981',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
            </svg>
        ),
        title: 'PR Summaries',
        description: 'Auto-generated pull request summaries with change impact analysis, making code review faster for your team.',
        color: '#ec4899',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
        ),
        title: 'Multi-Language Support',
        description: 'Works with 30+ programming languages including TypeScript, Python, Go, Rust, and Java out of the box.',
        color: '#f59e0b',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
        title: 'Team Analytics',
        description: 'Track review velocity, code quality trends, and team productivity with built-in dashboards.',
        color: '#06b6d4',
    },
];

export default function Features() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1 }
        );

        const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
        elements?.forEach((el) => observer.observe(el));
        return () => elements?.forEach((el) => observer.unobserve(el));
    }, []);

    return (
        <section id="features" className="section features" ref={sectionRef}>
            <div className="container">
                <div className="features__header animate-on-scroll">
                    <span className="section-label">✦ Features</span>
                    <h2 className="section-title">
                        Everything you need for <span className="gradient-text">smarter code reviews</span>
                    </h2>
                    <p className="section-subtitle">
                        A comprehensive suite of tools designed to elevate your development workflow
                        and ship higher quality code, faster.
                    </p>
                </div>

                <div className="features__grid">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="features__card glass-card animate-on-scroll"
                            style={{
                                '--feature-color': feature.color,
                                transitionDelay: `${index * 0.1}s`,
                            }}
                        >
                            <div className="features__card-icon" style={{ color: feature.color }}>
                                {feature.icon}
                            </div>
                            <h3 className="features__card-title">{feature.title}</h3>
                            <p className="features__card-desc">{feature.description}</p>
                            <div className="features__card-glow"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
