import Anime1 from "./Anime1";
import Anime2 from "./Anime2";
import { useEffect, useState } from "react";
import { VscTerminal } from "react-icons/vsc";
import { FiArrowRight } from "react-icons/fi";
import Terminal from "./terminal";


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

  return (

    <section id="home" className="relative min-h-screen bg-[#0a0a0a]/10 flex items-center justify-center px-6 overflow-hidden border">
      <Anime1 />
      <Anime2 />
      <div className="relative z-10 max-w-6xl w-full grid md:grid-cols-2 grid-cols-1 text-sm mt-20  md:gap-10  ">
        <div className="flex flex-col w-full justify-start items-start gap-5 ">
          <div className="inline-flex items-center gap-2 border border-soft rounded-xl px-2 py-1 mt-5">
             <VscTerminal className="md:text-xl"/>    
            <span className=" md:text-sm text-sm ">{display}  </span> 
          </div>
          <h1 className="text-white-main font-medium drop-shadow-sm text-3xl sm:text-4xl md:text-5xl tracking-widest">
            Future AI Eng
          </h1>
          <h1 className="text-white-main text-3xl sm:text-4xl md:text-5xl  font-medium drop-shadow-sm tracking-widest">
            & MERN DEV
          </h1>
          <p className="text-silver mt-3 max-w-2xl text-base leading-relaxed">
            Building intelligent AI products and AI integrated web applications that solve real problems.
            From AI Machine learning models to full stack deployments.
          </p>
          <div className="flex items-start justify-start  gap-2 flex-wrap">
            {techBadges.map((item)=>(
              <span key={item.name}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs sm:text-sm font-medium transition hover:brightness-200 ${item.badgeClass} `}
              > 
              <span className={`h-2 w-2 rounded-full shrink-0 ${item.dotClass}`} />
                {item.name}
              </span>
            ))

            }
          </div>
            <div className="md:flex md:gap-5 gap-3 flex flex-wrap my-9">
                <button
  type="button"
  className="counter group mt-6 w-fit inline-flex items-center gap-2 rounded-lg border border-white/20 bg-zinc-900/90 px-5 py-2.5 text-sm font-medium text-white transition duration-200 hover:border-white/50 hover:bg-white/10"
>
  <span>Explore Projects</span>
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
        <div className="p-2 border">
           <Terminal/>  
        </div>
         
      </div>

    </section>



  )
}