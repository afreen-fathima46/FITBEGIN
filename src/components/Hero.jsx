
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Activity } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow">UNLEASH YOUR POTENTIAL</span>

          <h1>
            Once you start
            <span className="outline-text">EXERCISING</span>
            Never Stop
          </h1>

          <p className="hero-description">
            Discover the power of fitness. Build your strength,
            improve your lifestyle and become the best version
            of yourself. Your journey starts today.
          </p>

          <a href="#services" className="primary-btn">
            Explore More <ArrowUpRight size={17} />
          </a>

          <div className="hero-stats">
            <div>
              <strong>500+</strong>
              <small>HAPPY MEMBERS</small>
            </div>
            <div>
              <strong>50+</strong>
              <small>EXPERT TRAINERS</small>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="hero-orbit" />

          <div className="hero-image-frame">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&auto=format&fit=crop&q=85"
              alt="Fitness training at gym"
            />
          </div>

          <div className="hero-floating-card">
            <Activity size={22} />
            <div>
              <strong>100%</strong>
              <small>YOUR POTENTIAL</small>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
