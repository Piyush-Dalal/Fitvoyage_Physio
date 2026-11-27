import React, { useEffect, useState } from "react";
import heroImage from "../reference/physio1.jfif";
import backPainImage from "../reference/Physio5.jfif";
import sportsImage from "../reference/physio2.jfif";
import tapingImage from "../reference/physio3.jfif";
import recoveryImage from "../reference/physio4.jfif";
import profileImage from "../reference/physio7.png";

const clinicPhone = "7499873469";
const formattedPhone = "+91 74998 73469";

const services = [
  {
    number: "01",
    title: "Back pain",
    description:
      "Support for back and neck discomfort, stiffness, and movement limitations—with practical guidance for everyday life.",
    image: backPainImage,
    imageAlt: "Physiotherapist helping a patient with back and posture support",
  },
  {
    number: "02",
    title: "Sports injury",
    description:
      "Thoughtful rehabilitation to help restore strength, mobility, and confidence as you work towards returning to activity.",
    image: sportsImage,
    imageAlt: "Physiotherapist supporting an athlete with a lower-leg injury",
    detailImage: tapingImage,
    detailImageAlt: "Kinesiology tape applied to a patient's knee",
  },
  {
    number: "03",
    title: "Post-surgery rehab",
    description:
      "Guided recovery after surgery, shaped around your clinician’s advice and your gradual return to daily movement.",
    image: recoveryImage,
    imageAlt: "Physiotherapist carefully supporting a patient's foot and ankle",
  },
];

const testimonials = [
  "I felt heard from the first appointment. We talked through what I wanted to work towards and took it one step at a time.",
  "The exercises made sense for my routine, and I always knew what we were working on and why.",
  "I appreciated the patience and encouragement. It made getting back to movement feel much less daunting.",
];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M20 5.5c-2.8 6.1-9.7 8.3-9.7 16.4A9.7 9.7 0 0 0 20 31.6a9.7 9.7 0 0 0 9.7-9.7C29.7 13.8 22.8 11.6 20 5.5Z" stroke="currentColor" strokeWidth="2.2" />
        <path d="M20 12.5c-1.6 4.1-5.3 5.4-5.3 9.5a5.3 5.3 0 0 0 10.6 0c0-4.1-3.7-5.4-5.3-9.5Z" fill="currentColor" />
      </svg>
    </span>
  );
}

function Wordmark({ footer = false }) {
  return (
    <a className={`wordmark${footer ? " footer-wordmark" : ""}`} href="#home" aria-label="FitVoyage home">
      <BrandMark />
      <span className="wordmark-text">FitVoyage<span className="wordmark-dot">.</span></span>
    </a>
  );
}

function Eyebrow({ children }) {
  return <p className="eyebrow"><span className="eyebrow-line" />{children}</p>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Wordmark />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav className={`site-nav${menuOpen ? " is-open" : ""}`} id="primary-navigation" aria-label="Main navigation">
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#about" onClick={closeMenu}>About me</a>
          <a href="#stories" onClick={closeMenu}>Patient stories</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="button button-small" href="#contact" onClick={closeMenu}>Book appointment</a>
        </nav>
      </div>
    </header>
  );
}

function HeroArtwork() {
  return (
    <div className="hero-art">
      <img src={heroImage} alt="Physiotherapist guiding an older patient through a leg mobility exercise" />
      <div className="hero-photo-caption">
        <span>GUIDED MOVEMENT</span>
        <span>Care that meets your pace</span>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <Eyebrow>Physiotherapy </Eyebrow>
          <h1>Move beyond pain.<br /><span>Back to your life.</span></h1>
          <p className="hero-intro">Personalised physiotherapy to help you move with more comfort, strength, and confidence—one considered step at a time.</p>
          <div className="hero-actions">
            <a className="button" href="#contact">Book an appointment <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#services">Explore our services <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-note">
            <span className="note-icon" aria-hidden="true">✳</span>
            <p>Care that starts with listening<br /><span>and moves at your pace.</span></p>
          </div>
        </div>
        <HeroArtwork />
      </div>
      <div className="hero-bottom container">
        <span>BACK PAIN</span><span>SPORTS INJURY</span><span>POST-SURGERY REHAB</span>
        <span className="scroll-hint">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></span>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="section-heading services-heading">
          <div>
            <Eyebrow>How we can help</Eyebrow>
            <h2>Find your way<br />back to <span>moving well.</span></h2>
          </div>
          <p className="section-intro">Every recovery is different. We’ll understand what matters to you and build a plan around your needs, goals, and everyday life.</p>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article className="service-item" key={service.number}>
              <span className="service-number">{service.number}</span>
              <div className="service-visual">
                {service.image ? (
                  <div className="service-photo-wrap">
                    <img className="service-photo" src={service.image} alt={service.imageAlt} loading="lazy" />
                    {service.detailImage && (
                      <img className="service-photo-detail" src={service.detailImage} alt={service.detailImageAlt} loading="lazy" />
                    )}
                  </div>
                ) : (
                  <span className="service-icon">{service.icon}</span>
                )}
              </div>
              <div className="service-description">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <a className="service-link" href="#contact" aria-label={`Book an appointment for ${service.title}`}>Explore care <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
        <p className="service-disclaimer">Your physiotherapist will discuss whether a treatment plan is appropriate for you.</p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-me section" id="about">
      <div className="container about-grid">
        <div className="about-profile">
          <div className="profile-image">
            <img
              src={profileImage}
              alt="Temporary profile image placeholder; replace with the physiotherapist's portrait"
              loading="lazy"
            />
            <span className="profile-image-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.6" />
                <path d="M5 20c.5-3.3 3.2-5.3 7-5.3s6.5 2 7 5.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </span>
          </div>
          <p className="profile-image-note">Temporary profile image — replace before publishing</p>
        </div>
        <div className="about-copy">
          <Eyebrow>About me</Eyebrow>
          <h2>Meet your<br /><span>physiotherapist.</span></h2>
          <h3 className="profile-name">Your Name</h3>
          <p className="profile-role">Physiotherapist · FitVoyage </p>
          <p className="profile-bio">Add a short introduction about yourself and how you support people through their recovery.</p>
          <div className="profile-facts">
            <article>
              <span>EDUCATION</span>
              <strong>Add your qualification and institution</strong>
            </article>
            <article>
              <span>EXPERIENCE</span>
              <strong>Add your years of clinical experience</strong>
            </article>
          </div>
          <a className="text-link" href="#contact">Ask me a question <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}

function Stories() {
  return (
    <section className="stories section" id="stories">
      <div className="container">
        <div className="stories-heading">
          <div>
            <Eyebrow>A little encouragement</Eyebrow>
            <h2>Every journey<br />starts <span>somewhere.</span></h2>
          </div>
          <p>Small, steady steps can help you feel more at home in your body again.</p>
        </div>
        <div className="story-grid">
          {testimonials.map((testimonial, index) => (
            <article className={`story-card${index === 1 ? " story-card-featured" : ""}`} key={testimonial}>
              <span className="story-stars" aria-label="Five out of five stars">★★★★★</span>
              <blockquote>“{testimonial}”</blockquote>
              <div className="story-author">
                <span className="author-avatar" aria-hidden="true">{String.fromCharCode(65 + index)}</span>
                <span><strong>FitVoyage patient</strong></span>
              </div>
            </article>
          ))}
        </div>
        <p className="story-note">Sample testimonial copy—replace with approved patient feedback before publishing.</p>
      </div>
    </section>
  );
}

function AppointmentForm() {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      "Hello FitVoyage, I'd like to request an appointment.",
      `Name: ${String(formData.get("name")).trim()}`,
      `Phone: ${String(formData.get("phone")).trim()}`,
      `I need help with: ${String(formData.get("service"))}`,
    ].join("\n");
    window.location.assign(`https://wa.me/91${clinicPhone}?text=${encodeURIComponent(message)}`);
  }

  return (
    <form className="appointment-form" onSubmit={handleSubmit}>
      <div className="form-topline"><span>FITVOYAGE</span><span>01 — BOOKING</span></div>
      <h3>Request an appointment</h3>
      <p>Share a few details to start the conversation.</p>
      <label htmlFor="name">Your name</label>
      <input id="name" name="name" type="text" autoComplete="name" placeholder="e.g. Aditi Patil" required />
      <label htmlFor="phone">Phone number</label>
      <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Your mobile number" pattern="[0-9+() -]{8,18}" required />
      <label htmlFor="service">What would you like help with?</label>
      <select id="service" name="service" defaultValue="" required>
        <option value="" disabled>Select a service</option>
        <option>Back pain</option>
        <option>Sports injury</option>
        <option>Post-surgery rehabilitation</option>
        <option>Something else</option>
      </select>
      <button className="button form-submit" type="submit">Continue on WhatsApp <span aria-hidden="true">↗</span></button>
      <p className="form-privacy">Submitting opens WhatsApp with your message. Your details are not stored on this website.</p>
    </form>
  );
}

function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <Eyebrow>Your next step</Eyebrow>
          <h2>Let’s get you<br /><span>moving forward.</span></h2>
          <p>Have a question or ready to book? Send us a message and we’ll be in touch to help you plan your first visit.</p>
          <div className="contact-details">
            <a href={`tel:+91${clinicPhone}`}><span className="detail-label">CALL US</span><span>{formattedPhone} <span aria-hidden="true">↗</span></span></a>
            <a href={`https://wa.me/91${clinicPhone}`} target="_blank" rel="noopener noreferrer"><span className="detail-label">WHATSAPP</span><span>Chat with FitVoyage <span aria-hidden="true">↗</span></span></a>
            <div><span className="detail-label">VISIT US</span></div>
          </div>
        </div>
        <AppointmentForm />
      </div>
    </section>
  );
}

function WhatsAppButton() {
  const message = encodeURIComponent("Hello FitVoyage, I'd like to ask about an appointment.");
  return (
    <a className="whatsapp-float" href={`https://wa.me/91${clinicPhone}?text=${message}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with FitVoyage on WhatsApp">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.8a8.2 8.2 0 1 1 16-3.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8.2 7.9c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .5l-.5.7c-.2.2-.2.4 0 .6.4.7 1 1.3 1.7 1.7.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .3-.2 1.1-.7 1.4-.5.4-1.1.5-1.8.3-.6-.1-1.4-.4-2.4-1-1.2-.7-2.1-1.8-2.4-2.2-.3-.4-.8-1.1-.8-2s.4-1.4.6-1.9Z" fill="currentColor" />
      </svg>
      <span>WhatsApp us</span>
    </a>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <Wordmark footer />
        <p>Helping you move with more confidence.</p>
        <a className="footer-top" href="#home">BACK TO TOP <span aria-hidden="true">↑</span></a>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} FitVoyage Physiotherapy</span>
        <span>Care that moves with you.</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <About />
        <Stories />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
