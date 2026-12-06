import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Dumbbell, Users, Apple, HeartPulse, ArrowRight, ShieldCheck, Gift, Check,
  Star, Quote, MapPin, Phone, Mail, Instagram, MessageCircle, ChevronRight,
  ChevronLeft, Music, GraduationCap, Leaf, Weight, Sparkles, Trophy, Zap,
  Stethoscope, Medal, Droplets, Flame,
} from "lucide-react";
import "./FitZone.css";

/* ================= CLUB DETAILS (yahin se sab update hoga) ================= */
const CLUB = {
  name: "New Life Fitness Club",
  short: "NEW LIFE",
  logo: "/images/image.png", // original logo yahan rakho: public/images/logo.png
  whatsapp: "917028026230", // country code ke saath, bina + ke
  phone: "+91 70280 26230",
  phoneLink: "tel:+917028026230",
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
  ["Facilities", "facilities"], ["Programs", "programs"], ["Gallery", "gallery"], ["Pricing", "pricing"],
  ["Testimonials", "testimonials"],
];
const STATS = [
  { icon: Users, n: "500+", l: "Happy Members" },
  { icon: Users, n: "10+", l: "Expert Trainers" },
  { icon: Dumbbell, n: "50+", l: "Workout Programs" },
  { icon: ShieldCheck, n: "100%", l: "Support & Guidance" },
];
const SERVICES = [
  { icon: Music, t: "Zumba" },
  { icon: Dumbbell, t: "Personal Training" },
  { icon: GraduationCap, t: "Youth Classes" },
  { icon: Leaf, t: "Yoga Classes" },
  { icon: Weight, t: "Weight Training" },
  { icon: Sparkles, t: "Barre Classes" },
  { icon: HeartPulse, t: "Cardio Equipments" },
  { icon: Trophy, t: "Fitness Events" },
  { icon: Zap, t: "Functional Training" },
  { icon: Apple, t: "Nutrition Coaching" },
  { icon: Stethoscope, t: "Physical Therapy" },
  { icon: Medal, t: "Powerlifting Training" },
];
// const FACILITIES = [
//   { img: "weight-loss", t: "Weight Loss", d: "Burn calories and shed extra weight." },
//   { img: "muscle-gain", t: "Muscle Gain", d: "Build lean muscle and increase strength." },
//   { img: "strength", t: "Strength Training", d: "Get stronger and improve overall performance." },
//   { img: "fitness", t: "General Fitness", d: "Stay active, fit and healthy every day." },
// ];
const FACILITIES = [
  { img: "steamShoweRooms", t: "Steam & Shower Rooms", d: "Burn calories and shed extra weight." },
  { img: "kickboxing", t: "Kickboxing", d: "Build lean muscle and increase strength." },
  { img: "weightTraining", t: "Weight Training", d: "Get stronger and improve overall performance." },
  { img: "yoga", t: "Yoga", d: "Stay active, fit and healthy every day." },
     {
    img: "zumba",
    t: "Zumba",
    d: "Burn calories, boost energy and enjoy a fun full-body workout with dance moves."
  },
];
const PLANS = [
  { name: "Basic Plan", price: "1,499", items: ["Gym Access", "Basic Equipment Access", "Locker Room Access"] },
  { name: "Premium Plan", price: "2,499", popular: true, items: ["Gym Access", "Group Classes", "Nutrition Guidance"] },
  { name: "Pro Plan", price: "3,999", items: ["Personal Trainer (12 Sessions)", "All Group Classes", "Diet Plan + Consultation"] },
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
const FOOTER_LINKS = [
  ["Home", "home"], ["About Us", "about"], ["Services", "services"], ["Facilities", "facilities"], ["Programs", "programs"],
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

const Socials = () => (
  <div className="socials">
    <a className="s-insta" href={CLUB.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={20} /></a>
    <a className="s-wa" href={`https://wa.me/${CLUB.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircle size={20} /></a>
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
  [".stat", ""],
  [".card", ""],
  [".program", ""],
  [".plan", ""],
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
    <>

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
            <small>STRONGER &bull; FITTER &bull; HEALTHIER</small>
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
            <p>{CLUB.name} in Sion, Mumbai is dedicated to helping you achieve your health and fitness goals. With modern equipment, expert trainers, and a motivating environment, we make fitness simple and effective.</p>
            <button className="btn btn-gold btn-sm" onClick={() => goTo("services")}>Learn More <ArrowRight size={14} /></button>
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
        onClick={() =>
          enquire(`Hi, I want to know more about the ${p.t} program.`)
        }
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
          <Heading label="PRICING & MEMBERSHIP PLANS" title="Choose the Plan That Fits You" sub="Flexible membership plans with exciting offers." />
          <div className="plans">
            {PLANS.map((p) => (
              <div key={p.name} className={`plan ${p.popular ? "popular" : ""}`}>
                {p.popular && <div className="tag">MOST POPULAR</div>}
                <h3>{p.name}</h3>
                <div className="price">&#8377;{p.price}<small> /month</small></div>
                <ul>
                  {p.items.map((i) => (
                    <li key={i}><span className="tick"><Check size={11} /></span>{i}</li>
                  ))}
                </ul>
                <button
                  className={`btn ${p.popular ? "btn-gold" : "btn-outline"} full`}
                  onClick={() => enquire(`Hi, I am interested in the ${p.name} (Rs. ${p.price}/month).`)}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
          <div className="offer">
            <Gift className="gold" size={26} />
            <p><b>Special Offer:</b> Get <em>50% OFF</em> on Annual Membership - Limited Time!</p>
            <button className="btn btn-gold btn-sm" onClick={() => enquire("Hi, I want to claim the 50% OFF Annual Membership offer.")}>
              Grab Offer Now <ArrowRight size={14} />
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
                <a className="ibox" href={CLUB.phoneLink}><Phone className="gold" /></a>
                <div><b>Phone Number</b><a href={CLUB.phoneLink}><span>{CLUB.phone}</span></a></div>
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

       
        <footer className="footer">
          <div className="f-grid">
            <div><Logo big /><p>Transform your body, stay healthy and become the best version of yourself.</p></div>
            <div>
              <h5>Quick Links</h5>
              <div className="f-cols">
                {FOOTER_LINKS.map(([l, id]) => <a key={id} onClick={() => goTo(id)}><ChevronRight size={12} />{l}</a>)}
              </div>
            </div>
            {/* <div>
              <h5>Our Programs</h5>
              {PROGRAMS.map((p) => <a key={p.t} onClick={() => goTo("programs")}><ChevronRight size={12} />{p.t}</a>)}
            </div> */}
            <div><h5>Follow Us</h5><Socials /></div>
          </div>
          <div className="copy">&copy; 2026 {CLUB.name}. All Rights Reserved.</div>
        </footer>
      </div>
    </>
  );
}