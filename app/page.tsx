import RequestForm from "./components/RequestForm";

const plannedTools = [
  {
    number: "01",
    name: "Stockroom",
    category: "Inventory",
    description: "Track items, quantities and low-stock levels.",
    slug: "Stockroom",
    download: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/Softora-Stockroom.exe",
    guide: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/HOW_TO_USE-Stockroom.txt",
  },
  {
    number: "02",
    name: "Duebook",
    category: "Customer dues",
    description: "Keep customer balances and payment notes organised.",
    slug: "Duebook",
    download: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/Softora-Duebook.exe",
    guide: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/HOW_TO_USE-Duebook.txt",
  },
  {
    number: "03",
    name: "Daymark",
    category: "Sales records",
    description: "Record sales and expenses and view simple totals.",
    slug: "Daymark",
    download: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/Softora-Daymark.exe",
    guide: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/HOW_TO_USE-Daymark.txt",
  },
  {
    number: "04",
    name: "Supplier Manager",
    category: "Suppliers",
    description: "Keep supplier contacts and purchasing notes together.",
    slug: "Supplier Manager",
    download: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/Softora-Supplier-Manager.exe",
    guide: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/HOW_TO_USE-Supplier-Manager.txt",
  },
  {
    number: "05",
    name: "Order Manager",
    category: "Orders",
    description: "Track customer orders, quantities and fulfilment status.",
    slug: "Order Manager",
    download: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/Softora-Order-Manager.exe",
    guide: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/HOW_TO_USE-Order-Manager.txt",
  },
  {
    number: "06",
    name: "InvoiceLite",
    category: "Invoice register",
    description: "Track invoice numbers, dates, totals and payment status.",
    slug: "InvoiceLite",
    download: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/Softora-InvoiceLite.exe",
    guide: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/HOW_TO_USE-InvoiceLite.txt",
  },
  {
    number: "07",
    name: "ExpenseTrack",
    category: "Expenses",
    description: "Record business spending by date and category.",
    slug: "ExpenseTrack",
    download: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/Softora-ExpenseTrack.exe",
    guide: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/HOW_TO_USE-ExpenseTrack.txt",
  },
  {
    number: "08",
    name: "CustomerBook",
    category: "Customer contacts",
    description: "Search customer contact details and notes.",
    slug: "CustomerBook",
    download: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/Softora-CustomerBook.exe",
    guide: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/HOW_TO_USE-CustomerBook.txt",
  },
  {
    number: "09",
    name: "QuoteDesk",
    category: "Quotations",
    description: "Track quotes, values and acceptance status.",
    slug: "QuoteDesk",
    download: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/Softora-QuoteDesk.exe",
    guide: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/HOW_TO_USE-QuoteDesk.txt",
  },
  {
    number: "10",
    name: "ServiceDesk",
    category: "Service jobs",
    description: "Track repair or service tickets, due dates and charges.",
    slug: "ServiceDesk",
    download: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/Softora-ServiceDesk.exe",
    guide: "https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/HOW_TO_USE-ServiceDesk.txt",
  }
];

const steps = [
  ["01", "Tell us what is difficult", "Describe the repetitive task, bottleneck, or missing tool in your business."],
  ["02", "We shape the solution", "We clarify the workflow, agree on the scope, and explain what can be built."],
  ["03", "Built, tested, delivered", "The goal is useful software you can actually put to work—not just a mock-up."],
];

function BrandMark({ small = false }: { small?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={small ? "brand-mark brand-mark-small" : "brand-mark"}
      viewBox="0 0 48 48"
      fill="none"
    >
      <defs>
        <linearGradient id="softora-gradient" x1="5" y1="5" x2="43" y2="43" gradientUnits="userSpaceOnUse">
          <stop stopColor="#69A7FF" />
          <stop offset="1" stopColor="#8664F5" />
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="14" height="14" rx="4" fill="url(#softora-gradient)" />
      <rect x="26" y="8" width="14" height="14" rx="4" fill="url(#softora-gradient)" opacity=".72" />
      <rect x="8" y="26" width="14" height="14" rx="4" fill="url(#softora-gradient)" opacity=".72" />
      <rect x="26" y="26" width="14" height="14" rx="4" fill="url(#softora-gradient)" />
      <path d="M22 15h4M15 22v4m18-4v4m-7 7h-4" stroke="#F7FAFF" strokeWidth="2" strokeLinecap="round" opacity=".9" />
    </svg>
  );
}

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Softora home">
          <BrandMark />
          <span>softora<span className="brand-period">.</span></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#products">Products</a>
          <a href="#custom">Custom software</a>
          <a href="#approach">Our approach</a>
          <a href="/customer-care">Customer care</a>
        </nav>
        <a className="header-cta" href="#custom">Work with us <Arrow /></a>
      </header>

      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> SOFTWARE SOLUTIONS FOR EVERYDAY WORK</div>
          <h1>Good software<br />makes work <span className="gradient-text">feel simpler.</span></h1>
          <p className="hero-description">
            Ready-to-use tools for everyday business tasks, and custom software shaped around the way you work.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#products">Explore our direction <Arrow /></a>
            <a className="text-link" href="#custom">Have a problem to solve? <span>→</span></a>
          </div>
          <div className="hero-proof">
            <span className="proof-icon">✳</span>
            <span>Practical by design. Built with care.</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract modular Softora brand graphic">
          <div className="art-glow" />
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-grid">
            <div className="art-tile tile-a"><span> S </span></div>
            <div className="art-tile tile-b"><i /></div>
            <div className="art-tile tile-c"><i /><i /><i /></div>
            <div className="art-tile tile-d"><span>+</span></div>
          </div>
          <div className="floating-note note-top"><span className="note-dot blue" /> Thoughtful tools</div>
          <div className="floating-note note-bottom"><span className="note-dot violet" /> Made for real work</div>
          <div className="art-caption">IDEAS → SOFTWARE → IMPACT</div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="trust-inner">
          <span>ONE SIMPLE IDEA</span>
          <strong>Software should fit the work—not the other way around.</strong>
          <span className="trust-mark">SOFTORA / 001</span>
        </div>
      </section>

      <section className="section-wrap offerings" id="approach">
        <div className="section-heading">
          <div>
            <div className="eyebrow">WHAT WE DO</div>
            <h2>Two ways to move<br />your work forward.</h2>
          </div>
          <p>Start with a tool that is ready to use, or bring us a challenge that needs something more specific.</p>
        </div>
        <div className="offering-grid">
          <article className="offering-card ready-card">
            <div className="card-topline"><span>01 / READY-MADE</span><span className="mini-symbol">▦</span></div>
            <div className="offering-visual ready-visual">
              <div className="mini-window">
                <div className="window-bar"><i /><i /><i /><span>Workspace</span></div>
                <div className="window-content">
                  <div className="fake-sidebar"><b /><i /><i /><i /></div>
                  <div className="fake-dashboard"><b /><div className="fake-stats"><i /><i /><i /></div><div className="fake-chart"><span /><span /><span /><span /><span /><span /><span /></div></div>
                </div>
              </div>
            </div>
            <h3>Useful tools, ready when you are.</h3>
            <p>Focused software for common business workflows. Clear, practical, and designed to get out of your way.</p>
            <a className="card-link" href="#products">See what we're exploring <Arrow /></a>
          </article>
          <article className="offering-card custom-card" id="custom">
            <div className="card-topline"><span>02 / MADE FOR YOU</span><span className="mini-symbol">✳</span></div>
            <div className="offering-visual custom-visual">
              <div className="custom-node node-one">Your workflow</div>
              <div className="custom-node node-two">Your needs</div>
              <div className="custom-core"><BrandMark small /></div>
              <div className="custom-node node-three">A useful solution</div>
              <div className="connector connector-one" /><div className="connector connector-two" /><div className="connector connector-three" />
            </div>
            <h3>Your challenge. A considered solution.</h3>
            <p>Tell us what slows you down. We'll work with you to shape, build, and test software around the task.</p>
            <a className="card-link" href="#request">Tell us what you need <Arrow /></a>
          </article>
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="section-wrap">
          <div className="section-heading product-heading">
            <div>
              <div className="eyebrow">THE PRODUCT LAB</div>
              <h2>Small tools.<br /><span className="muted-heading">Meaningful improvements.</span></h2>
            </div>
            <p>Ten focused Windows tools for everyday business tasks. Download one tool or choose the complete suite.</p>
          </div>
          <div className="product-list">
            {plannedTools.map((tool) => (
              <article className="product-row" key={tool.number}>
                <span className="product-number">{tool.number}</span>
                <div className="product-name"><h3>{tool.name}</h3><span>{tool.category}</span></div>
                <p>{tool.description}</p>
                <div className="download-actions"><a href={tool.download}>Download app ↓</a><a href={tool.guide} target="_blank" rel="noreferrer">How to use ↗</a></div>
              </article>
            ))}
          </div>
          <p className="product-footnote">All ten tools are available as individual Windows downloads. Each includes a quick-start guide. Data is stored locally on your computer.</p>
          <div className="suite-download"><div><span className="eyebrow">ALL-IN-ONE OPTION</span><h3>Softora Business Suite</h3><p>Get all ten workspaces together in one desktop application.</p></div><div className="suite-actions"><a className="button button-primary" href="https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/Softora-Business-Suite.exe">Download complete suite ↓</a><a href="https://github.com/Inflare12/Softora/releases/download/softora-apps-v0.3.0/HOW_TO_USE-Business-Suite.txt" target="_blank" rel="noreferrer">Read suite guide ↗</a></div></div>
        </div>
      </section>

      <section className="section-wrap process-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">A CLEAR PROCESS</div>
            <h2>From a real problem<br />to something useful.</h2>
          </div>
          <p>No mystery, no unnecessary complexity. Just a clear conversation and a carefully scoped build.</p>
        </div>
        <div className="steps-grid">
          {steps.map(([number, title, description]) => (
            <article className="step" key={number}>
              <span className="step-number">{number}</span>
              <div className="step-line" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <RequestForm />

      <section className="closing-section">
        <div className="closing-glow" />
        <div className="closing-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> LET'S MAKE WORK BETTER</div>
          <h2>Have a workflow<br />worth improving?</h2>
          <p>We're building Softora one useful solution at a time. Tell us what your business needs. We would love to understand the problem and explore a solution.</p>
          <a className="button button-light" href="#request">Request custom software <Arrow /></a>
        </div>
        <div className="closing-mark"><BrandMark /></div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#"><BrandMark /><span>softora<span className="brand-period">.</span></span></a>
        <span className="footer-copy">Software built around your needs.</span>
        <div className="footer-right"><a href="/customer-care">Customer care</a><span>© {new Date().getFullYear()} Softora</span></div>
      </footer>
    </main>
  );
}
