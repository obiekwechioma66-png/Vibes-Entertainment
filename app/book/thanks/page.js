import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";

export const metadata = {
  title: "Request received | Vibes Entertainment",
  description: "Your Vibes Entertainment enquiry has been received.",
};

export default function BookingThanksPage() {
  return (
    <main className="thanks-page">
      <header className="site-header booking-header">
        <a className="brand" href="/" aria-label="Vibes Entertainment home">
          <span className="brand-mark">V</span>
          <span>VIBES <b>ENTERTAINMENT</b></span>
        </a>
        <a className="text-link" href="/"><ArrowLeft size={16} aria-hidden="true" /> Back to home</a>
      </header>
      <section className="thanks-card">
        <span className="thanks-mark"><Check size={24} strokeWidth={1.7} aria-hidden="true" /></span>
        <p className="eyebrow">THANK YOU</p>
        <h1>Request <em>received.</em></h1>
        <p className="thanks-message">Mr Ofure will contact you. Your date is only confirmed by Mr Ofure after the deposit is paid.</p>
        <a className="button button-gold" href="/">Back to Vibes Entertainment <ArrowUpRight size={18} aria-hidden="true" /></a>
      </section>
    </main>
  );
}
