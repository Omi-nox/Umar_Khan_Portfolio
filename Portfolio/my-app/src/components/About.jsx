import React from "react";
import Anime2 from "./Anime2";
import Anime1 from "./Anime1"; 
import { useRef } from "react";
import {useState,useEffect} from "react"

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {useGSAP} from "@gsap/react";


gsap.registerPlugin(useGSAP,ScrollTrigger);


const stats = [
  { number: "10+", label: "Projects Built" },
  { number: "3+", label: "Live Deployments" },
  { number: "5+", label: "Languages" },
  { number: "3+", label: "Coding Years Experience" },
];

function About() {
  const aboutRef=useRef(null)


useGSAP(() => {

  const q = gsap.utils.selector(aboutRef);

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: aboutRef.current,
      start: "top 35%",
      toggleActions: "play none none reverse",
    },
    defaults: {
      ease: "power3.out",
    },
  });

  // Profile picture
  tl.from(q(".about-profile"), {
    x: -40,
    opacity: 0,
    scale: 0.95,
    duration: 0.8,
  })

  // About label
  .from(q(".about-label"), {
    y: 15,
    opacity: 0,
    duration: 0.4,
  }, "-=0.4")

  // Heading
  .from(q(".about-heading"), {
    y: 25,
    opacity: 0,
    duration: 0.6,
  }, "-=0.2")

  // Paragraphs
  .from(q(".about-description"), {
    y: 20,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
  }, "-=0.2")

  // Statistics
  .from(q(".about-stat"), {
    y: 20,
    opacity: 0,
    duration: 0.5,
    stagger: 0.12,
  }, "-=0.2");

}, { scope: aboutRef });

const [isDesktop, setIsDesktop] = useState(() =>
  typeof window !== "undefined"
    ? window.matchMedia("(min-width: 768px)").matches
    : false
);

useEffect(() => {
  const mq = window.matchMedia("(min-width: 768px)");
  const onChange = (e) => setIsDesktop(e.matches);

  setIsDesktop(mq.matches);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}, []);

  return (
    <section
      ref={aboutRef}
      id="about"
      className="about-section relative z-10 flex min-h-screen items-center justify-center overflow-hidden bg-[#0a0a0a]/10 px-4 py-16 sm:px-6 sm:py-20 
      "
    >
 {isDesktop && (
  <>
    <Anime1 />
    <Anime2 />
  </>
)}
      
      <div className="z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-8 md:flex-row md:gap-16 lg:gap-24">
        {/* Profile Photo */}
        <div className="about-profile group relative flex shrink-0 flex-col items-center">
          <div className="relative h-44 w-44 rounded-full bg-gradient-to-r from-white/40 via-white/15 to-white/40 p-1 shadow-[0_0_35px_rgba(255,255,255,0.08)] transition-transform duration-300 hover:scale-105 md:h-56 md:w-56 lg:h-64 lg:w-64">
            <div className="h-full w-full overflow-hidden rounded-full bg-[#0a0a0a] p-1">
              <img
                src="/photo.jpg"
                alt="Muhammad Umar Asghar"
                className="h-full w-full rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Bio & Stats */}
        <div className="about-content flex max-w-3xl flex-col gap-3 text-center sm:gap-4 md:text-left">
          <p className="about-label text-xs tracking-widest text-white/60 uppercase sm:text-sm">
            About Me
          </p>

          <h2 className="about-heading text-xl font-bold leading-tight text-white sm:text-2xl md:text-3xl lg:text-4xl">
            Passionate about{" "}
            <span className="text-white/80 ">
              building real systems
            </span>
          </h2>

          <p className="about-description text-sm leading-relaxed text-white/75 sm:text-base">
            I&apos;m Muhammad Umar Asghar, a BS Artificial Intelligence student
            from Islamabad, Pakistan. Self-driven and hands-on—I build AI/ML
            workflows, automation scripts, and full-stack web apps with a focus
            on shipping working software.
          </p>

          <p className="about-description text-sm leading-relaxed text-white/70 sm:text-base">
            My goal is to grow as an AI Engineer and full-stack developer who
            turns ideas into clean, reliable products rather than stopping at
            experiments.
          </p>

          <div className="about-stats mt-2 flex flex-wrap justify-center gap-5 sm:gap-7 md:justify-start">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="about-stat flex flex-col items-center md:items-start"
              >
                <span className="text-xl font-bold text-white sm:text-2xl lg:text-3xl">
                  {stat.number}
                </span>
                <span className="text-xs text-white/60 sm:text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;