import { ArrowRight, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import "./App.css";

function App() {

const galleryItems = [
  { type: "image", src: "/images/Gallery1.JPG" },
  { type: "image", src: "/images/Gallery2.JPG" },
  { type: "image", src: "/images/Gallery3.JPG" },
  { type: "image", src: "/images/Gallery4.JPG" },
  { type: "image", src: "/images/Gallery5.JPG" },
  { type: "image", src: "/images/Gallery6.JPG" },
  { type: "video", src: "/images/Gallery7.MP4" },
  { type: "image", src: "/images/Gallery8.JPG" },
  { type: "image", src: "/images/Gallery9.JPG" },
  { type: "image", src: "/images/Gallery10.JPG" },
  { type: "image", src: "/images/Gallery11.JPG" },
  { type: "image", src: "/images/Gallery12.JPG" },
  { type: "image", src: "/images/Gallery13.JPG" },
];

const [galleryIndex, setGalleryIndex] = useState(0);

const [galleryPaused, setGalleryPaused] = useState(false);

const nextGalleryImage = () => {
  setGalleryIndex((prev) =>
    prev === galleryItems.length - 1 ? 0 : prev + 1
  );
};

const previousGalleryImage = () => {
  setGalleryIndex((prev) =>
    prev === 0 ? galleryItems.length - 1 : prev - 1
  );
};

useEffect(() => {
  if (galleryPaused) return;

  const interval = setInterval(() => {
    setGalleryIndex((prev) =>
      prev === galleryItems.length - 1 ? 0 : prev + 1
    );
  }, 5000);

  return () => clearInterval(interval);
}, [galleryPaused]);

  const [menuOpen, setMenuOpen] = useState(false);

  const [formStatus, setFormStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleProjectSubmit = async (event) => {
  event.preventDefault();


  setIsSubmitting(true);
  setFormStatus("");

  const formData = new FormData(event.target);

  formData.append(
    "access_key",
    import.meta.env.VITE_WEB3FORMS_KEY
  );

  formData.append(
    "subject",
    "New Choice Weld Project Enquiry"
  );

  const object = Object.fromEntries(formData);
  const json = JSON.stringify(object);

  try {
    const response = await fetch(
      "https://api.web3forms.com/submit",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      }
    );

    const result = await response.json();

    if (result.success) {
      setFormStatus(
        "Thank you. Your project details have been received. The Choice Weld team will get back to you."
      );

      event.target.reset();
    } else {
      setFormStatus(
        "Something went wrong. Please try again or contact Choice Weld directly."
      );
    }
  } catch (error) {
    setFormStatus(
      "Something went wrong. Please try again or contact Choice Weld directly."
    );
  } finally {
    setIsSubmitting(false);
  }
};

  const [whatsappOpen, setWhatsappOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <div className="site-shell">
      <header className="navbar">
        <div className="nav-inner">
          <button
            className="brand"
            onClick={() => scrollToSection("home")}
            aria-label="Go to home"
          >
<img
  src="/images/logo.jpg"
  alt="Choice Weld"
  className="brand-logo"
/>

<span className="brand-copy">
  <span className="brand-name">CHOICE WELD</span>
  <span className="brand-tagline">Metal Works</span>
</span>
          </button>

          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            <button onClick={() => scrollToSection("about")}>About</button>
            <button onClick={() => scrollToSection("services")}>Services</button>
            <button onClick={() => scrollToSection("work")}>Our Work</button>
            <button onClick={() => scrollToSection("contact")}>Contact</button>

            <button
              className="nav-cta"
              onClick={() => scrollToSection("project")}
            >
              Discuss Your Project
            </button>
          </nav>

          <button
            className="menu-button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-overlay" />
          <div className="hero-grid" />

          <div className="hero-content">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              <p className="eyebrow">Precision Metalwork • Custom Fabrication</p>

              <h1>
                Built with purpose.
                <span>Finished with precision.</span>
              </h1>

              <p className="hero-description">
                Custom welding, steel fabrication and metalwork shaped around
                your needs — from security installations and gates to awnings,
                structures and bespoke projects.
              </p>

              <div className="hero-actions">
                <button
                  className="primary-button"
                  onClick={() => scrollToSection("project")}
                >
                  Discuss Your Project
                  <ArrowRight size={18} />
                </button>

                <button
                  className="secondary-button"
                  onClick={() => scrollToSection("work")}
                >
                  View Our Work
                </button>
              </div>
            </motion.div>

            <motion.div
              className="hero-side-card"
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            >
              <span className="side-card-label">Choice Weld</span>

              <p>
                Practical craftsmanship. Durable finishes. Metalwork made for
                real spaces and real requirements.
              </p>

              <div className="side-card-line" />

              <div className="side-card-meta">
                <span>Residential</span>
                <span>Commercial</span>
                <span>Custom</span>
              </div>
            </motion.div>
          </div>

          <div className="hero-footer">
            <a
              href="https://www.instagram.com/choiceweld/"
              target="_blank"
              rel="noreferrer"
            >
              <span style={{ fontSize: "1rem" }}>IG</span>
              Follow our work
            </a>

            <span>Scroll to explore</span>
          </div>
        </section>

       <section id="about" className="about-section">
  <div className="section-wrap about-grid">
    <div className="about-heading">
      <p className="section-kicker">About Choice Weld</p>

      <h2>
        Craftsmanship built around
        <span>purpose, strength and detail.</span>
      </h2>
    </div>

    <div className="about-copy">
      <p>
        Choice Weld provides custom welding, steel fabrication and metalwork
        for residential, commercial and specialised projects.
      </p>

      <p>
        Every job is approached with careful attention to function, durability
        and finish — whether it is a gate, fencing installation, awning,
        structural frame or a completely custom fabrication.
      </p>

      <div className="about-values">
        <div>
          <strong>Built to Fit</strong>
          <span>Custom solutions shaped around each project.</span>
        </div>

        <div>
          <strong>Built to Last</strong>
          <span>Durable workmanship designed for everyday use.</span>
        </div>

        <div>
          <strong>Built with Care</strong>
          <span>Precision and pride in every detail.</span>
        </div>
      </div>
    </div>
  </div>

  <div className="team-feature">
    <img
      src="/images/ChatGPT Image Aug 20, 2026, 02_38_38 PM.png"
      alt="Choice Weld team"
    />

    <div className="team-feature-copy">
      <span>The people behind the work</span>

      <h3>
        Built by people who
        <em>take pride in the craft.</em>
      </h3>
    </div>
  </div>
</section>

<section id="services" className="services-section">
  <div className="section-wrap">
    <div className="services-header">
      <div>
        <p className="section-kicker">What We Do</p>

        <h2>
          Metalwork made for
          <span>real requirements.</span>
        </h2>
      </div>

      <p>
        From security installations to custom fabrication, Choice Weld creates
        practical metalwork tailored to the space, purpose and finish required.
      </p>
    </div>

    <div className="services-list">
      <article className="service-row">
        <span className="service-number">01</span>

        <div>
          <h3>Gates & Security</h3>
          <p>
            Custom gates, burglar guards, security barriers and access solutions
            designed around your property.
          </p>
        </div>
      </article>

      <article className="service-row">
        <span className="service-number">02</span>

        <div>
          <h3>Awnings & Carports</h3>
          <p>
            Fabricated steel structures for covered parking, entrances,
            walkways and outdoor spaces.
          </p>
        </div>
      </article>

      <article className="service-row">
        <span className="service-number">03</span>

        <div>
          <h3>Fencing & Balustrades</h3>
          <p>
            Functional fencing, balustrades and protective steelwork for homes,
            businesses and larger sites.
          </p>
        </div>
      </article>

      <article className="service-row">
        <span className="service-number">04</span>

        <div>
          <h3>Custom Fabrication</h3>
          <p>
            Bespoke frames, supports, equipment structures, furniture and
            specialised metalwork built to requirement.
          </p>
        </div>
      </article>

      <article className="service-row">
        <span className="service-number">05</span>

        <div>
          <h3>Steel Work</h3>
          <p>
            Stainless steel and galvanised steel fabrication for durable,
            practical and long-lasting applications.
          </p>
        </div>
      </article>

      <article className="service-row">
        <span className="service-number">06</span>

        <div>
          <h3>Repairs & Alterations</h3>
          <p>
            Welding repairs, modifications and improvements to existing metal
            structures and installations.
          </p>
        </div>
      </article>
    </div>
  </div>
</section>

       <section id="work" className="work-section">
  <div className="section-wrap">
    <div className="work-header">
      <div>
        <p className="section-kicker">Our Work</p>

        <h2>
          Work that speaks
          <span>for itself.</span>
        </h2>
      </div>

      <p>
        A selection of recent fabrication, installation and custom metalwork
        completed by Choice Weld.
      </p>
    </div>

    <div className="work-grid">
      <article className="work-item work-item-large">
        <img src="/images/hero.jpg" alt="Choice Weld awning and carport project" />
        <div className="work-overlay">
          <span>01</span>
          <div>
            <p>Awnings & Carports</p>
            <h3>Built for everyday use.</h3>
          </div>
        </div>
      </article>

      <article className="work-item work-item-tall">
        <img
          src="/images/Fencing.JPG"
          alt="Choice Weld security fencing installation"
        />
        <div className="work-overlay">
          <span>02</span>
          <div>
            <p>Security Fencing</p>
            <h3>Strong boundaries. Clean finish.</h3>
          </div>
        </div>
      </article>

      <article className="work-item">
        <img
          src="/images/made to fit the space.JPG"
          alt="Choice Weld custom gate"
        />
        <div className="work-overlay">
          <span>03</span>
          <div>
            <p>Gates & Access</p>
            <h3>Made to fit the space.</h3>
          </div>
        </div>
      </article>

      <article className="work-item work-item-wide">
        <img
          src="/Built around req.JPG"
          alt="Choice Weld custom fabrication"
        />
        <div className="work-overlay">
          <span>04</span>
          <div>
            <p>Custom Fabrication</p>
            <h3>Built around the requirement.</h3>
          </div>
        </div>
      </article>

      <article className="work-item work-item-wide">
        <img
          src="/images/Workshop.JPG"
          alt="Choice Weld fencing fabrication project"
        />
        <div className="work-overlay">
          <span>05</span>
          <div>
            <p>Fabrication & Installation</p>
            <h3>From workshop to site.</h3>
          </div>
        </div>
      </article>

      <article className="work-item">
        <img
          src="/images/more than conven.JPG"
          alt="Choice Weld custom metalwork project"
        />
        <div className="work-overlay">
          <span>06</span>
          <div>
            <p>Bespoke Projects</p>
            <h3>More than conventional metalwork.</h3>
          </div>
        </div>
      </article>
    </div>
  </div>
</section>

<section id="gallery" className="gallery-section">
  <div className="section-wrap">
    <div className="gallery-header">
      <p className="section-kicker">More of Our Work</p>

      <h2>
        Crafted for real spaces.
        <span>Built for real requirements.</span>
      </h2>
    </div>

   <div
  className="gallery-slider"
  onMouseEnter={() => setGalleryPaused(true)}
  onMouseLeave={() => setGalleryPaused(false)}
  >
      <button
        className="gallery-arrow gallery-arrow-left"
        onClick={previousGalleryImage}
        aria-label="Previous image"
      >
        ←
      </button>

      <div className="gallery-stage">
  {galleryItems[galleryIndex].type === "video" ? (
    <motion.video
      key={galleryIndex}
      src={galleryItems[galleryIndex].src}
      controls
      muted
      playsInline
      autoPlay
      onPlay={() => setGalleryPaused(true)}
      onPause={() => setGalleryPaused(false)}
      onEnded={() => {
  setGalleryPaused(false);
  nextGalleryImage();
}}
      initial={{ opacity: 0, scale: 1.03 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    />
  ) : (
    <motion.img
      key={galleryIndex}
      src={galleryItems[galleryIndex].src}
      alt={`Choice Weld gallery project ${galleryIndex + 1}`}
      initial={{ opacity: 0, scale: 1.03 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    />
  )}
</div>

      <button
        className="gallery-arrow gallery-arrow-right"
        onClick={nextGalleryImage}
        aria-label="Next image"
      >
        →
      </button>
    </div>

    <div className="gallery-controls">
      <span>
        {String(galleryIndex + 1).padStart(2, "0")} /{" "}
        {String(galleryItems.length).padStart(2, "0")}
      </span>

      <div className="gallery-progress">
        <div
          className="gallery-progress-bar"
          style={{
            width: `${((galleryIndex + 1) / galleryItems.length) * 100}%`,
          }}
        />
      </div>
    </div>
  </div>
</section>

<section id="project" className="project-section">
  <div className="section-wrap project-grid">
    <div className="project-copy">
      <p className="section-kicker">Your Project</p>

      <h2>
        Tell us what
        <span>you need built.</span>
      </h2>

      <p>
        Every job is different. Describe what you need, where the work is
        required and any important measurements or details. If possible, attach
        a photo so the Choice Weld team can better understand the project.
      </p>

      <div className="project-note">
        <span>What happens next</span>
        <p>
          Once your details are received, Choice Weld will review the
          requirements and get back to you regarding pricing and the next steps.
        </p>
      </div>
    </div>

    <form className="project-form"
     onSubmit={handleProjectSubmit}
     >
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="name">Name</label>
          <input id="name" type="text" name="name" placeholder="Your name" required />
        </div>

        <div className="form-field">
          <label htmlFor="phone">Phone / WhatsApp</label>
          <input id="phone" type="tel"  name="phone" placeholder="Your number" required />
        </div>
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" placeholder="Optional" />
        </div>

        <div className="form-field">
          <label htmlFor="location">Location</label>
          <input id="location" type="text"  name="location" placeholder="Area / suburb" />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="service">Type of Work</label>
        <select id="service"  name="service" defaultValue="">
          <option value="" disabled>
            Select a service
          </option>
          <option>Gates & Security</option>
          <option>Awnings & Carports</option>
          <option>Fencing & Balustrades</option>
          <option>Custom Fabrication</option>
          <option>Steel Work</option>
          <option>Repairs & Alterations</option>
          <option>Other</option>
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="description">Describe the Job</label>
        <textarea
          id="description"
          name="description"
          rows="6"
          required
          placeholder="Tell us what you need done, approximate measurements, materials if known, and any other important details."
        />
      </div>

      <div className="form-field">
        <label htmlFor="photo">Attach a Photo</label>
        <input id="photo" type="file" accept="image/*" />
        <span className="field-help">
          Optional — a photo can help us understand the job more clearly.
        </span>
      </div>

<button
  type="submit"
  className="project-submit"
  disabled={isSubmitting}
>
  {isSubmitting ? "Sending..." : "Submit Job Details"}

  {!isSubmitting && <ArrowRight size={18} />}
</button>

{formStatus && (
  <p className="form-status">
    {formStatus}
  </p>
)}

    </form>
  </div>
</section>

<section id="contact" className="contact-section">
  <div className="section-wrap contact-grid">
    <div className="contact-heading">
      <p className="section-kicker">Contact Choice Weld</p>

      <h2>
        Start the
        <span>conversation.</span>
      </h2>

      <p>
        Have a project in mind, need something repaired, or want to discuss a
        custom fabrication? Get in touch directly with the Choice Weld team.
      </p>
    </div>

    <div className="contact-list">
<div className="contact-item">
  <span className="contact-label">Shivad Rampersad</span>

  <div className="contact-methods">
    <div className="contact-method">
      <span>Call / Cell</span>
      <a href="tel:+27682377385">068 237 7385</a>
    </div>

    <div className="contact-method">
      <span>WhatsApp</span>
      <a
        href="https://wa.me/27682377385"
        target="_blank"
        rel="noreferrer"
      >
        Message Shivad
      </a>
    </div>
  </div>
</div>

<div className="contact-item">
  <span className="contact-label">Akash Rampersad</span>

  <div className="contact-methods">
    <div className="contact-method">
      <span>Call / Cell</span>
      <a href="tel:+27835659612">083 565 9612</a>
    </div>

    <div className="contact-method">
      <span>WhatsApp</span>
      <a
        href="https://wa.me/27835659612"
        target="_blank"
        rel="noreferrer"
      >
        Message Akash
      </a>
    </div>
  </div>
</div>

      <div className="contact-item">
        <span className="contact-label">Email</span>

        <div className="contact-actions">
          <a
  className="contact-detail-link"
  href="mailto:Shivadrampersad1@outlook.com"
>
  Shivadrampersad1@outlook.com
</a>
        </div>
      </div>

      <div className="contact-item">
        <span className="contact-label">Instagram</span>

        <div className="contact-actions">
<a
  className="contact-detail-link"
  href="https://www.instagram.com/choiceweld/"
  target="_blank"
  rel="noreferrer"
>
  @choiceweld
</a>
        </div>
      </div>
    </div>
  </div>

  <footer className="site-footer">
    <div className="section-wrap footer-inner">
      <div className="footer-brand">
        <span>CHOICE WELD</span>
        <small>Metal Works</small>
      </div>

      <p>Your choice is the best.</p>

      <span className="footer-copy">
        © {new Date().getFullYear()} Choice Weld
      </span>
    </div>
  </footer>
</section>
      </main>

      <div className="whatsapp-wrapper">
  {whatsappOpen && (
    <motion.div
      className="whatsapp-menu"
      initial={{ opacity: 0, y: 15, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 15, scale: 0.96 }}
    >
      <div className="whatsapp-menu-header">
        <span>Contact Choice Weld</span>
        <p>Choose who you'd like to message.</p>
      </div>

      <a
        href="https://wa.me/27682377385"
        target="_blank"
        rel="noreferrer"
      >
        <div>
          <strong>Shivad Rampersad</strong>
          <span>068 237 7385</span>
        </div>

        <ArrowRight size={17} />
      </a>

      <a
        href="https://wa.me/27835659612"
        target="_blank"
        rel="noreferrer"
      >
        <div>
          <strong>Akash Rampersad</strong>
          <span>083 565 9612</span>
        </div>

        <ArrowRight size={17} />
      </a>
    </motion.div>
  )}

  <button
    className="whatsapp-button"
    onClick={() => setWhatsappOpen((prev) => !prev)}
    aria-label="Contact Choice Weld on WhatsApp"
  >
    <span className="whatsapp-symbol">W</span>
    <span className="whatsapp-button-text">WhatsApp</span>
    </button>
    </div>

    </div>
  );
}

export default App;