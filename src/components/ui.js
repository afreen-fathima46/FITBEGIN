"use client";
import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, ...p }) => (
  <motion.div {...p} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay }}>{children}</motion.div>
);
export const Img = ({ n, alt = "", ...p }) => <img src={`/images/${n}.webp`} alt={alt} {...p} />;
export const Title = ({ h, p }) => <Reveal className="title"><h2>{h}</h2><p>{p}</p></Reveal>;
