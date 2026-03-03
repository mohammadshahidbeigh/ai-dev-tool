import { useEffect, useRef } from 'react';
import './Testimonials.css';

const testimonials = [
    {
        quote: "CodeLensAI has completely transformed our code review process. What used to take hours now takes minutes, and the quality of feedback is incredible.",
        name: 'Sarah Chen',
        role: 'Engineering Lead at Vercel',
        avatar: 'SC',
        color: '#00d4ff',
    },
    {
        quote: "The security scanning alone has saved us from deploying three critical vulnerabilities in the past month. It's like having a senior security engineer on every PR.",
        name: 'Marcus Johnson',
        role: 'CTO at Fintech Startup',
        avatar: 'MJ',
        color: '#8b5cf6',
    },
    {
        quote: "We went from 2-day review cycles to same-day merges. The AI suggestions are contextually aware and actually useful — not just lint warnings.",
        name: 'Priya Agarwal',
        role: 'VP Engineering at DataFlow',
        avatar: 'PA',
        color: '#ec4899',
    },
    {
        quote: "The auto-fix suggestions are a game changer. Our junior developers learn best practices directly from the review comments. It's like a built-in mentor.",
        name: 'Alex Rivera',
        role: 'Tech Lead at Scale.ai',
        avatar: 'AR',
        color: '#10b981',
    },
    {
        quote: "We integrated CodeLensAI in under 5 minutes and immediately started getting value. The PR summaries save our team leads at least an hour per day.",
        name: 'Yuki Tanaka',
        role: 'Staff Engineer at Shopify',
        avatar: 'YT',
        color: '#f59e0b',
    },
    {
        quote: "Finally, an AI tool that actually understands our codebase context. The suggestions get smarter over time as it learns our patterns and conventions.",
        name: 'David Kim',
        role: 'Principal Engineer at Stripe',
        avatar: 'DK',
        color: '#06b6d4',
    },
];

export default function Testimonials() {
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
        <section id="testimonials" className="section testimonials" ref={sectionRef}>
            <div className="container">
                <div className="testimonials__header animate-on-scroll">
                    <span className="section-label">💬 Testimonials</span>
                    <h2 className="section-title">
                        Loved by <span className="gradient-text">developers</span> everywhere
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>
                        See what engineering teams around the world are saying about CodeLensAI.
                    </p>
                </div>

                <div className="testimonials__grid">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="testimonials__card glass-card animate-on-scroll"
                            style={{ transitionDelay: `${index * 0.08}s` }}
                        >
                            <div className="testimonials__stars">★★★★★</div>
                            <p className="testimonials__quote">"{testimonial.quote}"</p>
                            <div className="testimonials__author">
                                <div
                                    className="testimonials__avatar"
                                    style={{ background: `linear-gradient(135deg, ${testimonial.color}, ${testimonial.color}88)` }}
                                >
                                    {testimonial.avatar}
                                </div>
                                <div>
                                    <div className="testimonials__name">{testimonial.name}</div>
                                    <div className="testimonials__role">{testimonial.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
