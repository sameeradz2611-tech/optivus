"use client";

import { useState } from "react";
import SectionBadge from "../SectionBadge";
import { faqs } from "../data";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section faq-section">
      <div className="container faq-layout">
        <div className="faq-copy" data-aos="fade-right-sm">
          <SectionBadge tone="tertiary" className="badge-tertiary">FAQs</SectionBadge>
          <h2 className="h1 text-balance">Answers to your common queries</h2>
          <p>For any unanswered questions, reach out to our support team via email. We'll respond as soon as possible to assist you.</p>
          <a className="btn btn-secondary" href="/contact">Contact Support</a>
        </div>
        <div className="faq-list" data-aos="fade-left-sm">
          {faqs.map(([question, answer], index) => {
            const isOpen = open === index;
            return (
              <article className={isOpen ? "open" : ""} key={question}>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : index)}><h6>{question}</h6><span>{isOpen ? "−" : "+"}</span></button>
                <div className="faq-answer"><p>{answer}</p></div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
