import React from "react";
import { FaReact } from "react-icons/fa6";
import { IoLogoJavascript } from "react-icons/io5";
import { RiTailwindCssFill } from "react-icons/ri";
import { DiMongodb } from "react-icons/di";
import { TiHtml5 } from "react-icons/ti";
import { SiCss3 } from "react-icons/si";
import { FaBootstrap } from "react-icons/fa";
import { GrMysql } from "react-icons/gr";
import { FaNodeJs } from "react-icons/fa";
import { SiExpress } from "react-icons/si";
import {animate, easeInOut, motion} from "framer-motion";



export const Technologies = () =>{
    const iconvariants = (duration) =>({
        initial : {y: 0}, animate:{y: [0,-10, 0], transition: {duration: duration, ease: "easeInOut", repeat: Infinity},}
    })
    return(
        <>
        <div className="text-center text-3xl bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500 bg-clip-text tracking-tight text-transparent pt-10">
            <h1>Technologies</h1>
        </div>
        <motion.div whileInView={{opacity: 1, x: 0}} initial={{opacity:0 ,x: -250}} transition={{duration: 1.5}} className="technodiv grid grid-row-2 justify-items-center content-center pt-20 gap-y-30 ">
            <div className="technodiv1 flex flex-row justify-center items-center gap-20 ">
                <motion.p variants={iconvariants(3)} initial="initial" animate="animate"><FaReact className="w-[70px] h-[70px] text-blue-500 border-2 border-solid rounded-md border-gray-500 p-2"/></motion.p>
                <motion.p variants={iconvariants(5)} initial="initial" animate="animate"><IoLogoJavascript className="w-[70px] h-[70px] text-yellow-400 border-2 border-solid rounded-md border-gray-500 p-2"/></motion.p>
                <motion.p variants={iconvariants(5.5)} initial="initial" animate="animate"><RiTailwindCssFill className="w-[70px] h-[70px] text-blue-700 border-2 border-solid rounded-md border-gray-500 p-2"/></motion.p>
                <motion.p variants={iconvariants(4)} initial="initial" animate="animate"><SiCss3 className="w-[70px] h-[70px] text-blue-500 border-2 border-solid rounded-md border-gray-500 p-2"/></motion.p>
                <motion.p variants={iconvariants(2)} initial="initial" animate="animate"><FaBootstrap className="w-[70px] h-[70px] text-blue-600 border-2 border-solid rounded-md border-gray-500 p-2"/></motion.p>
            </div>

            <div className="technodiv2 flex flex-row justify-center items-center gap-20">
                <motion.p variants={iconvariants(2)} initial="initial" animate="animate"><TiHtml5 className="w-[70px] h-[70px] text-red-400 border-2 border-solid rounded-md border-gray-500 p-2" /></motion.p>
                <motion.p variants={iconvariants(5)} initial="initial" animate="animate"><FaNodeJs className="w-[70px] h-[70px] text-green-500 border-2 border-solid rounded-md border-gray-500 p-2"/></motion.p>
                <motion.p variants={iconvariants(3)} initial="initial" animate="animate"><DiMongodb className="w-[70px] h-[70px] text-green-600 border-2 border-solid rounded-md border-gray-500 p-2"/></motion.p>
                <motion.p variants={iconvariants(6)} initial="initial" animate="animate"><SiExpress className="w-[70px] h-[70px] text-yellow-400 border-2 border-solid rounded-md border-gray-500 p-2"/></motion.p>
                <motion.p variants={iconvariants(4)} initial="initial" animate="animate"><GrMysql className="w-[70px] h-[70px] text-blue-400 border-2 border-solid rounded-md border-gray-500 p-2"/></motion.p>
                
            </div>

        </motion.div>
        </>
    )

}