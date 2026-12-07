import Image from "next/image";
import HeroRecord from "./hero-record";
import { ArrowDown, ArrowUp, ArrowUpRight, Disc3, MapPin, Mic2, Music2, Plus, Speaker } from "lucide-react";

const services = [
  {
    number: "01",
    title: "DJ",
    description: "A thoughtful soundtrack for every part of your celebration.",
  },
  {
    number: "02",
    title: "MC",
    description: "A confident host to keep your programme moving with ease.",
  },
  {
    number: "03",
    title: "DJ + MC",
    description: "Music and hosting working together for your event.",
  },
];

const faqs = [
  {
    question: "Do you do weddings?",
    answer: "Yes. DJ, MC, or both together for weddings, birthdays and parties.",
  },
  {
    question: "Can I choose my songs?",
    answer:
      "Yes. Share your music requests when you enquire. Your music choices help Mr Ofure plan. He will confirm the final list with you.",
  },
  {
    question: "Can I rent sound equipment?",
    answer: "Sound equipment is sometimes available to rent. Include it in your request.",
  },
  {
    question: "Are December dates open?",
    answer:
      "December fills fast. Send your event details and Mr Ofure will follow up. Your date is only confirmed by Mr Ofure after the deposit is paid.",
  },
];

function ServiceIcon({ number }) {
  const Icon = number === "02" ? Mic2 : number === "03" ? Disc3 : Music2;
  return <Icon className="service-icon" size={29} strokeWidth={1.5} aria-hidden="true" />;
}

const eventImages = [
  {
    src: "/images/events/dancefloor-reference.webp",
    title: "Dancefloor",
    alt: "A lively dancefloor under stage lights.",
  },
  {
    src: "/images/events/wedding-reference.webp",
    title: "Wedding",
    alt: "A couple celebrating at their wedding.",
  },
  {
    src: "/images/events/party-reference.webp",
    title: "Party",
    alt: "Guests celebrating together at a party.",
  },
  {
    src: "/images/events/dj-concept-ai.webp",
    title: "DJ",
    alt: "Mr Ofure at a DJ booth.",
  },
  {
    src: "/images/events/mc-concept-ai.webp",
    title: "MC",
    alt: "Mr Ofure hosting an event.",
  },
  {
    src: "/images/mr-ofure-dj.webp",
    title: "Mr Ofure at the decks",
    alt: "Mr Ofure with his DJ controller.",
  },
];

function EventGallery() {
  return (
    <div className="event-grid">
      {eventImages.map((image) => (
        <figure className="event-photo" key={image.file}>
          <Image
            src={image.src}
            alt={image.alt}
            width={1400}
            height={1000}
            loading="lazy"
            sizes="(max-width: 700px) 90vw, (max-width: 1000px) 45vw, 30vw"
          />
          <figcaption>
            <strong>{image.title}</strong>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Vibes Entertainment home">
          <span className="brand-mark">V</span>
          <span>VIBES <b>ENTERTAINMENT</b></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">Meet Mr Ofure</a>
          <a href="#services">Services</a>
          <a href="#events">Past events</a>
          <a href="#faq">FAQs</a>
          <a href="/contact">Contact</a>
        </nav>
        <a className="button button-small button-outline" href="/book">
          Book now <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-atmosphere" aria-hidden="true">
          <span className="hero-spotlight spotlight-one" />
          <span className="hero-spotlight spotlight-two" />
          <span className="hero-sparkle sparkle-a" />
          <span className="hero-sparkle sparkle-b" />
          <span className="hero-sparkle sparkle-c" />
          <span className="hero-sparkle sparkle-d" />
          <span className="hero-sparkle sparkle-e" />
        </div>
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> GOOD MUSIC. GREAT MOMENTS.</p>
          <h1>Your event.<br /><em>Our vibe.</em></h1>
          <p className="hero-description">
            DJ and MC for weddings, birthdays and parties. Let&apos;s make your celebration feel like you.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="/book">Request a booking <ArrowUpRight size={18} aria-hidden="true" /></a>
            <a className="text-link" href="#services">Explore what we do <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
          <p className="hero-location"><MapPin size={15} aria-hidden="true" /> Uselu, Benin City</p>
        </div>
        <div className="hero-art"><HeroRecord /></div>
        <div className="hero-index" aria-hidden="true">V.E. / 001</div>
      </section>

      <div className="ticker" aria-label="Vibes Entertainment services">
        <div className="ticker-track"><span>GOOD TIMES, WELL PLAYED</span><b><Disc3 size={17} aria-hidden="true" /></b><span>DJ · MC · SOUND</span><b><Disc3 size={17} aria-hidden="true" /></b><span>MADE FOR YOUR MOMENT</span><b><Disc3 size={17} aria-hidden="true" /></b><span>GOOD TIMES, WELL PLAYED</span><b><Disc3 size={17} aria-hidden="true" /></b><span>DJ · MC · SOUND</span></div>
      </div>

      <section className="section-shell about-section" id="about">
        <div className="about-copy">
          <p className="eyebrow">THE PERSON BEHIND THE MUSIC</p>
          <h2>Meet <em>Mr Ofure.</em></h2>
          <p>Based in Uselu, Benin City, Mr Ofure Egharevba—known as DJ Ofu—brings DJ and MC services to weddings, birthdays and parties. Clients can request music, hosting, or both together to suit their celebration.</p>
          <a className="button button-outline" href="/book">Request a booking <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
        <figure className="about-photo">
          <Image
            src="/images/mr-ofure-portrait.webp"
            alt="Portrait of Mr Ofure."
            width={1324}
            height={1800}
            loading="lazy"
            sizes="(max-width: 700px) 82vw, 38vw"
          />
          <figcaption>Mr Ofure Egharevba <span>DJ Ofu</span></figcaption>
        </figure>
      </section>

      <section className="section-shell section-block" id="services">
        <div className="section-heading">
          <div><p className="eyebrow">THE GOOD STUFF</p><h2>Set the <em>right tone.</em></h2></div>
          <p>From the first song to the final dance, bring the energy your occasion deserves.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="card-number">{service.number} / 03</span>
              <ServiceIcon number={service.number} />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="/book" aria-label={`Request ${service.title}`}><ArrowUpRight size={18} aria-hidden="true" /></a>
            </article>
          ))}
          <article className="rental-card">
            <span className="rental-label">THE EXTRAS</span>
            <div><Speaker className="rental-icon" size={24} strokeWidth={1.6} aria-hidden="true" /><h3>Need sound?</h3></div>
            <p>Sound equipment is sometimes available to rent. Add it to your enquiry.</p>
            <a className="rental-link" href="/book">Ask about sound <ArrowUpRight size={15} aria-hidden="true" /></a>
          </article>
        </div>
      </section>

      <section className="events-section" id="events">
        <div className="section-shell section-block">
          <div className="section-heading events-heading">
            <div><p className="eyebrow">CELEBRATIONS, IN FULL COLOUR</p><h2>Past <em>events.</em></h2></div>
            <p>Mr Ofure at work, bringing music and hosting to your celebration.</p>
          </div>
          <EventGallery />
        </div>
      </section>

      <section className="section-shell section-block how-section" id="how-it-works">
        <div className="section-heading">
          <div><p className="eyebrow">EASY DOES IT</p><h2>Three steps to <em>good times.</em></h2></div>
          <p>Tell us what you have in mind. We&apos;ll take it from there.</p>
        </div>
        <div className="steps-grid">
          <article className="step-card"><span>01</span><h3>Send a request</h3><p>Share your date, venue and the kind of event you&apos;re planning.</p></article>
          <article className="step-card"><span>02</span><h3>Let&apos;s talk</h3><p>Mr Ofure will get in touch to talk through your plans.</p></article>
          <article className="step-card"><span>03</span><h3>Make it official</h3><p>Your date is only confirmed by Mr Ofure after the deposit is paid.</p></article>
        </div>
      </section>

      <section className="music-banner section-shell">
        <span className="music-note"><Music2 size={34} strokeWidth={1.5} aria-hidden="true" /></span>
        <div><p className="eyebrow">YOUR MOMENT, YOUR MUSIC</p><h2>Choose your <em>entrance song.</em></h2><p>Your music choices help Mr Ofure plan. He will confirm the final list with you.</p></div>
        <a className="button button-dark" href="/book">Add your music requests <ArrowUpRight size={18} aria-hidden="true" /></a>
      </section>

      <section className="faq-section" id="faq">
        <div className="section-shell section-block faq-layout">
          <div className="faq-title"><p className="eyebrow">GOOD TO KNOW</p><h2>A few things<br />you might <em>wonder.</em></h2><a className="text-link" href="/book">Still have a question? <span aria-hidden="true">↗</span></a></div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details className="faq-item" key={faq.question} open={index === 0}>
                <summary><span>{faq.question}</span><Plus className="faq-toggle" size={18} aria-hidden="true" /></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer section-shell">
        <div className="footer-top">
          <div><a className="brand footer-brand" href="#top"><span className="brand-mark">V</span><span>VIBES <b>ENTERTAINMENT</b></span></a><p>Good music. Great moments.</p></div>
          <div className="footer-contact"><span className="eyebrow">LET&apos;S MAKE A MOMENT</span><a href="/book">Request a booking <ArrowUpRight size={17} aria-hidden="true" /></a><a href="/contact">Contact Mr Ofure <ArrowUpRight size={17} aria-hidden="true" /></a></div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Vibes Entertainment</span>
          <div><span>WhatsApp: 0704 400 3353</span><a href="mailto:obiekwechioma66@gmail.com">obiekwechioma66@gmail.com</a><span>Uselu, Benin City</span></div>
          <a href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </footer>
    </main>
  );
}
