import './Hero.css';

export default function Hero() {
    return (
        <section className="hero">
            {/* Animated background */}
            <div className="hero__bg">
                <div className="hero__orb hero__orb--1"></div>
                <div className="hero__orb hero__orb--2"></div>
                <div className="hero__orb hero__orb--3"></div>
                <div className="hero__grid"></div>
            </div>

            <div className="container hero__container">
                <div className="hero__content">
                    <div className="hero__badge">
                        <span className="hero__badge-dot"></span>
                        Trusted by 50,000+ developers worldwide
                    </div>

                    <h1 className="hero__title">
                        AI-Powered Code Reviews,{' '}
                        <span className="gradient-text">Instantly.</span>
                    </h1>

                    <p className="hero__subtitle">
                        Ship faster with automated, context-aware code reviews. CodeLensAI catches bugs,
                        security issues, and performance bottlenecks before they reach production.
                    </p>

                    <div className="hero__actions">
                        <a href="#cta" className="btn btn-primary btn--lg">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                            Start Free Trial
                        </a>
                        <a href="#how-it-works" className="btn btn-secondary btn--lg">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                            Watch Demo
                        </a>
                    </div>

                    <div className="hero__stats">
                        <div className="hero__stat">
                            <span className="hero__stat-value">10M+</span>
                            <span className="hero__stat-label">PRs Reviewed</span>
                        </div>
                        <div className="hero__stat-divider"></div>
                        <div className="hero__stat">
                            <span className="hero__stat-value">99.2%</span>
                            <span className="hero__stat-label">Accuracy</span>
                        </div>
                        <div className="hero__stat-divider"></div>
                        <div className="hero__stat">
                            <span className="hero__stat-value">50K+</span>
                            <span className="hero__stat-label">Developers</span>
                        </div>
                    </div>
                </div>

                <div className="hero__visual">
                    <div className="hero__code-card">
                        <div className="hero__code-header">
                            <div className="hero__code-dots">
                                <span></span><span></span><span></span>
                            </div>
                            <span className="hero__code-filename">pull_request_review.tsx</span>
                            <span className="hero__code-badge">AI Review</span>
                        </div>
                        <div className="hero__code-body">
                            <div className="hero__code-line hero__code-line--remove">
                                <span className="hero__code-ln">12</span>
                                <span className="hero__code-sign">−</span>
                                <code><span className="code-kw">const</span> data = <span className="code-fn">await</span> fetch(url);</code>
                            </div>
                            <div className="hero__code-line hero__code-line--add">
                                <span className="hero__code-ln">12</span>
                                <span className="hero__code-sign">+</span>
                                <code><span className="code-kw">const</span> data = <span className="code-fn">await</span> fetchWithRetry(url, 3);</code>
                            </div>
                            <div className="hero__code-line">
                                <span className="hero__code-ln">13</span>
                                <span className="hero__code-sign"> </span>
                                <code><span className="code-kw">const</span> result = data.json();</code>
                            </div>
                            <div className="hero__code-line hero__code-line--remove">
                                <span className="hero__code-ln">14</span>
                                <span className="hero__code-sign">−</span>
                                <code><span className="code-kw">return</span> result;</code>
                            </div>
                            <div className="hero__code-line hero__code-line--add">
                                <span className="hero__code-ln">14</span>
                                <span className="hero__code-sign">+</span>
                                <code><span className="code-kw">return</span> validateSchema(result);</code>
                            </div>

                            <div className="hero__ai-comment">
                                <div className="hero__ai-comment-header">
                                    <div className="hero__ai-avatar">AI</div>
                                    <span>CodeLensAI</span>
                                    <span className="hero__ai-tag">suggestion</span>
                                </div>
                                <p>Added retry logic for network resilience and schema validation to prevent runtime type errors. <span className="hero__ai-severity">🛡️ Security</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
