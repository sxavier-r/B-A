// src/app/(marketing)/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { HeroVisual } from "@/components/marketing/HeroVisual";
import { ScrollReveal } from "@/components/marketing/ScrollReveal";

export const metadata: Metadata = {
  title: "BookIt — Book the services you love",
  description: "Connect with top-rated providers, see real-time availability, and confirm appointments in seconds.",
};

const FEATURES = [
  { emoji: "⚡", color: "violet", title: "Book in seconds",        desc: "Find a service, pick a provider, choose a slot. Confirmed in under 2 minutes."        },
  { emoji: "📅", color: "indigo", title: "Real-time availability", desc: "Live slots, no double bookings, no waiting on a phone call."                          },
  { emoji: "🔔", color: "pink",   title: "Smart reminders",        desc: "Automatic SMS & email reminders 24 hrs and 1 hr before your appointment."             },
  { emoji: "💳", color: "teal",   title: "Secure payments",        desc: "Pay at booking. Stripe-powered, encrypted end-to-end. Instant receipts."              },
  { emoji: "★",  color: "amber",  title: "Verified reviews",       desc: "Every review comes from a verified completed booking. No fake ratings."               },
  { emoji: "✦",  color: "rose",   title: "Loyalty rewards",        desc: "Earn points with every booking. Redeem for discounts on future appointments."         },
] as const;

const STEPS = [
  { n: "01", title: "Choose a service",   desc: "Browse our catalog of services offered by vetted providers." },
  { n: "02", title: "Pick your provider", desc: "See ratings, specialties, and real reviews before you choose." },
  { n: "03", title: "Select a time",      desc: "Live availability — pick a slot that works for your schedule." },
  { n: "04", title: "Pay & confirm",      desc: "Secure checkout. Instant confirmation. Reminders sent automatically." },
];

const TESTIMONIALS = [
  { name: "Chioma Eze",   role: "Client",         text: "I used to spend 20 minutes on the phone just to book a haircut. Now it takes 90 seconds.", rating: 5 },
  { name: "Amara Nwosu",  role: "Senior stylist", text: "My no-show rate dropped to nearly zero after I started requiring deposits through BookIt.", rating: 5 },
  { name: "David Mensah", role: "Client",         text: "The reminders are a lifesaver. I never miss an appointment and rebooking is just one tap.", rating: 5 },
];

const PLANS = [
  { name: "Client",   price: "Free", sub: "Always free for clients",       features: ["Unlimited bookings", "SMS & email reminders", "Loyalty points", "Leave reviews"],                                                  cta: "Get started",      href: "/register",               highlight: false },
  { name: "Provider", price: "0%",   sub: "10% platform fee per booking",  features: ["Unlimited services", "Smart scheduling", "Client management", "Analytics dashboard", "Automated reminders", "Stripe payouts"],    cta: "Join as provider", href: "/register?role=PROVIDER", highlight: true  },
];

const ICON_COLORS: Record<string, string> = {
  violet: "bg-violet-500/20 border border-violet-500/30",
  indigo: "bg-indigo-500/20 border border-indigo-500/30",
  pink:   "bg-pink-500/20   border border-pink-500/30",
  teal:   "bg-teal-500/20   border border-teal-500/30",
  amber:  "bg-amber-500/20  border border-amber-500/30",
  rose:   "bg-rose-500/20   border border-rose-500/30",
};

export default function LandingPage() {
  return (
    <>
      <style>{LANDING_CSS}</style>
      <div className="landing-root">
        <div className="landing-content">

          {/* NAV */}
          <nav className="l-nav">
            <Link href="/" className="l-nav-logo">
              <span className="l-nav-dot" />
              BookIt
            </Link>
            <ul className="l-nav-links">
              <li><a href="#features">Features</a></li>
              <li><span className="l-nav-sep" /></li>
              <li><a href="#how">How it works</a></li>
              <li><span className="l-nav-sep" /></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><span className="l-nav-sep" /></li>
              <li><Link href="/register?role=PROVIDER">For providers</Link></li>
            </ul>
            <div className="l-nav-actions">
              <Link href="/login"    className="l-btn-ghost">Sign in</Link>
              <Link href="/register" className="l-btn-cta">Get started — free</Link>
            </div>
          </nav>

          {/* HERO */}
          <section className="l-hero">
            <div className="l-hero-left">
              <div className="l-badge">
                <div className="l-badge-avs">
                  <div className="l-badge-av av-a">C</div>
                  <div className="l-badge-av av-b">A</div>
                  <div className="l-badge-av av-c">D</div>
                </div>
                <span className="l-badge-text">
                  <strong>634 clients</strong> booked this month
                </span>
              </div>

              <h1 className="l-headline">
                <span className="ln1">Book<sup className="sup">+</sup></span>
                <span className="ln2">Smarter.</span>
              </h1>

              <div className="l-divider" />

              <p className="l-sub">
                Connect with top-rated providers, see real-time availability,
                and confirm your appointment in seconds — all from one place.
              </p>

              <div className="l-rating">
                <div className="l-rating-av">A</div>
                <div className="l-rating-sep" />
                <div className="l-rating-text">
                  <strong>Loved the experience</strong>
                  100% satisfied
                </div>
                <div className="l-rating-sep" />
                <div>
                  <div className="l-stars">★★★★★</div>
                  <div style={{ fontSize: "11px", color: "rgba(255,255,255,.35)", marginTop: "2px" }}>4.9 / 5.0</div>
                </div>
              </div>

              <div className="l-actions">
                <Link href="/register" className="l-btn-primary">
                  Book an appointment <span className="arr">→</span>
                </Link>
                <a href="#how" className="l-btn-sec">How it works ↗</a>
              </div>
            </div>

            <HeroVisual />
          </section>

          {/* TRUSTED */}
          <ScrollReveal>
            <div className="l-trusted">
              <p className="l-trusted-label">Trusted by teams at</p>
              <div className="l-trusted-logos">
                {["Rakuten", "monday.com", "Disney", "Dropbox", "NCR"].map((n) => (
                  <div key={n} className="l-trusted-logo">{n}</div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* FEATURES */}
          <section id="features" className="l-section">
            <ScrollReveal>
              <span className="l-badge2">Features</span>
              <h2 className="l-stitle">Everything you need to<br /><span className="acc">book smarter.</span></h2>
              <p className="l-ssub">Built for clients who value their time and providers who want to run a smooth business.</p>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div className="l-feat-grid">
                {FEATURES.map(({ emoji, color, title, desc }) => (
                  <div key={title} className="l-feat-card">
                    <div className={`l-feat-icon ${ICON_COLORS[color]}`}>{emoji}</div>
                    <p className="l-feat-title">{title}</p>
                    <p className="l-feat-desc">{desc}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </section>

          {/* HOW IT WORKS */}
          <section id="how" className="l-section" style={{ paddingTop: 0 }}>
            <ScrollReveal>
              <span className="l-badge2">How it works</span>
              <h2 className="l-stitle">From zero to confirmed<br /><span className="acc">in 4 steps.</span></h2>
            </ScrollReveal>
            <div className="l-how-grid">
              {STEPS.map(({ n, title, desc }, i) => (
                <ScrollReveal key={n} delay={i * 100}>
                  <div className="l-how-step">
                    <div className="l-how-num">{n}</div>
                    <p className="l-how-stitle">{title}</p>
                    <p className="l-how-sdesc">{desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section className="l-section" style={{ paddingTop: 0 }}>
            <ScrollReveal>
              <span className="l-badge2">Reviews</span>
              <h2 className="l-stitle">Loved by clients<br /><span className="acc">and providers.</span></h2>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div className="l-test-grid">
                {TESTIMONIALS.map(({ name, role, text, rating }) => (
                  <div key={name} className="l-test-card">
                    <div className="l-stars">{"★".repeat(rating)}</div>
                    <p className="l-test-text">&ldquo;{text}&rdquo;</p>
                    <p className="l-test-name">{name}</p>
                    <p className="l-test-role">{role}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </section>

          {/* PRICING */}
          <section id="pricing" className="l-section" style={{ paddingTop: 0 }}>
            <ScrollReveal>
              <span className="l-badge2">Pricing</span>
              <h2 className="l-stitle">Simple,<br /><span className="acc">transparent pricing.</span></h2>
              <p className="l-ssub">Free for clients. Providers only pay when they earn.</p>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div className="l-plan-grid">
                {PLANS.map(({ name, price, sub, features, cta, href, highlight }) => (
                  <div key={name} className={`l-plan${highlight ? " l-plan-hi" : ""}`}>
                    <p className="l-plan-name">{name}</p>
                    <p className="l-plan-price">{price}</p>
                    <p className="l-plan-sub">{sub}</p>
                    <ul className="l-plan-feats">{features.map((f) => <li key={f}>{f}</li>)}</ul>
                    <Link href={href} className={`l-plan-btn${highlight ? " l-plan-btn-hi" : " l-plan-btn-def"}`}>{cta}</Link>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </section>

          {/* CTA */}
          <ScrollReveal>
            <div className="l-cta-wrap">
              <div className="l-cta-box">
                <h2 className="l-cta-title">Ready to simplify<br />your bookings?</h2>
                <p className="l-cta-sub">Join hundreds of clients and providers already on BookIt. Free to start — always.</p>
                <div className="l-cta-acts">
                  <Link href="/register" className="l-cta-btn-p">Create free account →</Link>
                  <Link href="/login"    className="l-cta-btn-s">Sign in</Link>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* FOOTER */}
          <footer className="l-footer">
            <div className="l-footer-logo">BookIt</div>
            <ul className="l-footer-links">
              <li><a href="#features">Features</a></li>
              <li><a href="#how">How it works</a></li>
              <li><Link href="/login">Sign in</Link></li>
              <li><Link href="/register">Register</Link></li>
            </ul>
            <div className="l-footer-copy">© {new Date().getFullYear()} BookIt</div>
          </footer>

        </div>
      </div>
    </>
  );
}

const LANDING_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500&display=swap');
:root{--v900:#1a0533;--v800:#2d0a52;--v700:#3d1172;--v600:#5b21b6;--v500:#7c3aed;--v400:#a855f7;--v300:#c084fc;--pk:#e879f9;--pk2:#f0abfc;}
.landing-root{font-family:'DM Sans',system-ui,sans-serif;background:var(--v900);color:#fff;overflow-x:hidden;min-height:100vh;position:relative;}
.landing-root::before{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;
  background:radial-gradient(ellipse 80% 60% at 70% 10%,rgba(124,58,237,.45) 0%,transparent 60%),
  radial-gradient(ellipse 60% 50% at 15% 85%,rgba(232,121,249,.22) 0%,transparent 55%),
  radial-gradient(ellipse 50% 40% at 92% 68%,rgba(99,102,241,.28) 0%,transparent 50%),
  linear-gradient(160deg,#1a0533 0%,#2d0a52 40%,#1e0d3e 70%,#0f0520 100%);}
.landing-root::after{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;opacity:.28;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E");}
.landing-content{position:relative;z-index:1;}

/* NAV */
.l-nav{position:sticky;top:0;z-index:100;padding:0 48px;height:68px;display:flex;align-items:center;justify-content:space-between;backdrop-filter:blur(20px) saturate(180%);background:rgba(26,5,51,.6);border-bottom:1px solid rgba(255,255,255,.07);}
.l-nav-logo{font-family:'Playfair Display',serif;font-size:22px;font-weight:700;color:#fff;letter-spacing:-.02em;display:flex;align-items:center;gap:8px;text-decoration:none;}
.l-nav-dot{width:8px;height:8px;border-radius:50%;background:linear-gradient(135deg,var(--v400),var(--pk));flex-shrink:0;}
.l-nav-links{display:flex;align-items:center;gap:32px;list-style:none;}
.l-nav-links a{font-size:13.5px;color:rgba(255,255,255,.55);text-decoration:none;transition:color .2s;}
.l-nav-links a:hover{color:rgba(255,255,255,.95);}
.l-nav-sep{width:4px;height:4px;border-radius:50%;background:rgba(255,255,255,.15);}
.l-nav-actions{display:flex;align-items:center;gap:10px;}
.l-btn-ghost{font-size:13.5px;color:rgba(255,255,255,.65);background:none;border:none;cursor:pointer;padding:8px 14px;border-radius:8px;text-decoration:none;transition:color .2s,background .2s;}
.l-btn-ghost:hover{color:#fff;background:rgba(255,255,255,.07);}
.l-btn-cta{font-size:13.5px;font-weight:500;color:#fff;background:linear-gradient(135deg,var(--v600),var(--v500));border:1px solid rgba(255,255,255,.15);padding:9px 20px;border-radius:100px;cursor:pointer;text-decoration:none;transition:all .25s;box-shadow:0 0 20px rgba(124,58,237,.35),inset 0 1px 0 rgba(255,255,255,.15);}
.l-btn-cta:hover{background:linear-gradient(135deg,var(--v500),var(--v400));box-shadow:0 0 32px rgba(124,58,237,.55);transform:translateY(-1px);}

/* HERO */
.l-hero{display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:60px 48px 80px;max-width:1280px;margin:0 auto;min-height:calc(100vh - 68px);}
.l-hero-left{padding-right:40px;}
.l-badge{display:inline-flex;align-items:center;gap:10px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:100px;padding:6px 14px 6px 6px;margin-bottom:28px;backdrop-filter:blur(12px);animation:fadeUp .6s ease both;}
.l-badge-avs{display:flex;}
.l-badge-av{width:24px;height:24px;border-radius:50%;border:1.5px solid rgba(26,5,51,.8);margin-left:-6px;font-size:10px;font-weight:600;display:flex;align-items:center;justify-content:center;color:#fff;}
.l-badge-av:first-child{margin-left:0;}
.av-a{background:linear-gradient(135deg,#7c3aed,#a855f7);}
.av-b{background:linear-gradient(135deg,#ec4899,#f43f5e);}
.av-c{background:linear-gradient(135deg,#0ea5e9,#6366f1);}
.l-badge-text{font-size:12px;color:rgba(255,255,255,.7);}
.l-badge-text strong{color:#fff;font-weight:500;}
.l-headline{font-family:'Playfair Display',serif;font-size:clamp(64px,7vw,96px);font-weight:900;line-height:.95;letter-spacing:-.03em;margin-bottom:24px;animation:fadeUp .6s .1s ease both;}
.l-headline .ln1{display:block;color:#fff;}
.l-headline .sup{font-size:.42em;vertical-align:super;font-weight:400;color:var(--v300);font-family:'DM Sans',sans-serif;}
.l-headline .ln2{display:block;background:linear-gradient(135deg,var(--v300) 0%,var(--pk2) 50%,var(--v400) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.l-divider{width:48px;height:1px;background:linear-gradient(90deg,rgba(168,85,247,.8),transparent);margin-bottom:20px;animation:fadeUp .6s .2s ease both;}
.l-sub{font-size:17px;font-weight:300;color:rgba(255,255,255,.55);line-height:1.65;max-width:420px;margin-bottom:32px;letter-spacing:.01em;animation:fadeUp .6s .25s ease both;}
.l-rating{display:flex;align-items:center;gap:14px;padding:13px 18px;margin-bottom:36px;width:fit-content;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:12px;backdrop-filter:blur(8px);animation:fadeUp .6s .3s ease both;}
.l-rating-av{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--v700),var(--v500));display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0;}
.l-rating-sep{width:1px;height:28px;background:rgba(255,255,255,.12);}
.l-rating-text{font-size:13px;color:rgba(255,255,255,.5);}
.l-rating-text strong{color:#fff;font-weight:500;display:block;}
.l-stars{color:#fbbf24;font-size:13px;letter-spacing:1px;}
.l-actions{display:flex;align-items:center;gap:16px;animation:fadeUp .6s .35s ease both;}
.l-btn-primary{display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#fff;background:linear-gradient(135deg,#5b21b6,#7c3aed);border:none;padding:14px 28px;border-radius:100px;cursor:pointer;text-decoration:none;transition:all .3s;box-shadow:0 4px 24px rgba(124,58,237,.45),inset 0 1px 0 rgba(255,255,255,.2);}
.l-btn-primary:hover{background:linear-gradient(135deg,#7c3aed,#a855f7);box-shadow:0 6px 36px rgba(124,58,237,.65);transform:translateY(-2px);}
.l-btn-primary .arr{display:inline-block;transition:transform .2s;}
.l-btn-primary:hover .arr{transform:translateX(3px);}
.l-btn-sec{font-size:14px;color:rgba(255,255,255,.65);text-decoration:none;display:inline-flex;align-items:center;gap:6px;border-bottom:1px solid rgba(255,255,255,.2);padding-bottom:2px;transition:color .2s,border-color .2s;}
.l-btn-sec:hover{color:#fff;border-color:rgba(255,255,255,.55);}

/* HERO VISUAL */
.hero-visual-root{position:relative;height:580px;animation:fadeIn .8s .2s ease both;}
.hero-main-card{position:absolute;top:20px;left:60px;right:0;bottom:40px;border-radius:28px;overflow:hidden;background:linear-gradient(145deg,rgba(93,37,182,.65),rgba(168,85,247,.35));border:1px solid rgba(255,255,255,.12);}
.hero-main-card::before{content:'';position:absolute;top:-30%;right:-20%;width:70%;height:80%;background:radial-gradient(ellipse,rgba(232,121,249,.45),transparent 65%);filter:blur(40px);border-radius:50%;}
.hero-main-inner{position:absolute;inset:0;overflow:hidden;}
.hero-blob{position:absolute;width:280px;height:420px;border-radius:50% 50% 40% 60%/50% 50% 60% 40%;background:linear-gradient(145deg,rgba(124,58,237,.55),rgba(232,121,249,.35));top:50%;left:50%;transform:translate(-30%,-50%);transition:transform .15s ease-out;pointer-events:none;}
.cal-art{position:absolute;top:36px;left:28px;width:158px;background:rgba(26,5,51,.5);border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:14px;backdrop-filter:blur(20px);}
.cal-header-label{font-size:11px;color:rgba(255,255,255,.45);text-transform:uppercase;letter-spacing:.08em;margin-bottom:10px;}
.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;}
.cal-cell{aspect-ratio:1;border-radius:5px;display:flex;align-items:center;justify-content:center;font-size:9px;color:rgba(255,255,255,.35);background:rgba(255,255,255,.04);}
.cal-day-label{color:rgba(255,255,255,.25);font-size:8px;font-weight:500;}
.cal-active{background:linear-gradient(135deg,var(--v600),var(--v500)) !important;color:#fff !important;font-weight:700;}
.cal-booked{background:rgba(168,85,247,.22) !important;color:var(--v300) !important;}
.edge-blur-left{position:absolute;left:0;top:0;bottom:0;width:80px;background:linear-gradient(to right,#1a0533,transparent);z-index:5;pointer-events:none;}
.edge-blur-bottom{position:absolute;left:0;right:0;bottom:0;height:110px;background:linear-gradient(to top,rgba(26,5,51,.95),transparent);z-index:5;pointer-events:none;border-radius:0 0 28px 28px;}
/* ── GLASSMORPHISM FLOATING CARDS ── */
.floating-card{
  position:absolute;z-index:10;
  backdrop-filter:blur(28px) saturate(180%);
  -webkit-backdrop-filter:blur(28px) saturate(180%);
  background:linear-gradient(135deg,rgba(255,255,255,.10) 0%,rgba(168,85,247,.07) 50%,rgba(255,255,255,.05) 100%);
  border:1px solid rgba(255,255,255,.18);
  box-shadow:
    0 24px 56px rgba(0,0,0,.45),
    0 0 0 0.5px rgba(255,255,255,.06) inset,
    0 1px 0 rgba(255,255,255,.22) inset;
}
/* Inner shimmer highlight on top edge */
.floating-card::before{
  content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:linear-gradient(160deg,rgba(255,255,255,.14) 0%,transparent 40%);
  z-index:0;
}
.floating-card > *{position:relative;z-index:1;}

/* STATS CARD */
.card-stats{
  top:0;right:-12px;width:162px;border-radius:22px;padding:20px 22px;
  animation:floatA 6s ease-in-out infinite;
  transition:transform .15s ease-out;
  background:linear-gradient(145deg,rgba(93,37,182,.35) 0%,rgba(26,5,51,.55) 100%);
  border:1px solid rgba(168,85,247,.3);
  box-shadow:
    0 24px 56px rgba(0,0,0,.5),
    0 0 32px rgba(124,58,237,.2),
    0 1px 0 rgba(255,255,255,.18) inset;
}
.stats-eyebrow{font-size:10px;color:rgba(196,160,255,.55);text-transform:uppercase;letter-spacing:.1em;margin-bottom:6px;}
.stats-number{font-family:'Playfair Display',serif;font-size:46px;font-weight:900;color:#fff;line-height:1;letter-spacing:-.03em;text-shadow:0 0 24px rgba(168,85,247,.5);}
.stats-sub{font-size:12px;color:rgba(220,200,255,.5);margin-top:4px;line-height:1.4;}

/* BOOKING CONFIRMED CARD */
.card-confirm{
  left:-20px;bottom:120px;width:216px;border-radius:20px;padding:15px 17px;
  animation:floatB 7s ease-in-out infinite;
  background:linear-gradient(145deg,rgba(26,5,51,.72) 0%,rgba(61,17,114,.45) 100%);
  border:1px solid rgba(168,85,247,.22);
  box-shadow:
    0 20px 50px rgba(0,0,0,.5),
    0 0 24px rgba(124,58,237,.15),
    0 1px 0 rgba(255,255,255,.14) inset;
}
.confirm-top{display:flex;align-items:center;gap:9px;margin-bottom:11px;}
.confirm-icon{
  width:30px;height:30px;border-radius:9px;flex-shrink:0;
  background:linear-gradient(135deg,#10b981,#059669);
  display:flex;align-items:center;justify-content:center;
  color:#fff;font-size:14px;font-weight:700;
  box-shadow:0 4px 12px rgba(16,185,129,.4);
}
.confirm-title{font-size:12px;font-weight:700;color:rgba(255,255,255,.9);line-height:1.2;}
.confirm-ref{font-size:11px;color:rgba(200,170,255,.45);}
.confirm-rows{border-top:1px solid rgba(255,255,255,.08);padding-top:10px;}
.confirm-row{display:flex;justify-content:space-between;font-size:11px;color:rgba(200,170,255,.45);margin-bottom:5px;}
.confirm-row span:last-child{font-weight:600;color:rgba(255,255,255,.8);}

/* PILL CARDS */
.card-pill{
  border-radius:100px;padding:10px 17px;
  display:flex;align-items:center;gap:9px;white-space:nowrap;
  background:linear-gradient(135deg,rgba(255,255,255,.10),rgba(168,85,247,.08));
  border:1px solid rgba(255,255,255,.2);
  box-shadow:
    0 12px 32px rgba(0,0,0,.4),
    0 0 16px rgba(124,58,237,.12),
    0 1px 0 rgba(255,255,255,.2) inset;
}
.pill-1{top:136px;left:88px;animation:floatC 5s ease-in-out infinite;}
.pill-2{top:192px;left:118px;animation:floatC 5s .8s ease-in-out infinite;}
.pill-dot{
  width:20px;height:20px;border-radius:50%;flex-shrink:0;
  display:flex;align-items:center;justify-content:center;
  font-size:10px;color:#fff;font-weight:700;
}
.dot-violet{
  background:linear-gradient(135deg,var(--v600),var(--v500));
  box-shadow:0 0 10px rgba(124,58,237,.6);
}
.dot-blue{
  background:linear-gradient(135deg,#3b82f6,#6366f1);
  box-shadow:0 0 10px rgba(99,102,241,.6);
}
.pill-text{font-size:12.5px;font-weight:600;color:rgba(255,255,255,.88);}

/* PROVIDER CARD */
.card-provider{
  bottom:18px;right:0;width:222px;border-radius:20px;padding:15px 17px;
  display:flex;align-items:center;gap:13px;
  animation:floatA 8s 1s ease-in-out infinite;
  background:linear-gradient(145deg,rgba(26,5,51,.72) 0%,rgba(45,10,82,.55) 100%);
  border:1px solid rgba(168,85,247,.22);
  box-shadow:
    0 20px 50px rgba(0,0,0,.5),
    0 0 28px rgba(124,58,237,.15),
    0 1px 0 rgba(255,255,255,.14) inset;
}
.provider-avatar{
  width:46px;height:46px;border-radius:14px;flex-shrink:0;
  background:linear-gradient(135deg,var(--v700),var(--v500));
  display:flex;align-items:center;justify-content:center;
  font-size:18px;font-weight:700;color:rgba(255,255,255,.95);
  box-shadow:0 0 18px rgba(124,58,237,.5),inset 0 1px 0 rgba(255,255,255,.2);
  border:1px solid rgba(168,85,247,.35);
}
.provider-name{font-size:13px;font-weight:700;color:rgba(255,255,255,.9);}
.provider-role{font-size:11px;color:rgba(200,170,255,.5);margin-top:2px;}
.provider-rating{font-size:11px;color:#fbbf24;margin-top:5px;text-shadow:0 0 8px rgba(251,191,36,.4);}

/* TRUSTED */
.l-trusted{max-width:1280px;margin:0 auto;padding:0 48px 80px;}
.l-trusted-label{font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:rgba(255,255,255,.25);text-align:center;margin-bottom:28px;}
.l-trusted-logos{display:flex;align-items:center;justify-content:center;}
.l-trusted-logo{flex:1;max-width:160px;text-align:center;padding:14px 20px;font-size:16px;font-weight:700;color:rgba(255,255,255,.18);letter-spacing:-.02em;font-family:'Playfair Display',serif;position:relative;transition:color .3s;cursor:default;}
.l-trusted-logo::after{content:'';position:absolute;right:0;top:25%;bottom:25%;width:1px;background:rgba(255,255,255,.07);}
.l-trusted-logo:last-child::after{display:none;}
.l-trusted-logo:hover{color:rgba(255,255,255,.45);}

/* SECTIONS */
.l-section{max-width:1280px;margin:0 auto;padding:80px 48px 100px;}
.l-badge2{display:inline-block;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.12em;color:var(--v300);background:rgba(168,85,247,.12);border:1px solid rgba(168,85,247,.25);border-radius:100px;padding:4px 14px;margin-bottom:20px;}
.l-stitle{font-family:'Playfair Display',serif;font-size:clamp(38px,4vw,54px);font-weight:700;line-height:1.05;letter-spacing:-.025em;color:#fff;margin-bottom:16px;}
.l-stitle .acc{background:linear-gradient(135deg,var(--v300),var(--pk2));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.l-ssub{font-size:16px;color:rgba(255,255,255,.45);max-width:480px;line-height:1.7;font-weight:300;}

/* FEATURES */
.l-feat-grid{margin-top:56px;display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.05);border-radius:24px;overflow:hidden;}
.l-feat-card{padding:36px 32px;background:rgba(26,5,51,.6);transition:background .3s;cursor:default;}
.l-feat-card:hover{background:rgba(45,10,82,.8);}
.l-feat-icon{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:20px;margin-bottom:20px;}
.l-feat-title{font-size:16px;font-weight:500;color:#fff;margin-bottom:10px;letter-spacing:-.01em;}
.l-feat-desc{font-size:13.5px;color:rgba(255,255,255,.4);line-height:1.65;font-weight:300;}

/* HOW */
.l-how-grid{margin-top:56px;display:grid;grid-template-columns:repeat(4,1fr);gap:0;position:relative;}
.l-how-grid::before{content:'';position:absolute;top:32px;left:12.5%;right:12.5%;height:1px;background:linear-gradient(90deg,transparent,rgba(168,85,247,.35) 20%,rgba(168,85,247,.35) 80%,transparent);}
.l-how-step{text-align:center;padding:0 24px;position:relative;}
.l-how-num{width:64px;height:64px;border-radius:20px;margin:0 auto 20px;background:linear-gradient(145deg,rgba(93,37,182,.45),rgba(124,58,237,.25));border:1px solid rgba(168,85,247,.3);display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:22px;font-weight:700;color:var(--v300);backdrop-filter:blur(12px);box-shadow:0 0 28px rgba(124,58,237,.18);}
.l-how-stitle{font-size:15px;font-weight:500;color:#fff;margin-bottom:8px;}
.l-how-sdesc{font-size:13px;color:rgba(255,255,255,.38);line-height:1.65;font-weight:300;}

/* TESTIMONIALS */
.l-test-grid{margin-top:56px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px;}
.l-test-card{padding:28px;border-radius:20px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);transition:background .3s;}
.l-test-card:hover{background:rgba(255,255,255,.07);}
.l-test-text{font-size:14px;color:rgba(255,255,255,.55);line-height:1.7;font-style:italic;margin-bottom:20px;font-weight:300;}
.l-test-name{font-size:13px;font-weight:600;color:#fff;}
.l-test-role{font-size:12px;color:rgba(255,255,255,.35);margin-top:2px;}

/* PRICING */
.l-plan-grid{margin-top:56px;display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:800px;}
.l-plan{padding:36px 32px;border-radius:24px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);transition:background .25s;}
.l-plan:hover{background:rgba(255,255,255,.07);}
.l-plan-hi{background:linear-gradient(145deg,rgba(93,37,182,.55),rgba(124,58,237,.35)) !important;border-color:rgba(168,85,247,.4) !important;box-shadow:0 0 48px rgba(124,58,237,.2);}
.l-plan-name{font-size:12px;font-weight:500;text-transform:uppercase;letter-spacing:.1em;color:rgba(255,255,255,.4);margin-bottom:8px;}
.l-plan-price{font-family:'Playfair Display',serif;font-size:52px;font-weight:900;color:#fff;line-height:1;letter-spacing:-.03em;margin-bottom:4px;}
.l-plan-sub{font-size:13px;color:rgba(255,255,255,.4);margin-bottom:28px;}
.l-plan-feats{list-style:none;margin-bottom:32px;}
.l-plan-feats li{display:flex;align-items:center;gap:10px;font-size:14px;color:rgba(255,255,255,.65);margin-bottom:12px;font-weight:300;}
.l-plan-feats li::before{content:'✓';width:18px;height:18px;border-radius:50%;flex-shrink:0;background:rgba(168,85,247,.25);border:1px solid rgba(168,85,247,.4);display:flex;align-items:center;justify-content:center;font-size:10px;color:var(--v300);font-weight:700;}
.l-plan-btn{display:block;text-align:center;padding:13px 24px;border-radius:100px;font-size:14px;font-weight:500;text-decoration:none;transition:all .25s;letter-spacing:.01em;}
.l-plan-btn-def{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.15);}
.l-plan-btn-def:hover{background:rgba(255,255,255,.14);}
.l-plan-btn-hi{background:#fff;color:#2d0a52;border:none;box-shadow:0 4px 20px rgba(0,0,0,.2);}
.l-plan-btn-hi:hover{background:#f5f0ff;transform:translateY(-1px);box-shadow:0 8px 32px rgba(0,0,0,.25);}

/* CTA */
.l-cta-wrap{max-width:1280px;margin:0 auto;padding:20px 48px 100px;}
.l-cta-box{border-radius:32px;padding:80px;text-align:center;position:relative;overflow:hidden;background:linear-gradient(135deg,rgba(93,37,182,.38) 0%,rgba(45,10,82,.58) 50%,rgba(99,102,241,.28) 100%);border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(20px);}
.l-cta-box::before{content:'';position:absolute;top:-50%;left:50%;transform:translateX(-50%);width:600px;height:400px;background:radial-gradient(ellipse,rgba(168,85,247,.22),transparent 65%);pointer-events:none;}
.l-cta-title{font-family:'Playfair Display',serif;font-size:clamp(34px,4vw,50px);font-weight:700;color:#fff;letter-spacing:-.025em;line-height:1.1;margin-bottom:16px;position:relative;}
.l-cta-sub{font-size:16px;color:rgba(255,255,255,.45);margin-bottom:36px;font-weight:300;max-width:440px;margin-left:auto;margin-right:auto;line-height:1.65;position:relative;}
.l-cta-acts{display:flex;align-items:center;justify-content:center;gap:12px;position:relative;}
.l-cta-btn-p{display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#1a0533;background:linear-gradient(135deg,rgba(255,255,255,.95),rgba(240,230,255,.95));border:none;padding:14px 32px;border-radius:100px;text-decoration:none;transition:all .3s;box-shadow:0 4px 24px rgba(0,0,0,.22);}
.l-cta-btn-p:hover{background:#fff;box-shadow:0 8px 36px rgba(0,0,0,.32);transform:translateY(-2px);}
.l-cta-btn-s{display:inline-flex;align-items:center;gap:8px;font-size:14px;color:rgba(255,255,255,.65);background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);padding:14px 28px;border-radius:100px;text-decoration:none;transition:all .25s;}
.l-cta-btn-s:hover{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.28);color:#fff;}

/* FOOTER */
.l-footer{border-top:1px solid rgba(255,255,255,.06);padding:40px 48px;max-width:1280px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;}
.l-footer-logo{font-family:'Playfair Display',serif;font-size:18px;font-weight:700;color:rgba(255,255,255,.45);letter-spacing:-.02em;}
.l-footer-links{display:flex;gap:28px;list-style:none;}
.l-footer-links a{font-size:13px;color:rgba(255,255,255,.25);text-decoration:none;transition:color .2s;}
.l-footer-links a:hover{color:rgba(255,255,255,.55);}
.l-footer-copy{font-size:12px;color:rgba(255,255,255,.18);}

/* ANIMATIONS */
@keyframes fadeUp{from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);}}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes floatA{0%,100%{transform:translateY(0px) rotate(.5deg);}50%{transform:translateY(-12px) rotate(-.5deg);}}
@keyframes floatB{0%,100%{transform:translateY(0px) rotate(-.5deg);}50%{transform:translateY(-9px) rotate(.5deg);}}
@keyframes floatC{0%,100%{transform:translateY(0px);}50%{transform:translateY(-6px);}}
.reveal-block{opacity:0;transform:translateY(28px);transition:opacity .65s ease,transform .65s ease;}
.reveal-block.in-view{opacity:1;transform:translateY(0);}
`;