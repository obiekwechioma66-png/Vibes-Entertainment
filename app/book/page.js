import BookingForm from "./booking-form";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Request a booking | Vibes Entertainment",
  description: "Tell Mr Ofure about your event and music requests.",
};

export default function BookingPage() {
  return (
    <main className="booking-page">
      <header className="site-header booking-header">
        <a className="brand" href="/" aria-label="Vibes Entertainment home">
          <span className="brand-mark">V</span>
          <span>VIBES <b>ENTERTAINMENT</b></span>
        </a>
        <a className="text-link" href="/"><ArrowLeft size={16} aria-hidden="true" /> Back to home</a>
      </header>

      <section className="booking-shell">
        <div className="booking-intro">
          <p className="eyebrow"><span className="eyebrow-line" /> LET&apos;S PLAN A GOOD ONE</p>
          <h1>Tell us about<br /><em>your event.</em></h1>
          <p>Share a few details and Mr Ofure will get in touch to talk through your plans.</p>
        </div>
        <BookingForm />
      </section>

      <footer className="booking-footer">VIBES ENTERTAINMENT <span>·</span> Uselu, Benin City</footer>
    </main>
  );
}
