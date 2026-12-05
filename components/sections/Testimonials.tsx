"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import SectionBadge from "../SectionBadge";
import Counter from "../Counter";
import { testimonials } from "../data";

export default function Testimonials() {
  return (
    <section className="section" id="reviews">
      <div className="container">
        <header className="section-header row" data-aos="fade-up-sm">
          <div className="col-10 lg-col-8">
            <SectionBadge tone="tertiary" className="badge-tertiary">Testimonials</SectionBadge>
            <h2 className="h1 text-balance">Trusted by 5900+ businesses</h2>
            <p className="text-balance">Leveraging data-driven insights, we streamline resource distribution and support your path to a greener footprint.</p>
          </div>
        </header>
        <div className="testimonial-layout">
          <div className="testimonial-slider" data-aos="fade-right-sm">
            <Swiper modules={[Pagination]} grabCursor pagination={{ clickable: true }} loop spaceBetween={16}>
              {testimonials.map((item) => (
                <SwiperSlide key={item.name}>
                  <article className="testimonial-card">
                    <div className="star-rating" style={{ "--rating": item.rating } as React.CSSProperties} aria-label={`${item.rating} out of 5 stars`} />
                    <h5>“{item.quote}”</h5>
                    <div className="testimonial-person"><Image src={item.avatar} alt={item.name} width={56} height={56} /><div><strong>{item.name}</strong><small>{item.designation}</small></div></div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <article className="facts-card" data-aos="fade-left-sm">
            <h6>Facts and Numbers</h6>
            <Counter end={7200} suffix="+" />
            <p>Deployments in healthcare, retail, and finance industries.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
