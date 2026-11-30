import Anime1 from "./Anime1";
import Anime2 from "./Anime2";
import { useRef,useEffect, useState } from "react";
import { VscTerminal } from "react-icons/vsc";
import { FiArrowRight } from "react-icons/fi";
import Terminal from "./terminal";
import { Link } from "react-router-dom";


import gsap from "gsap";
import {useGSAP} from "@gsap/react";


gsap.registerPlugin(useGSAP);



export default function Hero() {
  const words = ["Welcome to my Portofolio"];
  const languages = ["Python", "Javascript", "SQL", "C++", "REACT"]
  const [wordIndex, setIndex] = useState(0);
  const [charIndex, setChar] = useState(0);
  const [isdelt, setdelete] = useState(false)
  const [display, setdisplay] = useState("")
  const techBadges = [
  { name: "Python", category: "AI / ML", badgeClass: "border-zinc-400/30 bg-zinc-500/15 text-zinc-200", dotClass: "bg-zinc-300" },
  { name: "PyTorch", category: "Deep Learning", badgeClass: "border-zinc-400/30 bg-zinc-500/15 text-zinc-200", dotClass: "bg-zinc-300" },
  { name: "OpenCV / YOLO", category: "Vision", badgeClass: "border-zinc-400/30 bg-zinc-500/15 text-zinc-200", dotClass: "bg-zinc-300" },
  { name: "scikit-learn", category: "modeling", badgeClass: "border-zinc-400/30 bg-zinc-500/15 text-zinc-200", dotClass: "bg-zinc-300" },
  { name: "Tensor flow", category: "modeling", badgeClass: "border-zinc-400/30 bg-zinc-500/15 text-zinc-200", dotClass: "bg-zinc-300" },
  { name: "C++", category: "Core / DSA", badgeClass: "border-zinc-400/30 bg-zinc-500/15 text-zinc-200", dotClass: "bg-zinc-300" },
  { name: "Linux / Bash", category: "OS / CLI", badgeClass: "border-zinc-400/30 bg-zinc-500/15 text-zinc-200", dotClass: "bg-zinc-300" },
];
  const heroRef = useRef(null);
  useEffect(() => {
    const currentWord = words[wordIndex]
    if (!currentWord) return; 
    const typing = setTimeout(() => {
      if (charIndex < currentWord.length) {
        setdisplay(currentWord.slice(0, charIndex + 1));
        setChar(charIndex + 1);
        // console.log(charIndex)
      } else {
        setIndex(wordIndex + 1);
        // console.log(currentWord[wordIndex])
        setChar(0)
        // setdisplay("")
      }
      
      // console.log('good bye typer')

    }, 100);
    return () => clearTimeout(typing)
  }, [wordIndex, display, charIndex

  ])

  // GSAP ANIMATION SETUP

useGSAP(() => {

  const q = gsap.utils.selector(heroRef);

  const tl = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
  });

  // Welcome badge
  tl.from(q(".hero-badge"), {
    y: 20,
    opacity: 0,
    duration: 0.6,
  })

  // Main headings
  .from(q(".hero-title"), {
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
  }, "-=0.3")

  // Description
  .from(q(".hero-description"), {
    y: 20,
    opacity: 0,
    duration: 0.7,
  }, "-=0.4")

  // Technology badges
  .from(q(".hero-tech-item"), {
    y: 25,
    opacity: 0,
    duration: 0.4,
    stagger: 0.15,
  }, "-=0.3")

  // Buttons
  .from(q(".hero-actions"), {
    y: 20,
    opacity: 0,
    duration: 0.6,
  }, "-=0.2")

  // Terminal
  .from(q(".hero-terminal"), {
    x: 35,
    opacity: 0,
    duration: 0.6,
  }, "-=0.5");

}, { scope: heroRef });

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

    <section ref={heroRef} id="home" className="relative min-h-screen bg-[#0a0a0a]/10 flex items-center justify-center px-6 overflow-hidden ">
      {isDesktop && (
  <>
    <Anime1 />
    <Anime2 />
  </>
)}
      <div className="relative z-10 max-w-6xl w-full grid md:grid-cols-2 grid-cols-1 text-sm mt-20  md:gap-10  ">
        <div className="flex flex-col w-full justify-start items-start gap-5 ">
          <div className="hero-badge inline-flex items-center gap-2 border border-soft rounded-xl px-2 py-1 mt-5">
             <VscTerminal className="md:text-xl"/>    
            <span className=" md:text-sm text-sm ">{display}  </span> 
          </div>
          <h1 className="hero-title text-white-main font-medium drop-shadow-sm text-3xl sm:text-4xl md:text-5xl tracking-widest">
            Future AI Eng
          </h1>
          <h1 className="hero-title text-white-main text-3xl sm:text-4xl md:text-5xl  font-medium drop-shadow-sm tracking-widest">
            & MERN DEV
          </h1>
          <p className="hero-description text-silver mt-3 max-w-2xl text-base leading-relaxed">
            Building intelligent AI products and AI integrated web applications that solve real problems.
            From AI Machine learning models to full stack deployments.
          </p>
          <div className="hero-tech flex items-start justify-start  gap-2 flex-wrap">
            {techBadges.map((item)=>(
              <span key={item.name}
              className={`hero-tech-item inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs sm:text-sm font-medium transition-[filter] hover:brightness-200 ${item.badgeClass} `}
              > 
              <span className={`h-2 w-2 rounded-full shrink-0 ${item.dotClass}`} />
                {item.name}
              </span>
            ))

            }
          </div>
            <div className="hero-actions md:flex md:gap-5 gap-3 flex flex-wrap my-5">
                <button
  type="button"
  className="counter group mt-6 w-fit inline-flex items-center gap-2 rounded-lg border border-white/20 bg-zinc-900/90 px-5 py-2.5 text-sm font-medium text-white transition duration-200 hover:border-white/50 hover:bg-white/10"
>
  <Link to={"/projects"} onClick={()=>window.scrollTo({top: 0, behavior: 'smooth'})} >
  <span>Explore Projects</span></Link>
  
  <FiArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-1" />
</button>
 <button
  type="button"
  className="counter1 group mt-6 w-fit inline-flex items-center gap-2 rounded-lg border border-white/20 bg-zinc-900/90 px-5 py-2.5 text-sm font-medium text-white transition duration-200 hover:border-white/50 hover:bg-white/10"
  onClick={()=>(
    window.open("/my-cv.pdf","_blank","noopener noreferrer")
  )}          
>
  <span>Preview Resume</span>
  
  <FiArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-1" />
</button>
            </div>

        </div>
        <div className="hero-terminal p-2 ">
           <Terminal/>  
        </div>
         
      </div>

    </section>



  )
}