import Navbar from "./components/Navbar";
import Hero from "./components/hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Footer from "./components/Footer";
import Projects from "./components/Project";
import { BrowserRouter, Routes, Route, Link, Links } from 'react-router-dom';
import Contact from "./components/Contact";
import Journey from "./components/Journey";
import { FaArrowUp } from 'react-icons/fa';
import {useState,useEffect} from "react";

function ScrollToTop(){
  const [visible,setVisible]=useState(false);
  useEffect(()=>{
    const handleScroll=()=>setVisible(window.scrollY>300);
    window.addEventListener("scroll",handleScroll);
    return ()=>window.removeEventListener('scroll',handleScroll)
  },[])
   return visible ? (
    <button
  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
  aria-label="Scroll to top"
  className="scroll-top fixed bottom-8 left-8 z-50 text-space  "
>
  <FaArrowUp className=""/>
</button>
  ) : null
}

export default function App(){
  return(
   <>
  <BrowserRouter>
   <Navbar/>
      <Routes>
        <Route path="/" element={ 
             <>
        <Hero />
        <About />
        <Skills />
        <Journey/>
      </>
      
      } />
        <Route path="/projects" element={<Projects/>} />
         <Route path="/contact" element={<Contact/>} />
      </Routes>
  <Footer/>
  <ScrollToTop/>
  </BrowserRouter>
 
 

   </>
  )
}