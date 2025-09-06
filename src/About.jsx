import React from "react";
import { ABOUT_TEXT } from "./constants";
import about from "./assets/about.jpg"
import {motion} from "framer-motion";
export const About = () =>{
    return(
        <>
        <div className="text-center text-3xl  bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500  bg-clip-text tracking-tight text-transparent pt-20"><h1>About Me </h1></div>
         <div className="aboutdiv grid grid-cols-2 pt-15">

                    <div className="aboutdiv1 grid grid-cols-1  place-items-center pr-35">
                        <motion.img whileInView={{x: 0, opacity: 1}} initial={{opacity: 0, x: -120}} transition={{duration: 0.8}}  className="h-[70%] w-[50%] " src={about}></motion.img>
                    </div>

                    <div className="aboutdiv2 grid grid-row-1  place-items-start pt-9 pr-30">
                        <div>
                            <motion.p whileInView={{x: 0, opacity: 1}} initial={{opacity: 0, x: 120}} transition={{duration: 0.8}}>{ABOUT_TEXT}</motion.p>
                        </div>
                    </div>
        
                    
            </div>
        </>
    )
}