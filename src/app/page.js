"use client";
import { MotionConfig } from "framer-motion";
import { Navbar, Hero, Facilities, About } from "../components/Top";
import { Services, Club, Trainers } from "../components/Middle";
import { Testimonials, Blog, Footer } from "../components/Bottom";

export default function Page() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main><Hero /><Facilities /><About /><Services /><Club /><Trainers /><Testimonials /><Blog /></main>
      <Footer />
    </MotionConfig>
  );
}
