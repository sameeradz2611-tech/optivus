"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaCirclePlay, FaArrowRight } from "react-icons/fa6";
import Counter from "../Counter";

export default function Hero() {
  const [videoOpen, setVideoOpen] = useState(false);
  useEffect(() => {
    if (!videoOpen) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setVideoOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [videoOpen]);

  return (
    <section className="hero-section" id="top">
      <div className="glow-layer glow-primary" /><div className="glow-layer glow-secondary" /><div className="glow-layer glow-green" />
      <div className="container hero-inner">
        <div className="hero-copy" data-aos="fade-up-sm">
          <div className="product-pill">
            <Image src="/images/icons/medal.svg" alt="" width={32} height={32} />
            <div><small>Product Hunt</small><strong>#1 Product of the Day</strong></div>
          </div>
          <h1 className="hero-h1">Work Smarter,<br />Not Harder</h1>
          <p>Join hundreds of companies who've doubled their efficiency while cutting costs by 40% through smart AI integration.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#contact">Get Started Now <FaArrowRight /></a>
            <button type="button" className="video-button" onClick={() => setVideoOpen(true)}><FaCirclePlay /> Watch our video</button>
          </div>
        </div>
        <div className="container brand-strip" data-aos="fade-up-sm">
          {[1, 2, 3, 4, 5].map((number) => (
            <span key={number}><Image src={`/images/brands/brand${number}.svg`} alt={`Partner brand ${number}`} width={165} height={32} /></span>
          ))}
        </div>
        <div className="hero-cards">
          <article className="hero-card analytics-card" data-aos="fade-right-sm">
            <div className="analytics-head"><span>Real-time analytics</span><b>•••</b></div>
            <h5>AI market is expected to grow by <mark>59%</mark> in 2025</h5>
            <div className="analytics-chart"><Image src="/images/icons/30B.svg" alt="Real-time analytics chart" fill sizes="320px" /></div>
          </article>
          <article className="hero-card face-card" data-aos="zoom-in-sm">
            <Image src="/images/review/guy.avif" alt="Identity verification portrait" fill sizes="320px" />
            <div className="face-top"><span><Counter end={100} suffix="%" /></span><strong>Identity<br />Verification</strong></div>
            <Image className="face-mesh" src="/images/icons/ai-face-dot.svg" alt="" width={220} height={220} />
            <div className="scan-light" />
            <div className="face-gradient"><strong>AI Face Detection</strong><small>Identity Verification</small></div>
          </article>
          <article className="hero-card success-card" data-aos="fade-left-sm">
            <h5>With a <mark>75%</mark> project success rate, Optivus redefining the possibilities of AI in every industry.</h5>
            <h6>Our Success Rate</h6>
            <div className="success-columns">
              <div><small>Succeed</small><Counter end={63} suffix="%" /><span className="progress tertiary"><i /></span></div>
              <div><small>In Progress</small><Counter end={24} suffix="%" /><span className="progress secondary"><i /></span></div>
              <div><small>Failed</small><Counter end={13} suffix="%" /><span className="progress default"><i /></span></div>
            </div>
          </article>
        </div>
      </div>
      {videoOpen && (
        <div className="video-modal" role="dialog" aria-modal="true" aria-label="Watch Optivus video" onMouseDown={(event) => event.target === event.currentTarget && setVideoOpen(false)}>
          <button type="button" aria-label="Close video" onClick={() => setVideoOpen(false)}>×</button>
          <iframe src="https://www.youtube.com/embed/IPaJnw0YLCU?autoplay=1" title="Optivus video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        </div>
      )}
    </section>
  );
}
