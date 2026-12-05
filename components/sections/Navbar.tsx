"use client";

import Image from "next/image";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa6";

const pages = ["Home","Blog","Contact Us","About Us v1","Elements","Reviews","About Us v2","Services","Terms","Pricing Plan v1","Team","Privacy Policy","Pricing Plan v2","How It Works","404 Error"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="container navbar" aria-label="Main navigation">
        <a href="#" className="logo" aria-label="Optivus home">
          <span className="logo-mark" aria-hidden="true"><i /><i /><i /><i /></span>
          <strong>Optivus</strong>
        </a>
        <div className="desktop-menu">
          <div className="pages-menu">
            <button className="pages-trigger" type="button">All Pages <FaChevronDown /></button>
            <div className="mega-menu">
              <div className="mega-grid">
                {pages.map((page, index) => <a className={index === 0 ? "current" : ""} href={index === 0 ? "#" : "#"} key={page}>{page}</a>)}
              </div>
              <Image src="/images/smarter.avif" alt="Optivus page preview" width={214} height={168} />
            </div>
          </div>
          <a href="#pricing">Pricing</a>
          <a href="#services">Services</a>
          <a href="#reviews">Reviews</a>
        </div>
        <a className="btn btn-secondary nav-cta" href="#contact">Get This Template</a>
        <button className={`hamburger ${open ? "open" : ""}`} type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          <i /><i /><i />
        </button>
        {open && (
          <div className="mobile-menu">
            {pages.map((page, index) => <a className={index === 0 ? "current" : ""} href="#" key={page} onClick={() => setOpen(false)}>{page}</a>)}
            <a href="#pricing" onClick={() => setOpen(false)}>Pricing</a>
            <a href="#services" onClick={() => setOpen(false)}>Services</a>
            <a href="#reviews" onClick={() => setOpen(false)}>Reviews</a>
            <a className="btn btn-secondary" href="#contact" onClick={() => setOpen(false)}>Get This Template</a>
          </div>
        )}
      </nav>
    </header>
  );
}
