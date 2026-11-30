import { useState } from "react";
import { FaTerminal, FaCode } from "react-icons/fa";
import { VscTerminal } from "react-icons/vsc";
import { BrowserRouter, Routes, Route, Link, Links } from 'react-router-dom'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const link_names = ["Home", "Projects", "Contact"];
  const allowed = ["About", "Skills",]
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/10 backdrop-blur-sm  border-[#1f2937] ">
      <div className="max-w-6xl mx-auto px-2 py-6 flex justify-around items-center gap-2 relative sm:justify-between md:justify-between">

        {/* Logo */}
        <span className="flex text-xl md:text-2xl font-bold text-[#D8D8D8] flex-shrink-0 gap-5">
          {/* <FaTerminal /> */}
          <FaCode className="animate-pulse text-2xl md:text-3xl" />
          <span className="text-[#D8D8D8]">Omi-Nox</span>
          {/* <VscTerminal /> */}
        </span>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8 text-[#D8D8D8] text-sm ">
          {link_names
            .map((name, index) => {
              const slug = name.toLowerCase().replace(/\s+/g, "-");
              return (
                <li key={index} >
                  {name === "Home" ? (
                    <Link to="/">{<span
                      href={`#${slug}`}
                      className="underline transition-colors duration-300 hover:text-white"
                      onClick={()=>window.scrollTo({top: 0, behavior: 'smooth'})}
                    >
                      {name}
                    </span>}</Link>
                  ) : (
                    <Link to={`/${name.replace(/\s+/g, '-').toLowerCase()}`}>
                      {<span
                        href={`#${slug}`}
                        className="underline transition-colors duration-300 hover:text-white"
                        onClick={()=>window.scrollTo({top: 0, behavior: 'smooth'})}
                      >
                        {name}
                      </span>}
                    </Link>
                  )}
                </li>
              );
            })}

          {allowed
            .map((name) => {
              const slug = name.toLowerCase().replace(/\s+/g, "-");
              return (
                <li key={name}>
                  <a
                    href={`#${slug}`}
                    className="nav transition-colors duration-300 hover:text-white"
                  >
                    {name}
                  </a>
                </li>
              );
            })}
        </ul>

        {/* Hamburger Button - ab fixed nahi, normal flow mein hai */}
        <button
          className="md:hidden text-[#f1f5f9] w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#1f2937] transition-all duration-200"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="w-6 h-6 flex items-center justify-center text-center text-xl">
            {isOpen ? "✕" : "☰"}
          </span>
        </button>
      </div>

      {/* Mobile Menu - hamesha render hoga, sirf classes change hongi smooth transition ke liye */}
      <div
        className={`
          md:hidden overflow-hidden transition-all duration-300 ease-in-out
          ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
          bg-card backdrop-blur-sm  px-6
        `}
      >
        <div className="py-4 flex flex-col gap-4">
          {
            link_names.map((name,index)=>{
             const slug = name.toLowerCase().replace(/\s+/g, "-");
             return(
              <div key={index}>
                 {name === "Home" ? (
                    <Link to="/">{<span
                      href={`#${slug}`}
                      className="underline transition-colors duration-300 hover:text-white"
                      onClick={()=>window.scrollTo({top: 0, behavior: 'smooth'})}
                    >
                      {name}
                    </span>}</Link>
                  ) : (
                    <Link to={`/${name.replace(/\s+/g, '-').toLowerCase()}`}>
                      {<span
                        href={`#${slug}`}
                        className="underline transition-colors duration-300 hover:text-white"
                        onClick={()=>window.scrollTo({top: 0, behavior: 'smooth'})}
                      >
                        {name}
                      </span>}
                    </Link>
                  )}
                 
              </div>
             )
            })
          }
          {allowed
            .map((name) => {
              const slug = name.toLowerCase().replace(/\s+/g, "-");
              return (
                <li key={name} className="list-none">
                  <a
                    href={`#${slug}`}
                    className="nav transition-colors duration-300 hover:text-white"
                  >
                    {name}
                  </a>
                </li>
              );
            })}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;