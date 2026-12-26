"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ThumbsUp, TrendingUp } from "lucide-react";
import { Reveal, Img } from "./ui";

const links = ["Home", "About", "Blog", "Services", "Trainers"];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const items = links.map((l, i) => <a key={l} className={i ? "" : "on"} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a>);
  return (
    <header className="nav">
      <b className="logo">FITBEGIN</b>
      <nav className="links">{items}</nav>
      <button className="call">BESPOKE CALL</button>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <AnimatePresence>{open && <motion.nav className="drawer" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}>{items}</motion.nav>}</AnimatePresence>
    </header>
  );
}

export function Hero() {
  return (
    <section className="hero" id="home">
      <span className="ghost g1" aria-hidden>FITNESS</span><span className="ghost g2" aria-hidden>HEALTH</span>
      <div className="wrap heroGrid">
        <Reveal>
          <p className="kicker">UNLEASH YOUR POTENTIAL</p>
          <h1>Once you start<br /><em>EXERCISING</em><br />Never Stop</h1>
          <p className="lead">As soon as you start using our advanced training methodologies, you will see how effective and transformative they are. Start your journey to a healthier you today.</p>
          <div className="stats"><div><b>500+</b>MEMBERS</div><div><b>50+</b>TRAINERS</div></div>
        </Reveal>
        <motion.div className="heroArt" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <Img n="hero" alt="Woman leaping, 100% guaranteed" />
        </motion.div>
      </div>
    </section>
  );
}

const facts = [
  ["1 - 1 Trainer", "Personalized training tailored to your goals, with full attention from a certified expert to maximize results."],
  ["Nutrition Plan", "Get a diet plan that adapts to your lifestyle, food preferences, medical conditions, and fitness targets."],
  ["Exclusive Instruments", "Fully equipped with the latest smart technology to deliver precise, high-quality output and results."],
  ["Shower Facility", "Clean, private, and fully equipped showers with hot water and premium amenities for your comfort."],
  ["Personal Locker", "Keep your belongings safe and accessible with our secure personal lockers featuring smart lock access."],
  ["Fitness Community", "A motivating global fitness community with expert trainers, group workouts, and modern facilities."],
];

export function Facilities() {
  return (
    <section className="facilities">
      <Reveal className="title"><small>WHY CHOOSE US</small><h2>Top Facilities</h2><p>Discover a wide range of premium amenities designed to enhance your workout<br />experience and support your fitness goals perfectly.</p></Reveal>
      <div className="wrap grid3">{facts.map(([h, p], i) => (
        <Reveal key={h} delay={(i % 3) * 0.1} className={`step${i % 3}`}>
          <article className="fact"><Img n={`icon${i}`} className="icon" /><h3>{h}</h3><p>{p}</p><Img n={`icon${i}`} className="mark" /></article>
        </Reveal>))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="wrap about" id="about">
      <Reveal className="aboutText">
        <span className="tag">About Company</span>
        <h2>We believe in doing the right thing</h2>
        <p>Foster a supportive and inclusive environment where our team can thrive. We believe in doing the right thing, always.</p>
        <div className="minis">{[["Growth", ThumbsUp, "#ffdf85"], ["Revenue", TrendingUp, "#8cc3a8"]].map(([h, Icon, c]) => (
          <article key={h}><i style={{ background: c }}><Icon size={18} /></i><h3>{h}</h3><p>Our mission’s to drive grow &amp; improve progress.</p></article>))}
        </div>
        <button className="pill">Learn More →</button>
      </Reveal>
      <Reveal className="aboutImg" delay={0.15}><Img n="about" alt="Group fitness class" /></Reveal>
    </section>
  );
}
