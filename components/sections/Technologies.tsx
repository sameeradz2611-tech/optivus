import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import SectionBadge from "../SectionBadge";
import { technologies } from "../data";

export default function Technologies() {
  return (
    <section className="section" id="services">
      <div className="container">
        <header className="section-header row" data-aos="fade-up-sm">
          <div className="col-10 lg-col-8">
            <SectionBadge tone="primary" className="badge-primary">Featured Technologies</SectionBadge>
            <h2 className="h1 text-balance">Technologies we've built</h2>
            <p className="text-balance">Using machine learning to track usage patterns, our platform reduces energy overuse and improves operational sustainability.</p>
            <a className="btn btn-secondary" href="/services">Explore All Services</a>
          </div>
        </header>
        <div className="technology-grid">
          {technologies.map((item) => (
            <Link className="technology-card" href="/contact" key={item.title} data-aos="zoom-in-sm">
              <Image src={item.image} alt={item.title} fill sizes="(max-width: 1024px) 50vw, 25vw" />
              <div className="bg-gradient" />
              <div className="tech-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <span className="circle-arrow"><FaArrowRight /><FaArrowRight /></span>
              <div className="tech-copy"><h4>{item.title}</h4><small>{item.title === "Predictive Analytics Engine" ? "Expected Valuation" : item.title === "Cloud AI Integration" ? "Revenue Forecast" : item.title === "Optivus AI Assistant" ? "Market Potential" : "Growth Projections"}</small></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
