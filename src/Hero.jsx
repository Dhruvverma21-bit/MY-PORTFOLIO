import React from "react"
import { HERO_CONTENT } from "./constants"
import sibtain_raza from "./assets/dhruv.jpg"
import {motion} from "framer-motion";
export const Hero = () =>{
    const container = (delay) =>({
        hidden : {x: -150, opacity: 0},
        visible: {x: 0, opacity: 1, transition : {duration : 0.5, delay: delay},}
    });
    return(
        <>
        <div className="herodiv grid grid-cols-2 pt-15">
            <div className="herodiv1 grid grid-row-3 pl-35 ">
                <div>
                    <motion.h1 variants={container(0)} initial="hidden" animate="visible" className="text-5xl bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500  bg-clip-text tracking-tight text-transparent"><b>DHRUV VERMA</b></motion.h1>
                </div>
                <div>
                    <motion.h1 variants={container(0.5)} initial="hidden" animate="visible" className="text-3xl bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500 bg-clip-text tracking-tight text-transparent">Full Stack Developer , Software Engineer</motion.h1>
                </div>
                <div>
                    <motion.p variants={container(1)} initial="hidden" animate="visible">{HERO_CONTENT}</motion.p>
                </div>
            </div>

            <div className="herodiv2 grid grid-cols-1 pl-45 place-items-center">
                <motion.img  initial={{x:100, opacity: 0}} animate={{x: 0, opacity: 1.2}} transition={{duration: 1.2, delay: 0.5}}  className="h-[80%] w-[60%] " src={sibtain_raza}></motion.img>
            </div>
        </div>
        </>
    )
}