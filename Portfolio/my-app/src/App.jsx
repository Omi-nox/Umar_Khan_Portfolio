import Navbar from "./components/Navbar";
import Hero from "./components/hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Footer from "./components/Footer";
import Projects from "./components/Project";
import { BrowserRouter, Routes, Route, Link, Links } from 'react-router-dom';
import Contact from "./components/Contact";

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
      </>
      
      } />
        <Route path="/projects" element={<Projects/>} />
         <Route path="/contact" element={<Contact/>} />
      </Routes>
  <Footer/>
  </BrowserRouter>
 
 

   </>
  )
}