import Image from "next/image";
import SectionBadge from "../SectionBadge";
import { industries } from "../data";

export default function Sectors() {
  return (
    <section className="section">
      <div className="container">
        <header className="section-header row" data-aos="fade-up-sm">
          <div className="col-10 lg-col-8">
            <SectionBadge tone="secondary" className="badge-secondary">Key Sectors</SectionBadge>
            <h2 className="h1 text-balance">Industries we worked on</h2>
            <p className="text-balance">Revolutionizing the Tech Landscape with AI-Driven Solutions That Power Innovation and Scale Beyond Limits.</p>
          </div>
        </header>
        <div className="sector-grid">
          {industries.map((item, index) => (
            <article className="sector-card" key={item.title} data-aos="fade-up-sm" data-aos-duration={index % 2 ? "1200" : "1000"}>
              <Image src={item.icon} alt="" width={60} height={60} />
              <h5>{item.title}</h5>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
