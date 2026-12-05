"use client";

import Image from "next/image";
import { useState } from "react";
import { FaArrowUp } from "react-icons/fa6";
import SectionBadge from "../SectionBadge";
import { steps } from "../data";

export default function Process() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section">
      <div className="container">
        <header className="section-header row" data-aos="fade-up-sm">
          <div className="col-10 lg-col-8">
            <SectionBadge tone="secondary" className="badge-secondary">Get Started</SectionBadge>
            <h2 className="h1 text-balance">Getting started is super simple</h2>
            <p className="text-balance">By automating equipment schedules and monitoring consumption, we help businesses lower utility costs and environmental impact.</p>
          </div>
        </header>
        <div className="process-list">
          {steps.map((step, index) => {
            const isOpen = open === index;
            return (
              <article className={`process-step ${isOpen ? "open" : ""}`} key={step.title} role="button" tabIndex={0} aria-expanded={isOpen} onClick={() => setOpen(index)} onKeyDown={(event) => (event.key === "Enter" || event.key === " ") && (event.preventDefault(), setOpen(index))} data-aos="fade-up-sm">
                <div className="process-row">
                  <span className={`step-badge step-${index + 1}`}>Step 0{index + 1}</span>
                  <h4>{step.title}</h4>
                  <p>{step.text}</p>
                  <button type="button" aria-label={`${isOpen ? "Close" : "Open"} ${step.title}`} onClick={(event) => { event.stopPropagation(); setOpen(isOpen ? -1 : index); }}><FaArrowUp /></button>
                </div>
                <div className="step-media"><Image src={step.image} alt={step.title} fill sizes="(max-width: 768px) 100vw, 1320px" /></div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
