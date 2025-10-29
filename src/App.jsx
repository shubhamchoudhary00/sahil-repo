import { useEffect } from "react";
import Header from "./sections/header";
import Hero from "./sections/hero";
import AOS from "aos";
import 'aos/dist/aos.css'
import Skills from "./sections/skills";
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import Projects from "./sections/Projects";
import Experiences from "./sections/Experiences";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function App() {

    useEffect(()=>{
      AOS.init({
        duration:1500,
        once:true
      })
    })

  return (
    <main className="w-screen">
      {/* Gradient image */}
      <img src="/images/gradient.png" className="absolute object-cover top-0 right-0 opacity-60 -z-10" />

      {/* Blur effect */}
      <div className="h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg] -z-10"></div>

      {/* Header */}
      <Header />

      {/* Add section IDs for smooth scrolling */}
      <section id="about">
        <Hero />
      </section>

      <section id="skills">
        <Skills />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="experience">
        <Experiences />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <Footer />
    </main>
  )
}