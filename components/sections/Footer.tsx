"use client";

import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import Counter from "../Counter";

export default function Footer() {
  return (
    <>
      <section className="cta-section" id="contact">
        <div className="container cta-card">
          <div className="cta-overlay" />
          <div className="cta-copy" data-aos="fade-right-sm">
            <h2 className="h1 text-balance">Ready to transform your business with AI?</h2>
            <p>Discover how Optivus can help you drive innovation, streamline operations, and achieve your goals.</p>
            <a className="btn btn-primary" href="https://themefisher.com/products/optivus-astro">Get This Theme</a>
          </div>
          <div className="cta-bars" data-aos="fade-left-sm">
            <article className="cta-blue"><span className="notch" /><Counter end={30} suffix="%" /><small>Cost Saving</small></article>
            <article className="cta-green"><span className="notch" /><Counter end={75} suffix="%" /><small>Success Rate</small></article>
            <article className="cta-yellow"><span className="notch" /><Counter end={30} suffix="k+" /><small>Deploy Rate</small></article>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a href="#" className="logo footer-logo" aria-label="Optivus home"><span className="logo-mark"><i /><i /><i /><i /></span><strong>Optivus</strong></a>
            <p>AI-driven optimization tools allow teams to conserve energy without sacrificing productivity.</p>
            <div className="social-links"><a href="#" aria-label="Facebook"><FaFacebookF /></a><a href="#" aria-label="X"><FaXTwitter /></a><a href="#" aria-label="Instagram"><FaInstagram /></a><a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a></div>
          </div>
          <div className="footer-links"><h6>Quick Links</h6><a href="#">Elements</a><a href="#pricing">Pricing</a><a href="#">About Us</a><a href="#">404 Error</a></div>
          <div className="footer-links"><h6>Support</h6><a href="#contact">Contact Us</a><a href="#reviews">Testimonials</a><a href="#">Team</a><a href="#">How It Works</a></div>
          <div className="footer-contact"><h6>Contact</h6><p>123 Innovation Drive, Tech City, CA 94016, USA</p><p>Phone: +1 (800) 555-56</p></div>
        </div>
        <div className="container footer-bottom"><span>Copyright © 2025 Themefisher. All Rights Reserved.</span><div><a href="#">Privacy Policy</a><a href="#">Terms of Service</a></div></div>
      </footer>
    </>
  );
}
