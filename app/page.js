import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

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

function getEventImages() {
  const directory = path.join(process.cwd(), "public", "images", "events");
  try {
    return fs
      .readdirSync(directory, { withFileTypes: true })
      .filter((entry) => entry.isFile() && /\.(avif|gif|jpe?g|png|webp)$/i.test(entry.name))
      .map((entry) => entry.name);
  } catch {
    return [];
  }
}

function VinylRecord() {
  return (
    <div className="vinyl-wrap" aria-label="Illustration of a gold vinyl record" role="img">
      <div className="vinyl-shadow" />
      <div className="vinyl-record">
        <div className="vinyl-groove groove-one" />
        <div className="vinyl-groove groove-two" />
        <div className="vinyl-groove groove-three" />
        <div className="vinyl-groove groove-four" />
        <div className="vinyl-label"><span>V</span></div>
        <div className="vinyl-hole" />
      </div>
      <span className="vinyl-spark spark-one">✳</span>
      <span className="vinyl-spark spark-two">✳</span>
      <span className="vinyl-caption">SOUNDTRACK YOUR MOMENT</span>
    </div>
  );
}

function EventGallery() {
  const images = getEventImages();
  const placeholders = ["A moment to remember", "Made for the dancefloor", "Your celebration, your vibe"];

  return (
    <div className="event-grid">
      {images.length > 0
        ? images.map((image, index) => (
            <figure className="event-photo" key={image}>
              <Image
                src={`/images/events/${image}`}
                alt={`Vibes Entertainment event ${index + 1}`}
                width={720}
                height={540}
                loading="lazy"
                sizes="(max-width: 700px) 90vw, (max-width: 1000px) 45vw, 30vw"
              />
              <figcaption>Event highlight</figcaption>
            </figure>
          ))
        : placeholders.map((caption, index) => (
            <div className={`event-placeholder event-placeholder-${index + 1}`} key={caption}>
              <span className="placeholder-mark">✳</span>
              <span>{caption}</span>
            </div>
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
          <a href="#services">Services</a>
          <a href="#events">Past events</a>
          <a href="#faq">FAQs</a>
        </nav>
        <a className="button button-small button-outline" href="/book">
          Book now <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> GOOD MUSIC. GREAT MOMENTS.</p>
          <h1>Your event.<br /><em>Our vibe.</em></h1>
          <p className="hero-description">
            DJ and MC for weddings, birthdays and parties. Let&apos;s make your celebration feel like you.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="/book">Request a booking <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#services">Explore what we do <span aria-hidden="true">↓</span></a>
          </div>
          <p className="hero-location"><span className="location-dot" /> Uselu, Benin City</p>
        </div>
        <div className="hero-art"><VinylRecord /></div>
        <div className="hero-index" aria-hidden="true">V.E. / 001</div>
      </section>

      <div className="ticker" aria-label="Vibes Entertainment services">
        <div className="ticker-track"><span>GOOD TIMES, WELL PLAYED</span><b>✳</b><span>DJ · MC · SOUND</span><b>✳</b><span>MADE FOR YOUR MOMENT</span><b>✳</b><span>GOOD TIMES, WELL PLAYED</span><b>✳</b><span>DJ · MC · SOUND</span></div>
      </div>

      <section className="section-shell section-block" id="services">
        <div className="section-heading">
          <div><p className="eyebrow">THE GOOD STUFF</p><h2>Set the <em>right tone.</em></h2></div>
          <p>From the first song to the final dance, bring the energy your occasion deserves.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="card-number">{service.number} / 03</span>
              <span className="service-icon" aria-hidden="true">{service.number === "02" ? "◉" : "♫"}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="/book" aria-label={`Request ${service.title}`}>↗</a>
            </article>
          ))}
          <article className="rental-card">
            <span className="rental-label">THE EXTRAS</span>
            <div><span className="rental-icon" aria-hidden="true">◖)))</span><h3>Need sound?</h3></div>
            <p>Sound equipment is sometimes available to rent. Add it to your enquiry.</p>
            <a className="rental-link" href="/book">Ask about sound <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      </section>

      <section className="events-section" id="events">
        <div className="section-shell section-block">
          <div className="section-heading events-heading">
            <div><p className="eyebrow">A FEELING, NOT JUST A PLAYLIST</p><h2>Past <em>events.</em></h2></div>
            <p>A little glimpse of the moments made for the dancefloor.</p>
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
        <div className="music-note" aria-hidden="true">♫</div>
        <div><p className="eyebrow">YOUR MOMENT, YOUR MUSIC</p><h2>Choose your <em>entrance song.</em></h2><p>Your music choices help Mr Ofure plan. He will confirm the final list with you.</p></div>
        <a className="button button-dark" href="/book">Add your music requests <span aria-hidden="true">↗</span></a>
      </section>

      <section className="faq-section" id="faq">
        <div className="section-shell section-block faq-layout">
          <div className="faq-title"><p className="eyebrow">GOOD TO KNOW</p><h2>A few things<br />you might <em>wonder.</em></h2><a className="text-link" href="/book">Still have a question? <span aria-hidden="true">↗</span></a></div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details className="faq-item" key={faq.question} open={index === 0}>
                <summary><span>{faq.question}</span><span className="faq-toggle" aria-hidden="true">+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer section-shell">
        <div className="footer-top">
          <div><a className="brand footer-brand" href="#top"><span className="brand-mark">V</span><span>VIBES <b>ENTERTAINMENT</b></span></a><p>Good music. Great moments.</p></div>
          <div className="footer-contact"><span className="eyebrow">LET&apos;S MAKE A MOMENT</span><a href="/book">Request a booking ↗</a></div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Vibes Entertainment</span>
          <div><span>[Phone]</span><span>[Email]</span><span>[WhatsApp link]</span><span>Uselu, Benin City</span></div>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
