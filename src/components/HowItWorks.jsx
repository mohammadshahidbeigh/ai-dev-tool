import { useEffect, useRef } from 'react';
import './HowItWorks.css';

const steps = [
    {
        number: '01',
        title: 'Connect Your Repository',
        description: 'Install the CodeLensAI GitHub/GitLab app in seconds. No configuration needed — it works out of the box with your existing workflow.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
        ),
    },
    {
        number: '02',
        title: 'AI Reviews Every PR',
        description: 'Every pull request is automatically analyzed for bugs, security vulnerabilities, performance issues, and code style — in under 60 seconds.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="11" y1="8" x2="11" y2="14" /><line x1="8" y1="11" x2="14" y2="11" />
            </svg>
        ),
    },
    {
        number: '03',
        title: 'Ship with Confidence',
        description: 'Merge PRs knowing every change has been thoroughly reviewed. Track quality metrics and watch your codebase health improve over time.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
        ),
    },
];

export default function HowItWorks() {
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
        <section id="how-it-works" className="section how-it-works" ref={sectionRef}>
            <div className="container">
                <div className="how-it-works__header animate-on-scroll">
                    <span className="section-label">⚡ How It Works</span>
                    <h2 className="section-title">
                        Up and running in <span className="gradient-text">three steps</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>
                        No complex setup. No learning curve. Just install and let AI handle the rest.
                    </p>
                </div>

                <div className="how-it-works__timeline">
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            className="how-it-works__step animate-on-scroll"
                            style={{ transitionDelay: `${index * 0.15}s` }}
                        >
                            <div className="how-it-works__step-connector">
                                <div className="how-it-works__step-number">{step.number}</div>
                                {index < steps.length - 1 && <div className="how-it-works__step-line"></div>}
                            </div>
                            <div className="how-it-works__step-content glass-card">
                                <div className="how-it-works__step-icon">{step.icon}</div>
                                <h3 className="how-it-works__step-title">{step.title}</h3>
                                <p className="how-it-works__step-desc">{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
