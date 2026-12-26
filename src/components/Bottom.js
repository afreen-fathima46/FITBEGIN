"use client";
import { ArrowRight } from "lucide-react";
import { Reveal, Img, Title } from "./ui";

const quotes = [
  ["Celia Almeda", "Corporate Professional", "#ffc0c0", "Joining this gym has been the best decision for my health. The trainers are incredibly supportive, and the group classes keep me motivated every day!"],
  ["Caleb Hart", "Fitness Enthusiast", "#ffdda8", "The strength and conditioning program here has taken my performance to the next level. I've gained muscle, endurance, and confidence!"],
  ["Harper Quinn", "Homemaker", "#b2eacb", "I love how clean and safe the facility is. The yoga and Zumba classes are perfect for my routine — fun, energizing, and beginner-friendly."],
];

export function Testimonials() {
  return (
    <section className="testimonials">
      <Title h="Testimonial" p="See what our customers have to say about their experience working with us." />
      <div className="quotes">{quotes.map(([n, r, c, q], i) => (
        <Reveal key={n} delay={i * 0.1}>
          <figure style={{ background: c }}><Img n={`avatar${i}`} alt={n} /><blockquote>" {q} "</blockquote><div className="stars" aria-label="5 stars">★★★★★</div><figcaption><b>{n}</b>{r}</figcaption></figure>
        </Reveal>))}
      </div>
    </section>
  );
}

export function Blog() {
  return (
    <section className="wrap blog" id="blog">
      <header><h2>BLOG</h2><button className="pill">Read Our Blog →</button></header>
      <Reveal className="post main">
        <Img n="blog-main" alt="Two women training" />
        <div className="notch"><p>Category. <small>GYM&nbsp; | &nbsp;22 Feb</small></p><h3>BEST FULL-BODY<br />HOME GYM MACHINES!</h3></div>
      </Reveal>
      <div className="grid2 posts">
        <Reveal className="post green">
          <h3>READY, SET, GO!<br />HOW TO START<br />RUNNING TO<br />STAY FIT</h3>
          <p>Walking Is Recognized As A Safe And Effective Mode Of Exercise When The Goal Is To Improve Fitness, Health, Or Both. Something As Simple As A Daily Brisk Walk Can Help Someone ...</p>
          {[0, 1].map((i) => <a key={i} href="#blog">HOW TO READ GOLF GREEN GRAIN LIKE A PRO <ArrowRight size={16} /></a>)}
        </Reveal>
        <Reveal className="post blue"><h3>OVERCOMING LAZINESS IN SPORTS</h3><Img n="blog-runner" alt="Woman running" /></Reveal>
        <Reveal className="post photo"><Img n="blog-pilates" alt="Core exercise" /><h3>ATHLETIC TRAINING IS FTAN HARD STYLES OF TRAINING</h3></Reveal>
        <Reveal className="post purple">
          <ul>{["Medical Knowledge", "Bodybuilding", "Reggie Food", "Sickness", "Life Style", "Diet", "Diseases", "Healthy Food"].map((t) => <li key={t}>{t}</li>)}</ul>
          <a href="#blog">View All Categories <i><ArrowRight size={16} /></i></a>
        </Reveal>
      </div>
    </section>
  );
}

const Col = ({ h, items }) => <div><h4>{h}</h4>{items.map((t) => <a key={t} href="#home">{t}</a>)}</div>;

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap footGrid">
        <div>
          <b className="logo">FITBEGIN</b>
          <p>Curated journeys, cinematic cars, concierge drivers—engineered for bold, confident explorers.</p>
          <div className="status"><small>LIVE FLEET STATUS</small><em>48 cities</em><b>active now</b></div>
          <div className="social">{["IG", "in", "Bē"].map((s) => <a key={s} href="#home">{s}</a>)}</div>
        </div>
        <Col h="EXPLORE" items={["Fleet Gallery", "Signature Routes", "Concierge", "Sustainability"]} />
        <Col h="COMPANY" items={["About Us", "Press & Awards", "Privacy Policy", "Term & Condition"]} />
        <div>
          <h4>SIGNAL ALERTS</h4>
          <p>Drop your email for crew-only dropoffs, prototype reveals, and midnight road calls.</p>
          <form onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="you@email.com" aria-label="Email" /><button>Notify</button></form>
          <small>No spam. Just bespoke invites and route whispers.</small>
        </div>
      </div>
      <div className="wrap legal"><span>© 2026 FitBegin. Crafted for motion over stasis.</span><span>Need a bespoke route? <b>Request a curator call</b></span></div>
    </footer>
  );
}
