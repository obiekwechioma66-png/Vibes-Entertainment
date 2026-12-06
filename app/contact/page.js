import Link from "next/link";
import ContactForm from "./contact-form";

export const metadata = {
  title: "Contact Vibes Entertainment",
  description: "Send a message to Mr Ofure at Vibes Entertainment.",
};

export default function ContactPage() {
  return (
    <main className="booking-page contact-page">
      <header className="site-header booking-header">
        <Link className="brand" href="/" aria-label="Vibes Entertainment home"><span className="brand-mark">V</span><span>VIBES <b>ENTERTAINMENT</b></span></Link>
        <Link className="text-link" href="/">Back to home</Link>
      </header>
      <section className="booking-shell">
        <div className="booking-intro">
          <p className="eyebrow"><span className="eyebrow-line" /> GET IN TOUCH</p>
          <h1>A note for<br /><em>Mr Ofure.</em></h1>
          <p>For a booking request, use the booking form. To reach Mr Ofure personally, send a message here.</p>
        </div>
        <ContactForm />
      </section>
      <footer className="booking-footer">VIBES ENTERTAINMENT <span>·</span> Uselu, Benin City</footer>
    </main>
  );
}
