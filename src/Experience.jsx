import React from "react";
import { EXPERIENCES } from "./constants";
import {motion} from "framer-motion";
export const Experience = () =>{
    return(
        <>
        <div>
            <div className="text-center pt-25"><h1 className="text-3xl  bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500 bg-clip-text tracking-tight text-transparent">Experiences</h1></div>
            <div className="pt-20 space-y-16">
                
                    {EXPERIENCES.map((currexp, index)=>{
                        return(
                            <div key={index} className="expdiv grid grid-cols-2 gap-y-10">
                                <div className="expdiv2 text-center ">
                                    <motion.p whileInView={{opacity: 1, x: 0}} initial={{opacity:0, x: -150}} transition={{duration: 1}}>{currexp.year}</motion.p>
                                </div>

                                <motion.div whileInView={{opacity: 1, x: 0}} initial={{opacity:0, x: 150}} transition={{duration: 1}} className="expdiv1 grid grid-row-3 gap-4 place-items-start pr-30 ">
                                    <div className="flex flex-row   gap-x-4">
                                    <h1>{currexp.role}</h1>
                                    <h1>{currexp.company}</h1>
                                    </div>
                                    
                                    <div>
                                        <p>{currexp.description}</p>
                                    </div>

                                    <div className="flex flex-row gap-x-4">
                                        {currexp.technologies.map((currtech, index)=>{
                                            return(
                                                <div key={index} >
                                                    <h1 className="text-purple-500 border-1 bg-gray-800 rounded-sm border-gray-800 p-1 border-solid">{currtech}</h1>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </motion.div>

                            </div>
                        )

                    })}
                

                <div>

                </div>
            </div>
        </div>
        </>
    )
}