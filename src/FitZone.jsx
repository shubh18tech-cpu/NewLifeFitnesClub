import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Dumbbell, Users, Apple, HeartPulse, ArrowRight, ShieldCheck, CreditCard, Check,
  Star, Quote, MapPin, Mail, Instagram, ChevronRight,
  ChevronLeft, ChevronsRight, GraduationCap, Weight, Sparkles, Trophy, Zap,
  Stethoscope, Medal, Activity, Footprints, Calendar, UserCheck, TrendingUp,
} from "lucide-react";
import "./FitZone.css";

/* ================= CLUB DETAILS (yahin se sab update hoga) ================= */
const CLUB = {
  name: "New Life Fitness Club",
  short: "NEW LIFE",
  since: 2019,
  logo: "/images/image.png", // original logo yahan rakho: public/images/logo.png
  whatsapp: "917028026230", // sirf WhatsApp form ke liye (website par dikhega nahi)
  email: "Vkhare9494@gmail.com",
  address:
    "2nd Floor, Commercial Hubtown Vedant, Nirmal Nagar, Kokri Agar, Sion, Mumbai, Maharashtra 400037",
  instagram:
    "https://www.instagram.com/new_life_fitness_club?avpt=MWt2ZDZ6czB3aHc3MQ==",
  map: "https://maps.app.goo.gl/JsgkWDs2awnP1Dkm8?g_st=ac",
};
/* Map embed address se banta hai. Exact pin chahiye to Google Maps > Share > Embed a map
   me jo iframe src mile use yahan paste kar do. */
CLUB.mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(CLUB.address)}&z=16&output=embed`;

/* Images: public/images/ me rakho. Missing ho to dark gradient dikhega */
const bg = (name) => ({ backgroundImage: `url(/images/${name}.jpg)` });
/* animated image layer ke liye (CSS ::before me use hota hai) */
const img = (name) => ({ "--img": `url(/images/${name}.jpg)` });

const NAV = [
  ["Home", "home"], ["About", "about"], ["Services", "services"],
  ["Facilities", "facilities"], ["Gallery", "gallery"], ["Pricing", "pricing"],
  ["Testimonials", "testimonials"],
];
const STATS = [
  { icon: Users, n: "500+", l: "Happy Members" },
  { icon: Users, n: "10+", l: "Expert Trainers" },
  { icon: Dumbbell, n: "50+", l: "Workout Programs" },
  { icon: ShieldCheck, n: "100%", l: "Support & Guidance" },
];
const SERVICES = [
  { icon: Dumbbell, t: "Personal Training" },
  { icon: GraduationCap, t: "Youth Classes" },
  { icon: Weight, t: "Weight Training" },
  { icon: Sparkles, t: "Barre Classes" },
  { icon: HeartPulse, t: "Cardio Equipments" },
  { icon: Trophy, t: "Fitness Events" },
  { icon: Zap, t: "Functional Training" },
  { icon: Apple, t: "Nutrition Coaching" },
  { icon: Stethoscope, t: "Physical Therapy" },
  { icon: Medal, t: "Powerlifting Training" },
  { icon: Activity, t: "Rehab Training" },
  { icon: Footprints, t: "Marathon Training" },
];
/* images: public/images/ me steamShoweRooms.jpg, weightTraining.jpg, jacuzzi.jpg, iceBath.jpg */
const FACILITIES = [
  { img: "weightTraining", t: "General Training", d: "Guided workouts on the gym floor." },
  { img: "steamShoweRooms", t: "Steam & Shower", d: "Steam on Tuesday & Saturday. Shower available." },
  { img: "bmiReport", t: "BMI Report", d: "Know your BMI and track progress." },
  { img: "dietChart", t: "Diet Chart", d: "A food plan to support your training." },
  { img: "openLockers", t: "Open Lockers", d: "Keep your belongings while you work out." },
];
/* ===== PRICING (membership poster ke hisab se) ===== */
const PLANS = [
  {
    name: "Gym Membership",
    rates: [
      ["1 Month", "5,000"],
      ["3 Months", "13,000"],
      ["6 Months", "19,000"],
      ["12 Months", "26,000"],
    ],
   items: ["General Training", "Steam (Tuesday & Saturday)", "Shower", "BMI Report", "Diet Chart", "Open Lockers"],
free: { "1 Month": "1 Month", "3 Months": "3 Months", "6 Months": "6 Months" },
  },
  {
    name: "Personal Training",
    rates: [
      ["1 Month", "12,000"],
      ["3 Months", "36,000"],
      ["6 Months", "72,000"],
      ["12 Months", "1,44,000"],
    ],
    items: [
      "Fitness Test",
      "BMI Check",
      "Diet Chart",
      "100% Transformation Guarantee",
    ],
  },
];
const ADDONS = [
  { t: "Jacuzzi Per Session", p: "1,000" },
  { t: "Ice Bath Per Session", p: "1,000" },
];
const POLICY = [
  "No Refund Policy: Once membership is purchased, no refund will be given under any circumstances.",
  "Membership transfer is strictly not allowed to active or past members.",
  "Membership Transfer Fee: ₹1,770",
];

const REVIEWS = [
  { a: 1, n: "Rohit Sharma", m: "Member for 8 Months", t: "Best gym in the city! The trainers are very supportive and the environment is amazing. Highly recommend!" },
  { a: 2, n: "Priya Mehta", m: "Member for 6 Months", t: "Great equipment, clean space and friendly staff. I've seen real results in just 2 months!" },
  { a: 3, n: "Amit Verma", m: "Member for 1 Year", t: "Perfect place to stay fit! The coaches are knowledgeable and the classes are always motivating." },
];
const GALLERY = [
  "gallery1", "gallery2", "gallery3", "gallery4", "gallery5",
  "extra/yellow-wall", "extra/cable-machine", "extra/smith-machine",
  "extra/benches", "extra/functional-area",
];
const LEGACY_CARDS = [
  { icon: Calendar, a: "Established", b: String(CLUB.since), big: true },
  { icon: UserCheck, a: "Experienced", b: "Fitness Team" },
  { icon: Users, a: "A Community", b: "Built on Consistency" },
];
const LEGACY_STEPS = [
  { icon: Trophy, t: String(CLUB.since), d: "Our Journey begins" },
  { icon: TrendingUp, t: "Growing Together" },
  { icon: Star, t: "Stronger Every Day" },
];
const FOOTER_LINKS = [
  ["Home", "home"], ["About Us", "about"], ["Services", "services"], ["Facilities", "facilities"],
  ["Gallery", "gallery"], ["Pricing", "pricing"], ["Testimonials", "testimonials"], ["Contact", "contact"],
];

/* kisi bhi section par smooth scroll */
const goTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

/* ================= SMALL COMPONENTS ================= */
const Logo = ({ big }) => {
  const [ok, setOk] = useState(true);
  return (
    <a className={`logo ${big ? "logo-big" : ""}`} onClick={() => goTo("home")}>
      {ok ? (
        <img src={CLUB.logo} alt={CLUB.name} onError={() => setOk(false)} />
      ) : (
        <Dumbbell className="logo-icon" />
      )}
      <div><b>{CLUB.short}</b><span>FITNESS CLUB</span></div>
    </a>
  );
};

const Heading = ({ label, title, sub }) => (
  <div className="sec-head">
    <div className="sec-label"><i /><span>{label}</span><i /></div>
    <h2>{title}</h2>
    {sub && <p>{sub}</p>}
  </div>
);

/* Asli WhatsApp brand logo (lucide me nahi hota) */
const WhatsAppIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

const Socials = () => (
  <div className="socials">
    <a className="s-insta" href={CLUB.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={20} /></a>
    <a className="s-wa" href={`https://wa.me/${CLUB.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon size={22} /></a>
    <a className="s-map" href={CLUB.map} target="_blank" rel="noopener noreferrer" aria-label="Google Map"><MapPin size={20} /></a>
  </div>
);

const Gallery = () => {
  const track = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const scroll = (dir) => {
    const el = track.current;
    const slide = el.firstElementChild.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (slide + gap), behavior: "smooth" });
  };

  return (
    <div className="gallery-wrap">
      <button className="g-btn prev" onClick={() => scroll(-1)} disabled={edge.start} aria-label="Previous">
        <ChevronLeft size={22} />
      </button>
      <div className="gallery" ref={track} onScroll={update}>
        {GALLERY.map((n) => <div key={n} className="g-item" style={img(n)} />)}
      </div>
      <button className="g-btn next" onClick={() => scroll(1)} disabled={edge.end} aria-label="Next">
        <ChevronRight size={22} />
      </button>
    </div>
  );
};

/* ================= SCROLL REVEAL (sirf pehli baar) ================= */
const REVEALS = [
  [".sec-head", ""],
  [".about-img", ""],
  [".about-text", "from-right"],
  [".legacy-img", ""],
  [".legacy-text", "from-right"],
  [".l-card", ""],
  [".l-step", ""],
  [".l-cta", ""],
  [".stat", ""],
  [".card", ""],
  [".program", ""],
  [".plan", ""],
  [".addons", ""],
  [".pay-note", ""],
  [".policy", ""],
  [".offer", ""],
  [".g-item", ""],
  [".info .row", "from-left"],
  [".info .follow, .info .socials", "from-left"],
  [".form", "from-right"],
  [".map-wrap", ""],
  [".f-grid > div", ""],
];

function useScrollReveal() {
  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target); // ek hi baar animate hoga
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );

    REVEALS.forEach(([sel, variant]) => {
      document.querySelectorAll(sel).forEach((el) => {
        const idx = Array.prototype.indexOf.call(el.parentElement.children, el);
        el.classList.add("reveal");
        if (variant) el.classList.add(variant);
        el.style.setProperty("--d", `${(idx % 4) * 110}ms`);
        if (reduce) el.classList.add("in");
        else io.observe(el);
      });
    });
    return () => io.disconnect();
  }, []);
}

/* ================= PAGE ================= */
export default function FitZone() {
  const [active, setActive] = useState("home");
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  useScrollReveal();

  /* scroll karte waqt navbar me current section highlight */
  useEffect(() => {
    const ids = NAV.map(([, id]) => id);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  /* plan / offer button: contact section par jao, message pehle se bhar do */
  const enquire = (text) => {
    if (text) setForm((f) => ({ ...f, message: text }));
    goTo("contact");
  };

  /* form -> WhatsApp message */
  const sendWhatsApp = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Please enter your name";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email";
    if (form.phone.replace(/\D/g, "").length < 10) err.phone = "Enter a valid 10 digit number";
    if (!form.message.trim()) err.message = "Please write your message";
    setErrors(err);
    if (Object.keys(err).length) return;

    const text =
      `Hello ${CLUB.name}!\n\n` +
      `*Name:* ${form.name.trim()}\n` +
      `*Phone:* ${form.phone.trim()}\n` +
      (form.email ? `*Email:* ${form.email.trim()}\n` : "") +
      `*Message:* ${form.message.trim()}`;
    window.open(`https://wa.me/${CLUB.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <div className="fz">
      {/* NAVBAR */}
      <header className="nav">
        <Logo />
        <nav>
          {NAV.map(([label, id]) => (
            <a key={id} className={active === id ? "active" : ""} onClick={() => goTo(id)}>{label}</a>
          ))}
        </nav>
        <button className="btn btn-gold btn-sm" onClick={() => enquire()}>Join Now <ArrowRight size={14} /></button>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-text">
          <small>SINCE {CLUB.since} &bull; STRONGER &bull; FITTER &bull; HEALTHIER</small>
          <h1>TRAIN HARD.<br /><em>GET STRONGER.</em></h1>
          <p>Join {CLUB.name} and transform your body with expert trainers, modern equipment and a supportive community.</p>
          <div className="hero-btns">
            <button className="btn btn-gold" onClick={() => enquire()}>Start Your Journey <ArrowRight size={15} /></button>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        {STATS.map(({ icon: I, n, l }) => (
          <div key={l} className="stat">
            <I className="gold" size={32} />
            <div><b>{n}</b><span>{l}</span></div>
          </div>
        ))}
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="about-img" style={img("about")} />
        <div className="about-text">
          <div className="sec-label left"><span>ABOUT US</span><i /></div>
          <h2>More Than a Gym,<br />It's a <em>Lifestyle</em></h2>
          <p>{CLUB.name} in Sion, Mumbai has been helping people reach their health and fitness goals since {CLUB.since}. With modern equipment, expert trainers, and a motivating environment, we make fitness simple and effective.</p>
          <button className="btn btn-gold btn-sm" onClick={() => goTo("legacy")}>Learn More <ArrowRight size={14} /></button>
        </div>
      </section>

      {/* LEGACY */}
      <section className="section legacy" id="legacy">
        <div className="legacy-hero">
          <div className="legacy-img" style={img("legacy")} />

          <div className="legacy-text">
            <div className="sec-label"><i /><span>OUR LEGACY</span><i /></div>
            <h2>Stronger Together.<br /><em>Since {CLUB.since}.</em></h2>
            <p>Building healthier lifestyles through expert guidance, dedicated training and a community that keeps you moving forward.</p>

            <div className="l-cards">
              {LEGACY_CARDS.map(({ icon: I, a, b, big }) => (
                <div key={a} className="l-card">
                  <div className="l-ico"><I className="gold" size={34} /></div>
                  <div><span>{a}</span><b className={big ? "big" : ""}>{b}</b></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="l-timeline">
          {LEGACY_STEPS.map(({ icon: I, t, d }) => (
            <div key={t} className="l-step">
              <div className="l-dot"><I size={22} className="gold" /></div>
              <b>{t}</b>
              {d && <span>{d}</span>}
            </div>
          ))}
        </div>

        <div className="l-cta">
          <ChevronsRight className="gold" size={30} />
          <p>Experience. Commitment. <em>Your Progress.</em></p>
          <button className="btn btn-gold btn-sm" onClick={() => enquire()}>
            Start Your Journey <ArrowRight size={14} />
          </button>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section" id="services">
        <Heading label="OUR SERVICES" title="What We Offer" sub="We provide the best fitness services to help you stay fit and healthy." />
        <div className="grid-4 services">
          {SERVICES.map(({ icon: I, t }) => (
            <div key={t} className="card service">
              <I className="gold" size={34} />
              <h4>{t}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* FACILITIES */}
      <section className="section" id="facilities">
        <Heading
          label="OUR FACILITIES"
          title="Our Facilities"
          sub="Everything you need under one roof for a complete workout experience."
        />
        <div className="fac-grid">
          {FACILITIES.map((p) => (
            <div
              key={p.t}
              className="program"
              style={img(p.img)}
              onClick={() => enquire(`Hi, I want to know more about ${p.t}.`)}
            >
              <div>
                <h4>{p.t}</h4>
                <p>{p.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="section" id="pricing">
        <Heading label="MEMBERSHIP PLANS" title="Choose the Plan That Fits You" sub="Simple pricing for every goal. Tap any duration to enquire." />

        <div className="plans">
          {PLANS.map((p) => (
            <div key={p.name} className="plan">
              <div className="plan-head"><h3>{p.name}</h3></div>

            <ul className="rates">
  {p.rates.map(([d, pr]) => {
    const free = p.free?.[d];
    return (
      <li
        key={d}
        onClick={() => enquire(`Hi, I am interested in the ${p.name} - ${d}${free ? ` + ${free} FREE` : ""} (Rs. ${pr}).`)}
      >
        <span>
          {d}
          {free && <em className="free">+ {free} FREE</em>}
        </span>
        <b>&#8377;{pr}</b>
      </li>
    );
  })}
</ul>

              <ul className="perks">
                {p.items.map((i) => (
                  <li key={i}><span className="tick"><Check size={11} /></span>{i}</li>
                ))}
              </ul>

              <button
                className="btn btn-gold full"
                onClick={() => enquire(`Hi, I am interested in the ${p.name}.`)}
              >
                Get Started <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>

        <div className="addons">
          {ADDONS.map((a) => (
            <div key={a.t} className="addon">
              <span>{a.t}</span>
              <b>&#8377;{a.p}</b>
            </div>
          ))}
        </div>

        <div className="pay-note">
          <CreditCard size={16} />
          <span>No cash accepted. Only online payment accepted.</span>
        </div>

        <div className="policy">
          <h4>Gym Membership Rules &amp; Policy</h4>
          <ol>
            {POLICY.map((t) => <li key={t}>{t}</li>)}
          </ol>
        </div>

        <div className="offer">
          <CreditCard className="gold" size={26} />
          <p><b>EMI Option</b> available on <em>Gym Membership</em></p>
          <button className="btn btn-gold btn-sm" onClick={() => enquire("Hi, I want to know about the EMI option on Gym Membership.")}>
            Ask About EMI <ArrowRight size={14} />
          </button>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section" id="gallery">
        <Heading label="OUR GALLERY" title="Inside Our Gym" sub="Take a look at our world-class facilities and workout space." />
        <Gallery />
      </section>

      {/* TESTIMONIALS */}
      <section className="section" id="testimonials">
        <Heading label="TESTIMONIALS" title="What Our Members Say" />
        <div className="grid-3">
          {REVIEWS.map((r) => (
            <div key={r.n} className="card review">
              <div className="stars">
                <Quote className="gold" size={22} />
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#f5b81c" stroke="#f5b81c" />)}
              </div>
              <p>"{r.t}"</p>
              <div className="who">
                <div className="avatar" style={bg(`avatar${r.a}`)} />
                <div><b>{r.n}</b><span>{r.m}</span></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section" id="contact">
        <Heading label="CONTACT US" title="Get in Touch" sub="Have questions? We're here to help. Reach out to us anytime." />
        <div className="contact">
          <div className="info">
            <div className="row">
              <a className="ibox" href={CLUB.map} target="_blank" rel="noopener noreferrer"><MapPin className="gold" /></a>
              <div><b>Our Location</b><a href={CLUB.map} target="_blank" rel="noopener noreferrer"><span>{CLUB.address}</span></a></div>
            </div>
            <div className="row">
              <a className="ibox" href={`mailto:${CLUB.email}`}><Mail className="gold" /></a>
              <div><b>Email Address</b><a href={`mailto:${CLUB.email}`}><span>{CLUB.email}</span></a></div>
            </div>
            <b className="follow">Follow Us</b>
            <Socials />
          </div>

          <form className="form" onSubmit={sendWhatsApp} noValidate>
            <div className="two">
              <div className="field">
                <input name="name" placeholder="Your Name" value={form.name} onChange={onChange} />
                {errors.name && <small className="err">{errors.name}</small>}
              </div>
              <div className="field">
                <input name="email" type="email" placeholder="Your Email" value={form.email} onChange={onChange} />
                {errors.email && <small className="err">{errors.email}</small>}
              </div>
            </div>
            <div className="field">
              <input name="phone" type="tel" placeholder="Phone Number" value={form.phone} onChange={onChange} />
              {errors.phone && <small className="err">{errors.phone}</small>}
            </div>
            <div className="field">
              <textarea name="message" rows="4" placeholder="Your Message" value={form.message} onChange={onChange} />
              {errors.message && <small className="err">{errors.message}</small>}
            </div>
            <button type="submit" className="btn btn-gold full">Send Message <ArrowRight size={15} /></button>
          </form>
        </div>

        <div className="map-wrap">
          <iframe
            title={`${CLUB.name} location`}
            src={CLUB.mapEmbed}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="map-card">
            <b>{CLUB.name}</b>
            <span>{CLUB.address}</span>
          </div>
          <a className="btn btn-gold btn-sm map-open" href={CLUB.map} target="_blank" rel="noopener noreferrer">
            Open in Google Maps <ArrowRight size={14} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="f-grid">
          <div><Logo big /><p>Transform your body, stay healthy and become the best version of yourself. Serving Mumbai since {CLUB.since}.</p></div>
          <div>
            <h5>Quick Links</h5>
            <div className="f-cols">
              {FOOTER_LINKS.map(([l, id]) => <a key={id} onClick={() => goTo(id)}><ChevronRight size={12} />{l}</a>)}
            </div>
          </div>
          <div><h5>Follow Us</h5><Socials /></div>
        </div>
        <div className="copy">&copy; 2026 {CLUB.name}. All Rights Reserved.</div>
      </footer>
    </div>
  );
}