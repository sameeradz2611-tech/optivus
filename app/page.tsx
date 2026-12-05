import Image from "next/image";

const industries = [
  { title: "Healthcare Industry", text: "AI diagnostics, patient management, and predictive health analytics.", icon: "/images/icons/health-care.svg" },
  { title: "Retail Business", text: "Art logistics, supply chain automation, and real-time inventory.", icon: "/images/icons/retail.svg" },
  { title: "Education Industry", text: "Personalized learning tools, adaptive assessments, and virtual tutoring.", icon: "/images/icons/education.svg" },
  { title: "Finance Management", text: "Renewable energy grids, emission monitoring, and sustainable resources.", icon: "/images/icons/finance.svg" },
];

const technologies = [
  { title: "Predictive Analytics", metric: "Expected Valuation", image: "/images/services/services-9.avif" },
  { title: "Cloud AI Integration", metric: "Revenue Forecast", image: "/images/services/services-10.avif" },
  { title: "Optivus AI Assistant", metric: "Market Potential", image: "/images/services/services-11.avif" },
  { title: "Cloud Computing", metric: "Growth Projections", image: "/images/services/services-12.avif" },
];

const steps = [
  { title: "Book a free meeting with our expert", text: "We begin by understanding your business challenges and objectives. Our team collaborates with you to identify areas where AI can make the most impact.", image: "/images/faq/faq-1.avif" },
  { title: "Develop a customized AI strategy", text: "Based on the insights gathered, we design a tailored AI strategy that aligns with your business goals. This includes selecting the right technologies.", image: "/images/faq/faq-2.avif" },
  { title: "Automate your workflow with AI tools", text: "Based on the insights gathered, we design a tailored AI strategy that aligns with your business goals. This includes selecting the right technologies.", image: "/images/faq/faq-3.webp" },
  { title: "Scale and evolve your AI strategy", text: "Based on the insights gathered, we design a tailored AI strategy that aligns with your business goals. This includes selecting the right technologies.", image: "/images/faq/faq-4.webp" },
];

const faqs = [
  ["What industries does Optivus serve?", "Optivus serves healthcare, finance, e-commerce, manufacturing, and technology sectors, providing tailored AI solutions for each industry's specific needs."],
  ["What is Optivus, and what does the company do?", "Optivus is an AI-powered technology company that develops smart automation and data intelligence tools for businesses."],
  ["How can I get started with Optivus solutions?", "You can schedule a free demo or consultation through our website to explore the best solutions for your business needs."],
  ["What makes Optivus' AI solutions unique?", "Our AI is trained on industry-specific data and continually learns from user behavior, providing highly personalized and accurate insights."],
  ["Do you provide ongoing support after implementation?", "Yes, we offer ongoing support, regular updates, and dedicated account managers to ensure long-term success."],
];

export default function Home() {
  return (
    <main>
      <header className="nav-shell">
        <nav className="container nav">
          <a className="brand" href="#" aria-label="Optivus home">
            <span className="brand-mark"><i /><i /><i /><i /></span>
            <strong>Optivus</strong>
          </a>
          <div className="nav-links">
            <a href="#">All Pages</a>
            <a href="#pricing">Pricing</a>
            <a href="#services">Services</a>
            <a href="#reviews">Reviews</a>
          </div>
          <a className="nav-cta" href="#contact">Get This Template</a>
        </nav>
      </header>

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="product-pill"><span>◎</span><div><small>Product Hunt</small><strong>#1 Product of the Day</strong></div></div>
            <h1>Work Smarter,<br />Not <span>Harder</span></h1>
            <p>Join hundreds of companies who've doubled their efficiency while cutting costs by 40% through smart AI integration.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#contact">Get Started Now <b>↗</b></a>
              <a className="video-link" href="#story"><span>▶</span> Watch our video</a>
            </div>
          </div>

          <div className="hero-visual" aria-label="AI analytics dashboard preview">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <article className="mini-card analytics-card">
              <div className="card-top"><span>Real-time analytics</span><b>•••</b></div>
              <p>AI market is expected to grow by <strong>59%</strong> in 2025</p>
              <div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </article>
            <article className="mini-card identity-card">
              <div className="face-frame">
                <div className="scan-line" />
                <Image src="/images/review/guy.avif" alt="AI face analysis" width={180} height={180} />
                <span className="score">100%</span>
              </div>
              <strong>Identity Verification</strong>
              <small>AI Face Detection</small>
            </article>
            <article className="mini-card data-card">
              <div className="card-top"><span>Identity Verification</span><span className="status-dot" /></div>
              <p>Our Success Rate</p>
              <div className="donut"><span>75%</span></div>
              <div className="legend"><span><i className="lime" />63%</span><span><i className="blue" />24%</span><span><i />13%</span></div>
            </article>
            <div className="floating-stat"><small>AI Accuracy</small><strong>98.7%</strong></div>
          </div>
        </div>
        <div className="container brand-row">
          {[1, 2, 3, 4, 5].map((n) => <Image key={n} src={`/images/brands/brand${n}.svg`} alt={`Brand ${n}`} width={140} height={42} />)}
        </div>
      </section>

      <section className="section story" id="story">
        <div className="container">
          <header className="section-heading">
            <span className="eyebrow lime"><i /> Saves Environment</span>
            <h2>Bringing change in the industry<br />by making impactful solutions</h2>
          </header>
          <div className="story-grid">
            <article className="story-card siteforge">
              <span className="corner-logo"><Image src="/images/icons/siteforge.svg" alt="" width={28} height={28} /></span>
              <h3><mark>Optivus</mark> helped <mark>SiteForge</mark> to integrate advanced AI analytics to optimize their energy consumption by <mark>76%</mark> last year.</h3>
              <p>By predicting energy demand and automating resource allocation, our tools help reduce waste and minimize carbon footprints.</p>
              <a className="btn btn-primary" href="#services">Read Full Story</a>
            </article>
            <article className="story-card waste-card">
              <div className="waste-image">
                <Image src="/images/smarter.avif" alt="Wind farm and sustainable landscape" fill sizes="(max-width: 800px) 100vw, 420px" />
              </div>
              <div className="waste-copy">
                <small>Enabling Smarter Waste Management</small>
                <span>Expected Valuation</span>
                <strong>+400%</strong>
              </div>
            </article>
            <div className="story-side">
              <article><span className="yellow-dot" /><h3>Analyze real-time data</h3><p>Through real-time analytics and smart routing, our system optimizes logistics to cut fuel usage and lower emissions.</p></article>
              <article><span className="green-dot" /><h3>Global sustainability goals</h3><p>With AI-powered forecasting and adaptive controls, our tools ensure efficient energy use across facilities.</p></article>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section-heading">
            <span className="eyebrow blue"><i /> Key Sectors</span>
            <h2>Industries we worked on</h2>
            <p>Revolutionizing the Tech Landscape with AI-Driven Solutions That Power Innovation and Scale Beyond Limits.</p>
          </header>
          <div className="industry-grid">
            {industries.map((item) => (
              <article className="industry-card" key={item.title}>
                <Image src={item.icon} alt="" width={48} height={48} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <header className="section-heading">
            <span className="eyebrow lime"><i /> Featured Technologies</span>
            <h2>Technologies we've built</h2>
            <p>Using machine learning to track usage patterns, our platform reduces energy overuse and improves operational sustainability.</p>
            <a className="btn btn-white" href="#contact">Explore All Services</a>
          </header>
          <div className="technology-grid">
            {technologies.map((item, index) => (
              <article className="technology-card" key={item.title}>
                <Image src={item.image} alt={item.title} fill sizes="(max-width: 700px) 84vw, 25vw" />
                <div className="tech-shade" />
                <div className="tech-tags"><span>{index === 3 ? "IoT" : "AI"}</span><span>{index === 3 ? "Mobile Dev" : "Technology"}</span></div>
                <div className="tech-arrow">↗</div>
                <div className="tech-copy"><h3>{item.title}</h3><small>{item.metric}</small></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section process">
        <div className="container">
          <header className="section-heading">
            <span className="eyebrow lime"><i /> Get Started</span>
            <h2>Getting started is super simple</h2>
            <p>By automating equipment schedules and monitoring consumption, we help businesses lower utility costs and environmental impact.</p>
          </header>
          <div className="steps">
            {steps.map((step, index) => (
              <article className="step" key={step.title}>
                <div className="step-copy">
                  <span className="step-number">Step 0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
                <div className="step-image"><Image src={step.image} alt={step.title} fill sizes="(max-width: 700px) 100vw, 680px" /></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="reviews">
        <div className="container">
          <header className="section-heading">
            <span className="eyebrow lime"><i /> Testimonials</span>
            <h2>Trusted by 5900+ businesses</h2>
            <p>Leveraging data-driven insights, we streamline resource distribution and support your path to a greener footprint.</p>
          </header>
          <div className="testimonial-layout">
            <article className="testimonial-feature">
              <div className="stars">★★★★★</div>
              <blockquote>“Optivus transformed our data analysis process with their AI tools. We're now making smarter decisions faster than ever before! Their face detection technology improved our security systems beyond expectations.”</blockquote>
              <div className="person"><Image src="/images/review/cody.avif" alt="Ronald Richards" width={52} height={52} /><div><strong>Ronald Richards</strong><small>Project Manager</small></div></div>
            </article>
            <article className="testimonial-stat"><small>Facts and Numbers</small><strong>7200+</strong><p>Deployments in healthcare, retail, and finance industries.</p></article>
          </div>
        </div>
      </section>

      <section className="section blog" id="pricing">
        <div className="container">
          <header className="section-heading">
            <span className="eyebrow lime"><i /> Blog</span>
            <h2>Latest news from the industry</h2>
            <p>By analyzing historical trends and real-time data, our solution enables smarter energy planning and reduced overhead.</p>
          </header>
          <div className="blog-grid">
            <article className="blog-card"><Image src="/images/blog/data.avif" alt="AI for startups" fill sizes="(max-width: 700px) 100vw, 33vw" /><div className="blog-shade" /><div className="blog-copy"><div className="tech-tags"><span>AI</span><span>Marketing</span></div><h3>AI for Startups: Cost-Effective Tools to Accelerate Growth</h3><p>Exploring AI and environmental real-world applications.</p></div></article>
            <article className="blog-card"><Image src="/images/blog/machine.avif" alt="Machine learning trends" fill sizes="(max-width: 700px) 100vw, 33vw" /><div className="blog-shade" /><div className="blog-copy"><div className="tech-tags"><span>Machine Learning</span><span>Data Science</span></div><h3>Machine Learning Trends to Watch in 2026</h3><p>Discover the latest advancements and predictions in machine learning.</p></div></article>
            <article className="blog-card"><Image src="/images/blog/technology.avif" alt="Future of AI" fill sizes="(max-width: 700px) 100vw, 33vw" /><div className="blog-shade" /><div className="blog-copy"><div className="tech-tags"><span>Innovation</span><span>AI</span></div><h3>The Future of Tech: How AI is Shaping Tomorrow's Innovations</h3><p>A look at how artificial intelligence is transforming industries and daily life.</p></div></article>
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-layout">
          <div className="faq-copy">
            <span className="eyebrow lime"><i /> FAQs</span>
            <h2>Answers to your<br />common queries</h2>
            <p>For any unanswered questions, reach out to our support team via email. We'll respond as soon as possible.</p>
            <a className="btn btn-primary" href="#contact">Contact Support</a>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<span>+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" id="contact">
        <div className="container cta-layout">
          <div><h2>Ready to transform<br />your business with AI?</h2><p>Discover how Optivus can help you drive innovation, streamline operations, and achieve your goals.</p><a className="btn btn-primary" href="mailto:hello@optivus.ai">Get This Template</a></div>
          <div className="cta-bars"><article><span>30%</span><i /></article><article><span>75%</span><i /></article><article><span>30k+</span><i /></article></div>
        </div>
      </section>

      <footer>
        <div className="container footer-grid">
          <div className="footer-brand"><a className="brand" href="#"><span className="brand-mark"><i /><i /><i /><i /></span><strong>Optivus</strong></a><p>Advanced AI solutions for smarter businesses and sustainable growth.</p><div className="socials"><span>f</span><span>𝕏</span><span>◎</span><span>in</span></div></div>
          <div><h3>Quick Links</h3><a href="#">Elements</a><a href="#">Pricing</a><a href="#">About Us</a><a href="#">404 Error</a></div>
          <div><h3>Support</h3><a href="#">Contact Us</a><a href="#reviews">Testimonials</a><a href="#">Team</a><a href="#">How It Works</a></div>
          <div><h3>Address</h3><p>123 Innovation Drive,<br />Tech City, CA 94016, USA</p><p>Phone: +1 (800) 555-56</p></div>
        </div>
        <div className="container footer-bottom"><span>Copyright © 2025 Themefisher. All Rights Reserved.</span><div><a href="#">Privacy Policy</a><a href="#">Terms of Service</a></div></div>
      </footer>
    </main>
  );
}
