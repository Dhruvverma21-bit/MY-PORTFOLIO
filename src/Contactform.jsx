import React from "react";
import{motion} from "framer-motion"

import "./App.css";
import {useState} from "react";
import { CONTACT } from "./constants";

export const Contactform = () =>{
    
    const[user,setuser] = useState({name: "", email: "", message : ""});

    const handleinputchange = (e) =>{
        const {name, value} = e.target
        setuser((prev)=>({
            ...prev , [name] : value
        }));
    };

    // const handlesubmit = () =>{
        
    //     setuser({name: "", email: "", message : ""});
    // }
    return(
        <>
        <div className="flex flex-row justify-center align-middle pb-20 pt-20">
        <motion.div whileInView={{opacity: 1, y: 0}} initial={{opacity:0, y: -150}} transition={{duration: 1}}  className=" w-[60%]   bg-[#0d1b2a] text-white border border-indigo-500 shadow-[0_0_15px_rgba(99,102,238,0.6)] rounded-lg p-6  ">
        <div className="flex flex-row justify-center align-middle pt-10">
            <h1 className="text-3xl"><b>Contact Me!</b></h1>
        </div>
        <form action="https://script.google.com/macros/s/AKfycbxATSlmw_jcURS2uD0WO0JA5xI7dFaysXCMK1KXS3xyBhd93tMz-d7YdaI25emMoT2v-A/exec" method="POST" className="grid grid-rows-3 justify-items-center pt-15 pb-10 gap-y-6" >

        <input type="hidden" name="_next" value="" />
        <input type="hidden" name="_captcha" value="false" />

            <label htmlFor="firstName">
                <b className="pr-73 text-2xl"> Name</b>
            </label>
            <input  className="nameinput h-[40px] w-[40%] border-2 rounded-sm border-solid " type="text" name="name" value={user.name} placeholder="Enter your name" required autoComplete="off" onChange={handleinputchange} />


            <label htmlFor="email">
                <b className="pr-73 text-2xl">Email</b>
            </label>
            <input className="emailinput h-[40px] w-[40%] border-2 rounded-sm border-solid " type="email" name="email" value={user.email} placeholder="Enter your email" required autoComplete="off" onChange={handleinputchange} />
        

            <label htmlFor="message">
                <b className="pr-64 text-2xl">Message</b>
            </label>
            <textarea className="messageinput h-[100px] w-[40%] border-2 rounded-sm border-solid "  type="text" name="message" value={user.message} placeholder="What do you want to say?" required autoComplete="off" onChange={handleinputchange} />

            <button className="btnsend h-[30px] w-[90px] border-2 rounded-sm border-solid mt-10"  type="submit">Send</button>

        </form>

        <div className="flex flex-col place-items-center pt-10 pb-8 gap-y-3">
        <p>{CONTACT.address}</p>
        <h1><b>{CONTACT.phoneNo}</b></h1>
        <a className="underline" href="mailto:dhruvverma2108@gmail.com" target="_blank"><h1>{CONTACT.email}</h1></a>
        </div>



        </motion.div>
        </div>
        </>
    )
}