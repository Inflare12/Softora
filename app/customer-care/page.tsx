import type { Metadata } from "next";
import SupportForm from "../components/SupportForm";

export const metadata: Metadata = {
  title: "Customer Care",
  description: "Get help with Softora products, downloads, and custom software enquiries.",
};

const faqs = [
  ["Where can I download Softora software?", "Visit the Downloads section on the home page. Only releases that have passed a build check will show an active download."],
  ["Where is my Business Suite data stored?", "The Windows app stores its database on your computer in %LOCALAPPDATA%\\Softora\\softora_business.db. Export CSV backups regularly."],
  ["Can I use the app without internet?", "The desktop Business Suite is designed for offline use. Website forms require an internet connection."],
  ["I found a bug. What should I send?", "Tell us which product and version you use, your Windows version (if relevant), what you clicked, what happened, and what you expected. Do not send passwords or sensitive customer data."],
  ["Can Softora build custom software?", "Yes. Use the custom software request form on the home page to describe your workflow and what you need."],
];

export default function CustomerCarePage() {
  return (
    <main className="care-page">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Softora home"><span className="care-mark">S</span><span>softora<span className="brand-period">.</span></span></a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="/#products">Products</a><a href="/#custom">Custom software</a><a href="/customer-care" aria-current="page">Customer care</a>
        </nav>
        <a className="header-cta" href="/">Back to home ↗</a>
      </header>
      <section className="care-hero section-wrap">
        <div className="eyebrow"><span className="eyebrow-dot" /> SOFTORA SUPPORT</div>
        <h1>We're here to<br /><span className="gradient-text">help you move forward.</span></h1>
        <p>Need help with a download, have a question about a product, or found something that isn't working? Send us the details and we'll review your request.</p>
        <a className="button button-primary" href="#support-form">Contact customer care ↘</a>
      </section>
      <section className="care-faq">
        <div className="section-wrap">
          <div className="eyebrow">HELP CENTRE</div>
          <h2>Frequently asked questions</h2>
          <div className="faq-list">
            {faqs.map(([question, answer]) => <article className="faq-item" key={question}><h3>{question}</h3><p>{answer}</p></article>)}
          </div>
        </div>
      </section>
      <SupportForm />
      <footer className="site-footer">
        <a className="brand footer-brand" href="/"><span className="care-mark small">S</span><span>softora<span className="brand-period">.</span></span></a>
        <span className="footer-copy">Software built around your needs.</span>
        <div className="footer-right"><a href="/">Home</a><span>© {new Date().getFullYear()} Softora</span></div>
      </footer>
    </main>
  );
}
