import { useEffect, useRef } from 'react';
import './CTA.css';

export default function CTA() {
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
        <section id="cta" className="section cta" ref={sectionRef}>
            <div className="container">
                <div className="cta__card animate-on-scroll">
                    <div className="cta__bg-orb cta__bg-orb--1"></div>
                    <div className="cta__bg-orb cta__bg-orb--2"></div>

                    <h2 className="cta__title">
                        Ready to ship <span className="gradient-text">better code</span>, faster?
                    </h2>
                    <p className="cta__subtitle">
                        Join 50,000+ developers who trust CodeLensAI to catch bugs and security issues
                        before they ship. Start your free trial — no credit card required.
                    </p>

                    <form className="cta__form" onSubmit={(e) => e.preventDefault()}>
                        <div className="cta__input-wrapper">
                            <svg className="cta__input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                <polyline points="22,6 12,13 2,6" />
                            </svg>
                            <input
                                type="email"
                                placeholder="Enter your work email"
                                className="cta__input"
                            />
                        </div>
                        <button type="submit" className="btn btn-primary cta__btn">
                            Get Started Free
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </button>
                    </form>

                    <p className="cta__note">Free for open source • No credit card required • Setup in 60 seconds</p>
                </div>
            </div>
        </section>
    );
}
