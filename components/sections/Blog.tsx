import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import SectionBadge from "../SectionBadge";
import { posts } from "../data";

export default function Blog() {
  return (
    <section className="section" id="pricing">
      <div className="container">
        <header className="section-header row" data-aos="fade-up-sm">
          <div className="col-10 lg-col-8">
            <SectionBadge tone="secondary" className="badge-secondary">Blog</SectionBadge>
            <h2 className="h1 text-balance">Latest news from the industry</h2>
            <p className="text-balance">By analyzing historical trends and real-time data, our solution enables smarter energy planning and reduced overhead.</p>
          </div>
        </header>
        <div className="blog-grid">
          {posts.map((post) => (
            <Link className="blog-card" href={post.href} key={post.title} data-aos="fade-up-sm">
              <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" />
              <div className="bg-gradient" />
              <span className="circle-arrow"><FaArrowRight /><FaArrowRight /></span>
              <div className="blog-copy">
                <div className="blog-tags">{post.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <h5>{post.title}</h5>
                <p>{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
