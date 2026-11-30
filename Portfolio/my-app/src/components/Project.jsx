
import { useRef } from "react";
import { Link } from "react-router-dom";

import { FaBookOpen } from "react-icons/fa";

import {
  FaGithub,
  FaExternalLinkAlt,
  FaArrowLeft,
} from "react-icons/fa";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const featuredProject = {
  title: "End-to-End AI Diabetes Prediction Pipeline",
  category: "MACHINE LEARNING",
  desc: "Built an end-to-end machine learning pipeline using Random Forest Classifier and GridSearchCV to predict diabetes risk. Implemented feature scaling and a structured workflow for model training and evaluation.",
  tech: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Joblib"],
  live: "https://www.kaggle.com/code/umarkhn/notebookde7dd0ce4d",
  code: "https://github.com/Omi-nox/Ai_Learning_Jour/tree/main/Phase2_Machine_Learning/Diabetes_Prediction_System",
  image: "/db.jpg",
};

const projects = [
  {
    title: "MD Studio",
    category: "WEB DEVELOPMENT",
    desc: "A fast and responsive Markdown editor with a split-screen live preview, built using React and modern web technologies.",
    tech: ["React", "Marked", "DOMPurify"],
    live: "https://md-parser-studio.vercel.app/",
    code: "https://github.com/Omi-nox/MD_Parser_project",
    image: "/l12.png",
  },
  {
    title: "ML Rep Counter",
    category: "COMPUTER VISION",
    desc: "A computer vision-based workout repetition counter that uses MediaPipe pose landmarks to detect and track body movements.",
    tech: ["Python", "OpenCV", "MediaPipe"],
    live: "https://github.com/Omi-nox/My_PY_Projects/tree/main/Intermediate_Advance/Object_detection_CV_projects/Project15_Rep_Counter",
    code: "https://github.com/Omi-nox/My_PY_Projects/tree/main/Intermediate_Advance/Object_detection_CV_projects/Project15_Rep_Counter",
    liveLabel: "View Project",
    image: "/f1.png",
  },
  {
    title: "Omi Portfolio",
    category: "FULL-STACK DEVELOPMENT",
    desc: "My earlier personal portfolio featuring a MongoDB backend, contact form, and live likes system. Deployed on Vercel.",
    tech: ["HTML5", "CSS3", "Node.js", "MongoDB"],
    live: "https://omi-portfolio-lake.vercel.app/",
    code: "https://github.com/Omi-nox/Web_dev_excercise/tree/main/P1_html_css/L1-basics/mini_project1",
    image: "/l8.jpg",
  },
];

function Projects() {
  const projectsRef = useRef(null);

  useGSAP(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const q = gsap.utils.selector(projectsRef);

    const tl = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    tl.from(q(".projects-heading"), {
      y: 30,
      opacity: 0,
      duration: 0.6,
    })
      .from(
        q(".featured-image"),
        {
          scale: 0.92,
          opacity: 0,
          duration: 0.7,
        },
        "-=0.25"
      )
      .from(
        q(".featured-content"),
        {
          x: 35,
          opacity: 0,
          duration: 0.6,
        },
        "-=0.45"
      );

    gsap.from(q(".project-card"), {
      y: 35,
      opacity: 0,
      duration: 0.55,
      stagger: 0.12,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: q(".projects-grid")[0],
        start: "top 85%",
        once: true,
      },
    });
  }, { scope: projectsRef });

  return (
    <section
      ref={projectsRef}
      id="projects"
      className="relative z-10 flex min-h-screen flex-col items-center overflow-hidden bg-[#080808]/10 px-4 py-20 sm:px-6 lg:py-24"
    >
      <div className="z-10 mx-auto flex w-full max-w-6xl flex-col gap-12 sm:gap-16">

        {/* Back Navigation */}
        <Link
          to="/"
          className="group mt-2 inline-flex w-fit items-center gap-2 text-sm text-white/55 transition-colors duration-300 hover:text-white"
        >
          <FaArrowLeft className="transition-transform duration-300 group-hover:-translate-x-1" />
          <span className="underline ">Back to Home</span>
        </Link>

        {/* Section Heading */}
        <div className="projects-heading flex flex-col items-center gap-3 text-center">
          <p className="text-xs tracking-[0.3em] text-white/50 uppercase sm:text-sm">
            What I Built
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Selected{" "}
            <span className="text-white/55">
              Projects
            </span>
          </h2>

          <p className="max-w-xl text-sm leading-relaxed text-white/55 sm:text-base">
            A collection of experiments, applications, and systems
            built through learning and hands-on development.
          </p>
        </div>

        {/* Featured Project */}
        <div className="flex flex-col gap-5">

          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-white/50"></span>
            <p className="text-xs tracking-[0.25em] text-white/55 uppercase">
              Featured Project
            </p>
          </div>

          <div className="group grid overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0c]/75 transition-colors duration-500 hover:border-white/25 lg:grid-cols-2">

            {/* Featured Image */}
            <div className="featured-image relative min-h-64 overflow-hidden bg-[#111111] sm:min-h-80 lg:min-h-[440px]">
              <img
                src={featuredProject.image}
                alt={featuredProject.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              {/* Image Overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/[0.03]"></div>

              {/* Category Label */}
              <div className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/65 px-4 py-2 backdrop-blur-md">
                <span className="text-[10px] tracking-widest text-white/85 sm:text-xs">
                  MACHINE LEARNING
                </span>
              </div>
            </div>

            {/* Featured Details */}
            <div className="featured-content flex flex-col justify-center gap-5 p-6 sm:p-8 lg:p-10">

              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                <span className="text-xs tracking-[0.2em] text-white/50 uppercase">
                  Featured Work
                </span>
              </div>

              <h3 className="text-2xl leading-tight font-bold text-white sm:text-3xl">
                {featuredProject.title}
              </h3>

              <p className="text-sm leading-7 text-white/60 sm:text-base">
                {featuredProject.desc}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {featuredProject.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/75 transition-colors duration-300 hover:border-white/35 hover:text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="mt-2 flex flex-wrap items-center gap-5 border-t border-white/10 pt-5">

                <a
                  href={featuredProject.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
                >
                  <FaGithub className="text-lg" />
                  Source Code
                  <FaExternalLinkAlt className="text-[10px] opacity-50 transition-transform group-hover/link:-translate-y-0.5" />
                </a>

                <a
                  href={featuredProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
                >
                  {  <FaBookOpen />  }   
                  {/* <FaExternalLinkAlt className="text-xs" /> */}
                  Kaggle Notebook
                  <span className="transition-transform group-hover/link:translatx-1">
                      <FaExternalLinkAlt className="text-[10px] opacity-50 transition-transform group-hover/link:-translate-y-0.5" />
                  </span>
                </a>

              </div>
            </div>
          </div>
        </div>

        {/* More Projects */}
        <div className="flex flex-col gap-6 ">

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-white/50"></span>
              <p className="text-xs tracking-[0.25em] text-white/55 uppercase">
                More Projects
              </p>
            </div>

            <span className="text-xs text-white/35">
              {projects.length} Projects
            </span>
          </div>

          {/* Project Grid */}
          <div className="projects-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {projects.map((project) => (
              <div
                key={project.title}
                className="project-card group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0c0c0c]/70 transition-[border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-white/30 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]"
              >

                {/* Project Image */}
                <div className="relative h-48 overflow-hidden bg-[#141414] sm:h-44">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

                  <div className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 backdrop-blur-md">
                    <span className="text-[9px] tracking-widest text-white/80">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Information */}
                <div className="flex flex-1 flex-col gap-4 p-5">

                  <h3 className="text-lg font-bold text-white transition-colors duration-300 group-hover:text-white/80">
                    {project.title}
                  </h3>

                  <p className="flex-1 text-xs leading-relaxed text-white/60 sm:text-sm">
                    {project.desc}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] text-white/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-white/10 pt-4">

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-medium text-white/75 transition-colors hover:text-white"
                    >
                      <FaExternalLinkAlt className="text-[10px]" />
                      {project.liveLabel || "Live Demo"}
                    </a>

                    {project.live !== project.code && (
                      <a
                        href={project.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-medium text-white/75 transition-colors hover:text-white"
                      >
                        <FaGithub className="text-sm" />
                        Source Code
                      </a>
                    )}

                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* Bottom Note */}
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-xs tracking-wide text-white/35">
            More projects and experiments coming soon. Stay Tuned......
          </p>
        </div>

      </div>
    </section>
  );
}

export default Projects;
