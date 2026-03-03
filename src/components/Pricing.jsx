import { useEffect, useRef, useState } from 'react';
import './Pricing.css';

const plans = [
    {
        name: 'Starter',
        price: '$0',
        period: '/month',
        description: 'Perfect for individual developers and small open-source projects.',
        features: [
            'Up to 3 repositories',
            '100 PR reviews / month',
            'Basic code analysis',
            'GitHub integration',
            'Community support',
        ],
        cta: 'Get Started Free',
        popular: false,
    },
    {
        name: 'Pro',
        price: '$29',
        period: '/month',
        description: 'For growing teams that need advanced AI-powered reviews.',
        features: [
            'Unlimited repositories',
            'Unlimited PR reviews',
            'Advanced security scanning',
            'Auto-fix suggestions',
            'PR summaries & analytics',
            'GitHub, GitLab, Bitbucket',
            'Priority support',
            'Custom review rules',
        ],
        cta: 'Start 14-Day Trial',
        popular: true,
    },
    {
        name: 'Enterprise',
        price: 'Custom',
        period: '',
        description: 'For organizations with advanced security and compliance needs.',
        features: [
            'Everything in Pro',
            'SOC 2 compliance',
            'SSO / SAML',
            'Self-hosted deployment',
            'Dedicated account manager',
            'Custom AI model training',
            'SLA guarantee',
            'On-premise option',
        ],
        cta: 'Contact Sales',
        popular: false,
    },
];

export default function Pricing() {
    const sectionRef = useRef(null);
    const [annual, setAnnual] = useState(false);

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
        <section id="pricing" className="section pricing" ref={sectionRef}>
            <div className="container">
                <div className="pricing__header animate-on-scroll">
                    <span className="section-label">💎 Pricing</span>
                    <h2 className="section-title">
                        Simple, transparent <span className="gradient-text">pricing</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>
                        Start free and scale as your team grows. No hidden fees, cancel anytime.
                    </p>

                    <div className="pricing__toggle">
                        <span className={!annual ? 'active' : ''}>Monthly</span>
                        <button
                            className={`pricing__toggle-btn ${annual ? 'pricing__toggle-btn--active' : ''}`}
                            onClick={() => setAnnual(!annual)}
                            aria-label="Toggle annual pricing"
                        >
                            <span className="pricing__toggle-knob"></span>
                        </button>
                        <span className={annual ? 'active' : ''}>Annual <span className="pricing__save-badge">Save 20%</span></span>
                    </div>
                </div>

                <div className="pricing__grid">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`pricing__card glass-card animate-on-scroll ${plan.popular ? 'pricing__card--popular' : ''}`}
                            style={{ transitionDelay: `${index * 0.1}s` }}
                        >
                            {plan.popular && <div className="pricing__popular-badge">Most Popular</div>}
                            <div className="pricing__card-header">
                                <h3 className="pricing__plan-name">{plan.name}</h3>
                                <div className="pricing__price">
                                    <span className="pricing__price-value">
                                        {plan.price === 'Custom'
                                            ? 'Custom'
                                            : annual && plan.price !== '$0'
                                                ? `$${Math.round(parseInt(plan.price.slice(1)) * 0.8)}`
                                                : plan.price}
                                    </span>
                                    {plan.period && <span className="pricing__price-period">{plan.period}</span>}
                                </div>
                                <p className="pricing__plan-desc">{plan.description}</p>
                            </div>

                            <ul className="pricing__features-list">
                                {plan.features.map((feature, i) => (
                                    <li key={i}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'} pricing__cta`}>
                                {plan.cta}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
