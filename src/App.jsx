import React from "react";
import {Navbar} from "./Navbar"
import { Hero } from "./Hero";
import "./App.css"
import { About } from "./About";
import { Technologies } from "./Technologies";
import { Experience } from "./Experience.jsx";
import { Projects } from "./Projects.jsx";
import { Contactform } from "./Contactform.jsx";

 const App = () =>{

  return(
    <>
    <div className="min-h-screen overflow-x-hidden text-neutral-300" >
    <Navbar/>
    <Hero/>
    <About/>
    <Technologies/>
    <Experience/>
    <Projects/>
    <Contactform/>
    </div>
    
    </>
  )
}

export default App;