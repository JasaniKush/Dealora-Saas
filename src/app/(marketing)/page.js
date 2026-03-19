import './landing.css';
import Link from 'next/link';
import LandingClient from '@/components/marketing/LandingClient';

export const metadata = {
  title: 'Dealora — Stop Losing Deals Hidden in WhatsApp',
  description: 'Most real estate agents lose clients because follow-ups get missed. Dealora helps you capture every lead, track every conversation, and never miss a follow-up again.',
};

export default function MarketingPage() {
  return (
    <div className="landing-wrapper">
      <LandingClient />
      
      {/* ========== NAVBAR ========== */}
      <nav className="navbar" id="navbar">
        <div className="container">
          <a href="/" className="navbar-logo">
            <img src="/logo.png" alt="Dealora" width="40" height="40" />
          </a>
          <div className="navbar-links" id="navLinks">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#pricing">Pricing</a>
            <a href="#testimonials">Testimonials</a>
            <Link href="/signup" className="navbar-cta">Start Free Trial</Link>
          </div>
          <button className="hamburger" id="hamburger" aria-label="Toggle navigation">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* ========== HERO ========== */}
      <section className="hero" id="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <span>🏢</span> Built for Real Estate Agents
            </div>
            <h1>Stop Losing Deals<br /><span className="highlight">Hidden in WhatsApp.</span></h1>
            <p>Most real estate agents lose clients because follow-ups get missed or forgotten. Dealora helps you capture every lead, track every conversation, and never miss a follow-up again.</p>
            <div className="hero-actions">
              <Link href="/signup" className="btn btn-primary">Start Free Trial →</Link>
              <a href="#how-it-works" className="btn btn-secondary">▶ Watch Demo</a>
            </div>
            <div className="hero-trust">Used by growing real estate agents to stay organized and close more deals.</div>
          </div>
          <div className="hero-visual">
            <img src="/dashboard-mockup.png" alt="Dealora CRM Dashboard" width={640} height={400} />
          </div>
        </div>
      </section>

      {/* ========== PROBLEM ========== */}
      <section className="section problem" id="problem">
        <div className="container text-center">
          <span className="section-label reveal">The Problem</span>
          <h2 className="section-title reveal">Your Deals Aren't Lost. <span className="text-alert">They're Forgotten.</span></h2>
          <p className="section-subtitle mx-auto reveal">Every day, agents lose potential commissions because there's no system in place. Sound familiar?</p>
          <div className="problem-grid">
            <div className="problem-card reveal reveal-delay-1">
              <div className="problem-icon">💬</div>
              <h3>Leads Disappear in Chats</h3>
              <p>Leads come from WhatsApp — but get buried under hundreds of messages. You can't even find who asked about which property.</p>
            </div>
            <div className="problem-card reveal reveal-delay-2">
              <div className="problem-icon">⏰</div>
              <h3>Follow-Ups Get Missed</h3>
              <p>You forget to call back. A day becomes a week. By then, the client has already moved on to another agent.</p>
            </div>
            <div className="problem-card reveal reveal-delay-3">
              <div className="problem-icon">🚫</div>
              <h3>No System to Track Buyers</h3>
              <p>No clear view of who's new, who's interested, or who's ready to close. You're flying blind every single day.</p>
            </div>
          </div>
          <p className="problem-closing reveal"><strong>Every missed follow-up is a lost commission.</strong></p>
        </div>
      </section>

      {/* ========== SOLUTION ========== */}
      <section className="section solution" id="solution">
        <div className="container">
          <div className="text-center">
            <span className="section-label reveal">The Solution</span>
            <h2 className="section-title reveal">One Simple System to Control All Your Deals</h2>
            <p className="section-subtitle mx-auto reveal">Dealora brings all your leads, follow-ups, and conversations into one clean dashboard — so you always know who to contact and when.</p>
          </div>
          <div className="solution-content">
            <div className="solution-text reveal">
              <h3>Your daily command center for closing deals</h3>
              <p>Stop juggling spreadsheets and memory. Dealora gives you a clean dashboard that shows exactly what needs your attention today — missed follow-ups, hot leads, and deals about to close.</p>
              <div className="solution-checks">
                <div className="solution-check">
                  <div className="check-icon">✓</div>
                  <span>Capture leads in seconds — name, phone, property interest</span>
                </div>
                <div className="solution-check">
                  <div className="check-icon">✓</div>
                  <span>Set follow-up reminders so you never forget to call</span>
                </div>
                <div className="solution-check">
                  <div className="check-icon">✓</div>
                  <span>Open WhatsApp or dial directly from the lead card</span>
                </div>
                <div className="solution-check">
                  <div className="check-icon">✓</div>
                  <span>Track every deal from New → Closed in a visual pipeline</span>
                </div>
              </div>
            </div>
            <div className="solution-visual reveal">
              <img src="/dashboard-mockup.png" alt="Dealora pipeline view" width={560} height={350} />
            </div>
          </div>
        </div>
      </section>

      {/* ========== FEATURES ========== */}
      <section className="section features" id="features">
        <div className="container text-center">
          <span className="section-label reveal">Core Features</span>
          <h2 className="section-title reveal">Everything you need to close more deals</h2>
          <p className="section-subtitle mx-auto reveal">Simple, focused tools that solve real problems — no bloat, no learning curve.</p>
          <div className="features-grid">
            <div className="feature-card reveal reveal-delay-1">
              <div className="feature-icon">👤</div>
              <h3>Smart Lead Management</h3>
              <p>Keep all your clients organized in one place. Name, phone, property interest — searchable and always accessible.</p>
            </div>
            <div className="feature-card reveal reveal-delay-2">
              <div className="feature-icon feature-icon-alert">🔔</div>
              <h3>Follow-Up Reminders <span className="badge-alert">⚠️</span></h3>
              <p>Always know who to contact today. Never let a hot lead go cold because you forgot to follow up.</p>
            </div>
            <div className="feature-card reveal reveal-delay-3">
              <div className="feature-icon">📊</div>
              <h3>Sales Pipeline</h3>
              <p>Track every deal from first contact to closing. See exactly where each lead stands at a glance.</p>
            </div>
            <div className="feature-card reveal reveal-delay-4">
              <div className="feature-icon">💬</div>
              <h3>WhatsApp Integration</h3>
              <p>Open chats instantly and respond faster. One tap to message or call — no more searching through contacts.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className="section" id="how-it-works">
        <div className="container text-center">
          <span className="section-label reveal">How It Works</span>
          <h2 className="section-title reveal">Start closing deals in 3 steps</h2>
          <p className="section-subtitle mx-auto reveal">No complex setup. No training. Just start adding leads and taking action.</p>
          <div className="steps-grid">
            <div className="step-card reveal reveal-delay-1">
              <div className="step-number">1</div>
              <h3>Capture Your Lead</h3>
              <p>Add a new lead in seconds — just name and WhatsApp number. That's it. You're already ahead of most agents.</p>
            </div>
            <div className="step-card reveal reveal-delay-2">
              <div className="step-number">2</div>
              <h3>Set a Follow-Up</h3>
              <p>Pick a date. Track their interest. Dealora remembers so you don't have to. No lead falls through the cracks.</p>
            </div>
            <div className="step-card reveal reveal-delay-3">
              <div className="step-number">3</div>
              <h3>Get Reminders & Close</h3>
              <p>Open your dashboard, see who needs attention, take action, and move deals forward — every single day.</p>
            </div>
          </div>
          <p className="steps-closing reveal"><strong>No confusion. No missed chances. Just clear action.</strong></p>
        </div>
      </section>

      {/* ========== DAILY USE ========== */}
      <section className="section daily-use" id="daily-use">
        <div className="container">
          <div className="text-center">
            <span className="section-label reveal">Your Day with Dealora</span>
            <h2 className="section-title reveal">See how agents use Dealora every single day</h2>
          </div>
          <div className="daily-grid">
            <div className="daily-card reveal reveal-delay-1">
              <div className="daily-time">☀️ Morning</div>
              <p>You open Dealora → See today's follow-ups instantly</p>
            </div>
            <div className="daily-card reveal reveal-delay-2">
              <div className="daily-time">🌤️ Afternoon</div>
              <p>You call & message leads directly from the app</p>
            </div>
            <div className="daily-card reveal reveal-delay-3">
              <div className="daily-time">🌙 Evening</div>
              <p>Update lead status → Plan tomorrow's next steps</p>
            </div>
          </div>
          <div className="daily-result reveal">
            <strong>Result:</strong> More replies. More meetings. <span className="text-emerald">More deals closed.</span>
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section className="section testimonials" id="testimonials">
        <div className="container text-center">
          <span className="section-label reveal">Social Proof</span>
          <h2 className="section-title reveal">Trusted by growing real estate agents</h2>
          <div className="trust-badge reveal">⭐ Used by 1,000+ agents across India</div>
          <div className="testimonials-grid">
            <div className="testimonial-card reveal reveal-delay-1">
              <div className="testimonial-stars">★★★★★</div>
              <blockquote>"Before Dealora, I used to forget follow-ups. Now I close more deals because I know exactly who to contact and when."</blockquote>
              <div className="testimonial-author">
                <div className="testimonial-avatar">RK</div>
                <div className="testimonial-info">
                  <strong>Rajesh Kumar</strong>
                  <span>Real Estate Agent, Beta User</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card reveal reveal-delay-2">
              <div className="testimonial-stars">★★★★★</div>
              <blockquote>"The WhatsApp integration changed everything. I message any lead in one tap — no more digging through chats to find numbers."</blockquote>
              <div className="testimonial-author">
                <div className="testimonial-avatar">PS</div>
                <div className="testimonial-info">
                  <strong>Priya Sharma</strong>
                  <span>Broker, Delhi NCR</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card reveal reveal-delay-3">
              <div className="testimonial-stars">★★★★★</div>
              <blockquote>"I tried expensive CRMs. Too complicated. Dealora is the first tool my entire team actually uses. Every. Single. Day."</blockquote>
              <div className="testimonial-author">
                <div className="testimonial-avatar">AM</div>
                <div className="testimonial-info">
                  <strong>Arjun Mehta</strong>
                  <span>Team Lead, Bangalore</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== PRICING ========== */}
      <section className="section" id="pricing">
        <div className="container text-center">
          <span className="section-label reveal">Pricing</span>
          <h2 className="section-title reveal">Simple pricing. No surprises.</h2>
          <p className="section-subtitle mx-auto reveal">Start free. Upgrade when you're ready to grow.</p>
          <div className="pricing-grid">
            {/* Free */}
            <div className="pricing-card reveal reveal-delay-1">
              <h3>Free</h3>
              <div className="price">₹0</div>
              <div className="price-period">forever</div>
              <ul className="pricing-features">
                <li><span className="pf-icon">✓</span> Basic lead tracking</li>
                <li><span className="pf-icon">✓</span> Limited leads</li>
                <li><span className="pf-icon">✓</span> Follow-up reminders</li>
                <li><span className="pf-icon">✓</span> WhatsApp integration</li>
                <li><span className="pf-icon">✓</span> Mobile-first dashboard</li>
              </ul>
              <Link href="/signup" className="btn btn-secondary">Get Started Free</Link>
            </div>
            {/* Pro */}
            <div className="pricing-card popular reveal reveal-delay-2">
              <h3>Pro</h3>
              <div className="price">₹499</div>
              <div className="price-period">per month</div>
              <p style={{ marginTop: '0.5rem', color: '#64748b', fontSize: '0.9rem' }}>For individual agents.</p>
              <ul className="pricing-features">
                <li><span className="pf-icon">✓</span> <strong>Unlimited Usage</strong> (Leads/Follow-ups)</li>
                <li><span className="pf-icon">✓</span> <strong>Advanced Follow-ups</strong> (Priority, Snooze, Repeat)</li>
                <li><span className="pf-icon">✓</span> <strong>Advanced Analytics</strong> (Conversion, Stage)</li>
                <li><span className="pf-icon">✓</span> <strong>Advanced Filters & Search</strong></li>
                <li><span className="pf-icon">✓</span> <strong>Bulk Actions</strong> (Edit, Delete, Tag)</li>
                <li><span className="pf-icon">✓</span> <strong>Smart Notifications & Alerts</strong></li>
                <li><span className="pf-icon">✓</span> <strong>Data Export</strong> (CSV & PDF)</li>
                <li><span className="pf-icon">✓</span> <strong>1-Click WhatsApp Templates</strong></li>
              </ul>
              <Link href="/signup" className="btn btn-primary">Start Free Trial →</Link>
            </div>
            {/* Custom */}
            <div className="pricing-card reveal reveal-delay-3">
              <h3>Custom</h3>
              <div className="price" style={{ fontSize: '2rem' }}>₹999 - ₹4999+</div>
              <div className="price-period">per month</div>
              <p style={{ marginTop: '0.5rem', color: '#64748b', fontSize: '0.9rem' }}>For agencies that want full control and scale.</p>
              <ul className="pricing-features">
                <li><span className="pf-icon">✓</span> <strong>Team Management</strong> (Roles & Assign)</li>
                <li><span className="pf-icon">✓</span> <strong>Team Analytics</strong> (Agent Performance)</li>
                <li><span className="pf-icon">✓</span> <strong>Customization</strong> (Fields, Tags, Workflows)</li>
                <li><span className="pf-icon">✓</span> <strong>Workflow Automation</strong> (Auto-assign)</li>
                <li><span className="pf-icon">✓</span> <strong>API & Integrations</strong></li>
                <li><span className="pf-icon">✓</span> <strong>Advanced Security</strong> (Audit logs)</li>
                <li><span className="pf-icon">✓</span> <strong>Priority Support</strong></li>
              </ul>
              <Link href="/signup" className="btn btn-secondary">Contact Sales</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FINAL CTA ========== */}
      <section className="final-cta" id="cta">
        <div className="container">
          <h2 className="reveal">If You Don't Track Your Leads,<br />You Will Lose Them.</h2>
          <p className="reveal">Start using Dealora today and take control of your deals. No credit card required.</p>
          <Link href="/signup" className="btn btn-cta-white btn-pulse reveal">Start Free Trial →</Link>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#" className="navbar-logo">Deal<span>ora</span></a>
              <p>The simplest CRM for real estate agents. Capture leads, track follow-ups, and close more deals — all from your phone.</p>
            </div>
            <div>
              <h4>Product</h4>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#how-it-works">How It Works</a></li>
                <li><a href="#testimonials">Testimonials</a></li>
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4>Legal</h4>
              <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Refund Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Dealora. All rights reserved. Made with ❤️ for real estate agents.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
