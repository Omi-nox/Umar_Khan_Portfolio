

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Anime2 from "./Anime2";



gsap.registerPlugin(ScrollTrigger, useGSAP);
const Journey = () => {
  const sectionRef = useRef(null);
  const pathRef = useRef(null)

  useGSAP(() => {
    const path = pathRef.current;
    const q = gsap.utils.selector(sectionRef);
    if (!path) return;

    const pathLength = path.getTotalLength();

    gsap.from(q(".journey-heading"), {
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out",
      scrollTrigger: {
        trigger: q(".journey-heading")[0],
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });


    gsap.set(path, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
    });

    gsap.to(path, {
      strokeDashoffset: 0,
      ease: "none",

      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%",
        end: "bottom 60%",
        scrub: 1,
      },
    });


    // Get all timeline items
    const items = gsap.utils.toArray(".timeline-item");

    items.forEach((item) => {

      // Find the card inside this timeline item
      const card = item.querySelector(".timeline-card");
      const dot = item.querySelector(".timeline-dot");
      // Decide animation direction
      const fromLeft = item.classList.contains("left");

      gsap.from(card, {
        x: fromLeft ? -60 : 60,
        y: 25,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",

        scrollTrigger: {
          trigger: item,
          start: "top 60%",
          toggleActions: "play none none reverse",
        },
      });


      gsap.fromTo(
        dot,
        {
          scale: 0.7,
          backgroundColor: "#777777",
          boxShadow: "0 0 0px rgba(255,255,255,0)",
        },
        {
          scale: 1.3,
          backgroundColor: "#ffffff",
          boxShadow: "0 0 18px rgba(255,255,255,0.9)",
          duration: 0.7,
          ease: "power2.out",

          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );


    });


  }, { scope: sectionRef });


  return (
    <section
      ref={sectionRef}
      id="journey"
      className="journey-section"
    >

      <div className="journey-container">

        <div className="journey-heading">
          <span>MY JOURNEY</span>
          <h2>Every Step Shapes My Path.</h2>
          <p>
            A continuous journey of learning,
            exploring and building.
          </p>
        </div>

        <div className="timeline">
          {/* curve line   */}
          <svg
            className="timeline-svg"
            viewBox="0 0 100 600"
            preserveAspectRatio="none"
          >
            {/* Background track */}
            <path
              className="timeline-path-bg"
              d="M50 0 C 50 70, 15 90, 70 120 S 5 150, 40 280 S 95 390, 30 450 S 90 530, 60 600 ,S 50 600,80 800"
            />

            {/* Animated progress line */}
            <path
              ref={pathRef}
              className="timeline-path-progress"
              d="M50 0 C 50 70, 15 90, 70 120 S 5 150, 40 280 S 95 390, 30 450 S 90 530, 60 600,S 50 600,80 800"
            />
          </svg>

          <div className="timeline-item left">
            <div className="timeline-dot" />
            <div className="timeline-card">
              <span className="timeline-year">2022</span>
              <h3>The Beginning</h3>
              <p>Started exploring technology and artificial intelligence out of curiosity, building a mindset focused on problem-solving and continuous learning.</p>
            </div>
          </div>

          <div className="timeline-item right">
            <div className="timeline-dot" />
            <div className="timeline-card">
              <span className="timeline-year">2023</span>
              <h3>Programming Foundations</h3>
              <p>Built core programming fundamentals with Python and practiced writing structured logic across data structures and problem-solving exercises.</p>
              <p>Explored core computer science concepts and modern development tooling.</p>
            </div>
          </div>

          <div className="timeline-item left">
            <div className="timeline-dot" />
            <div className="timeline-card">
              <span className="timeline-year">2024</span>
              <h3>Frontend & Web Development</h3>
              <p>Learned modern web development, responsive UI architecture, and interactive frontend patterns through hands-on practice.</p>
              <a href="https://github.com/Omi-nox/Web_dev_excercise" target="_blank" className="underline">View Web Dev Exercises</a>
            </div>
          </div>



          <div className="timeline-item right">
            <div className="timeline-dot" />
            <div className="timeline-card">
              <span className="timeline-year">Mid-2024</span>
              <h3>Backend & APIs</h3>
              <p>Expanded into full-stack development by working with server-side logic, REST APIs, authentication, and database integration</p>
            </div>
          </div>
          <div className="timeline-item left">
            <div className="timeline-dot" />
            <div className="timeline-card">
              <span className="timeline-year">2025</span>
              <h3>Python & Automation Projects</h3>
              <p>Developed practical Python applications, computer vision pipelines, and automation tools using specialized libraries</p>
              <a className="underline" href="https://github.com/Omi-nox/My_PY_Projects" target="_blank">View Python Projects</a>
            </div>
          </div>

          <div className="timeline-item right">
            <div className="timeline-dot" />
            <div className="timeline-card">
              <span className="timeline-year">Present</span>
              <h3>AI Engineering</h3>
              <p>Focused on building machine learning and deep learning systems alongside full-stack web applications that ship real value.</p>
            </div>
          </div>



        </div>
      </div>
    </section>
  );
};

export default Journey;
