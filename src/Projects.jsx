import React from "react";
import { PROJECTS } from "./constants";
import{motion} from "framer-motion"
export const Projects = () =>{
    return(
        <>
         <div>
                    <div className="text-center pt-25"><h1 className="text-3xl  bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500 bg-clip-text tracking-tight text-transparent">Projects</h1></div>
                    <div className="pt-20 space-y-40">
                        
                            {PROJECTS.map((currpro, index)=>{
                                return(
                                    <div key={index} className="projectdiv grid grid-cols-2 ">
                                        <div className="flex flex-col justify-items-center place-items-center ">
                                            <motion.img whileInView={{opacity: 1, x: 0}} initial={{opacity:0, x: -150}} transition={{duration: 1}} className="h-[70%] w-[40%]" src={currpro.image}></motion.img>
                                            <motion.div  whileInView={{opacity: 1, x: 0}} initial={{opacity:0, x: -150}} transition={{duration: 1}} className="flex flex-row justify-center gap-x-10 pt-6">
                                            <button className="text-purple-500 border-1 bg-gray-800 cursor-pointer underline rounded-sm border-gray-800 p-1 border-solid"><a target="_blank"  href={currpro.live}>LIVE</a></button>
                                            <button className="text-purple-500 border-1 bg-gray-800 cursor-pointer underline rounded-sm border-gray-800 p-1 border-solid"><a target="_blank" href={currpro.code}>CODE</a></button>
                                            </motion.div>
                                        </div>
        
                                        <motion.div whileInView={{opacity: 1, x: 0}} initial={{opacity:0, x: 150}} transition={{duration: 1}} className="projectdiv2 flex flex-col justify-items-center items-start gap-y-8   pr-30 ">
                                            <div className="flex flex-row ">
                                            <h1>{currpro.title}</h1>
                                            </div>
                                            
                                            <div>
                                                <p>{currpro.description}</p>
                                            </div>
        
                                            <div className="flex flex-row gap-x-4">
                                                {currpro.technologies.map((currtech, index)=>{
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