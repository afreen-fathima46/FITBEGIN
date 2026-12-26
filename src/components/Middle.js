"use client";
import { ArrowUpRight, Activity, Users } from "lucide-react";
import { Reveal, Img, Title } from "./ui";

export function Services() {
  return (
    <section className="services" id="services">
      <Title h="Services" p="Train smarter, eat better, and recover faster with our complete range of services." />
      <div className="wrap grid4">{[["Personal Training", "#dff4b0", "#f0ffd2"], ["Assessments", "#bbd6e2", "#cde8f1"], ["Group Fitness Classes", "#dab7f2", "#ecd4fd"], ["Nutrition Coaching", "#ffbebe", "#ffd2d0"]].map(([h, c, ring], i) => (
        <Reveal key={h} delay={i * 0.08}>
          <article className="service" style={{ background: c, "--ring": ring }}>
            <div className="ring"><Img n={`service${i}`} alt={h} /></div>
            <footer><h3>{h}</h3><button aria-label={`Open ${h}`}><ArrowUpRight size={18} /></button></footer>
          </article>
        </Reveal>))}
      </div>
    </section>
  );
}

export function Club() {
  return (
    <section className="wrap club">
      <Reveal className="clubText">
        <span className="tag">Premium Fitness Experience</span>
        <h2>Build your best<br />body at our<br /><em>fitness club</em></h2>
        <p>Discover a space designed to inspire your best self. From cutting-edge equipment to expert coaching, group classes, and recovery zones — we have everything you need to transform.</p>
        <button className="pill">Explore Now →</button>
      </Reveal>
      <Reveal className="collage">
        <svg viewBox="0 0 448 533" aria-hidden><path d="M17 41H270V89H465V525H17Z" fill="none" stroke="#f3a6c8" strokeWidth="2" /></svg>
        {[0, 1, 2, 3].map((i) => <Img key={i} n={`club${i}`} className={`c${i}`} alt="Gym" />)}
        <div className="badge b1"><i><Activity size={18} /></i><span><b>Modern</b>Equipment</span></div>
        <div className="badge b2"><i><Users size={18} /></i><span><b>24/7</b>Expert Support</span></div>
      </Reveal>
    </section>
  );
}

export function Trainers() {
  return (
    <section className="trainers" id="trainers">
      <Title h="Our Trainers" p="Dedicated to helping you achieve your fitness goals with personalized guidance and motivation." />
      <div className="wrap grid2">{[["Alex Carter", "Strength Coach"], ["Iron Zen", "Fitness Coach"], ["FlexFuel", "Cardio Trainer"], ["Andy Joy", "Bodybuilding Coach"]].map(([n, r], i) => (
        <Reveal key={n} delay={(i % 2) * 0.1}>
          <article className="trainer"><Img n={`trainer${i}`} alt={n} /><div><h3>{n}</h3>{r}</div></article>
        </Reveal>))}
      </div>
    </section>
  );
}
