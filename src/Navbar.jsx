import React from "react";
import { FaGithubSquare } from "react-icons/fa";
import { MdAttachEmail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import msr3 from "./assets/projects/logo.jpg"

export const Navbar = () =>{
    return(
        <>
        <div className="navbardiv grid grid-cols-2  pt-5">
            <div className="navbar1 flex justify-start items-center pl-30">
                <img className="w-[100px] h-[100px] rounded-md" src={msr3} alt="personal-brand" />
            </div>
            <div className="navbar2 flex justify-end items-center text-amber-50 pr-30">
                <ul  className="flex justify-center items-center gap-x-8 ">
                    <li ><a href="https://github.com/Dhruvverma21-bit" target="_blank"><FaGithubSquare className="h-[50px] w-[20px]" /></a></li>
                    <li ><a href="mailto:dhruvverma2108@gmail.com" target="_blank"><MdAttachEmail className="h-[50px] w-[20px]" /></a></li>
                    <li ><a href="https://www.linkedin.com/in/dhruv-verma-a311a3261" target="_blank"><FaLinkedin className="h-[50px] w-[20px]"/></a></li>
                   
                </ul>
            </div>
        </div>
        </>
    )
}