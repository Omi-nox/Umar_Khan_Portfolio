import {
  FaPython,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaHtml5,
  FaStar,
  FaBrain,
  FaGlobe,
  FaTerminal,
} from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiJavascript } from "react-icons/si";
import Anime1 from "./Anime1";
import Anime2 from "./Anime2";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const services = [
  {
    icon: <FaBrain className="text-3xl text-white/85" />,
    title: "AI & Machine Learning",
    desc: "Building ML models, computer vision pipelines, and AI-powered applications that solve practical problems.",
  },
  {
    icon: <FaGlobe className="text-3xl text-white/85" />,
    title: "MERN Stack Dev",
    desc: "Building responsive React frontends, Node.js/Express APIs, and database-backed web apps.",
  },
  {
    icon: <FaTerminal className="text-3xl text-white/85" />,
    title: "Python Automation",
    desc: "Writing clean scripts, data processing workflows, and practical automation tools in Python.",
  },
];

const skills = [
  { icon: <FaReact className="text-3xl text-cyan-300" />, name: "React", rating: 4 },
  { icon: <FaPython className="text-3xl text-yellow-300" />, name: "Python", rating: 5 },
  { icon: <SiJavascript className="text-3xl text-yellow-200" />, name: "JavaScript", rating: 4 },
  { icon: <FaNodeJs className="text-3xl text-emerald-400" />, name: "Node.js", rating: 4 },
  { icon: <SiTailwindcss className="text-3xl text-cyan-200" />, name: "Tailwind CSS", rating: 5 },
  { icon: <SiMongodb className="text-3xl text-emerald-500" />, name: "MongoDB", rating: 3 },
  { icon: <FaGitAlt className="text-3xl text-orange-400" />, name: "Git", rating: 4 },
  { icon: <FaHtml5 className="text-3xl text-orange-300" />, name: "HTML5", rating: 5 },
];

function Skills() {
const skillsRef = useRef(null);

useGSAP(() => {
  const q = gsap.utils.selector(skillsRef);

  gsap.from(q(".skills-heading"), {
    y: 30,
    opacity: 0,
    duration: 0.6,
    ease: "power3.out",
    scrollTrigger: {
      trigger: q(".skills-heading")[0],
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  });

  gsap.from(q(".service-card"), {
    y: 40,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
    ease: "power3.out",
    scrollTrigger: {
      trigger: q(".services-grid")[0],
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  });

  gsap.from(q(".skill-card"), {
    y: 30,
    opacity: 0,
    scale: 0.95,
    duration: 0.45,
    stagger: 0.06,
    ease: "power3.out",
    scrollTrigger: {
      trigger: q(".skills-grid")[0],
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  });
}, { scope: skillsRef });
  return (
    <section
    ref={skillsRef}
      id="skills"
      className="relative z-10 flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]/50 px-6 py-20"
    >
   <Anime1/>     <Anime2/>
   

      <div className="z-10 flex w-full max-w-6xl flex-col gap-14">
        {/* Header */}
        <div className="skills-heading text-center">
          <p className="mb-2 text-xs tracking-widest text-white/55 uppercase sm:text-sm">
            What I Know
          </p>
          <h2 className=" text-3xl font-bold text-white sm:text-4xl">
            Skills &amp; <span className="text-white/75">Expertise</span>
          </h2>
        </div>

        {/* Core Focus / Services */}
        <div className="services-grid grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="service-card flex flex-col gap-3 rounded-xl border border-white/10 bg-[#0c0c0c]/85 p-6 transition-[border-color,box-shadow] duration-300 hover:border-white/30 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]"
            >
              {service.icon}
              <h3 className="text-base font-bold text-white md:text-lg">
                {service.title}
              </h3>
              <p className="text-xs leading-relaxed text-white/65 md:text-sm">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Skill Badges */}
        <div className="skills-grid grid grid-cols-2 gap-4 md:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="skill-card flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-[#0c0c0c]/85 p-5 transition-[border-color,box-shadow] duration-300 hover:border-white/30 hover:shadow-[0_0_24px_rgba(255,255,255,0.04)]"
            >
              {skill.icon}
              <span className="text-sm font-medium text-white">
                {skill.name}
              </span>

              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`text-xs md:text-sm ${
                      i < skill.rating ? "text-white" : "text-white/20"
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;