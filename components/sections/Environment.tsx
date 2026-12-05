import Image from "next/image";
import { FaGlobe, FaRegSun } from "react-icons/fa6";
import Counter from "../Counter";
import SectionBadge from "../SectionBadge";

export default function Environment() {
  return (
    <section className="section" id="story">
      <div className="container">
        <header className="section-header row" data-aos="fade-up-sm">
          <div className="col-10 lg-col-8">
            <SectionBadge tone="tertiary" className="badge-tertiary">Saves Environment</SectionBadge>
            <h2 className="h1 text-balance">Bringing change in the industry by making impactful solutions</h2>
          </div>
        </header>
        <div className="environment-grid">
          <article className="environment-story" data-aos="fade-right-sm">
            <Image src="/images/icons/siteforge.svg" alt="SiteForge" width={56} height={56} />
            <h5>Optivus helped SiteForge to integrate advanced <mark>AI analytics</mark> to optimize their energy consumption by <mark>76%</mark> last year.</h5>
            <p>By predicting energy demand and automating resource allocation, our tools help reduce waste and minimize carbon footprints.</p>
            <a className="btn btn-primary" href="/about-v1">Read Full Story</a>
          </article>
          <figure className="waste-card" data-aos="zoom-in-sm">
            <Image src="/images/smarter.avif" alt="Sustainable wind farm landscape" fill sizes="420px" />
            <figcaption><strong>Enabling Smarter Waste Management</strong><small>Expected Valuation</small></figcaption>
            <div className="result-card"><span>Results:</span><small>Improvement saw in recycling rates</small><b><Counter prefix="+" end={400} suffix="%" /></b></div>
          </figure>
          <div className="environment-details" data-aos="fade-left-sm">
            <article><span><FaRegSun /></span><div><h5>Analyze real-time data</h5><p>Through real-time analytics and smart routing, our system optimizes logistics to cut fuel usage and lower emissions.</p></div></article>
            <hr />
            <article><span><FaGlobe /></span><div><h5>Global sustainability goals</h5><p>With AI-powered forecasting and adaptive controls, our tools ensure efficient energy use across facilities.</p></div></article>
          </div>
        </div>
      </div>
    </section>
  );
}
