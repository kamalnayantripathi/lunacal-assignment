"use client";

import { useState } from "react";

export default function TopWidget() {

    const [activeButton, setActiveButton] = useState<String>("About Me")
    console.log(activeButton)

  return (
    <>

          <div className="relative w-[541px] h-[240px] bg-[#373d44] font-jakarta flex flex-col items-center rounded-xl shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]">
            <img 
                className="absolute left-2 top-5 w-[17px] h-[17px]"
                src="question-mark.png" 
                alt="" 
            />
            <img 
                className="absolute left-2 top-[50%] w-[18px] h-[24px]"
                src="six-small-boxes.png" 
                alt="" 
            />
            <img 
                className="absolute right-1 top-[40%] w-[12px] h-[55px]"
                src="slider.png" 
                alt="" 
            />
            <header className="bg-[#171717] w-full max-w-[461px] h-[42px] rounded-2xl flex items-center mt-3 shadow-[0_0_37.2px_6.2px_rgba(0,0,0,0.35),_inset_0_4.96px_12.4px_2.48px_rgba(0,0,0,0.25)]">
                <ul 
                    className="w-full flex justify-between border-black-500 p-1 text-[0.8rem] font-semibold">
                    <li
                        onClick={e => setActiveButton("About Me")}
                        className={`w-full max-w-[150px] leading-[34px] text-center rounded-xl
                        ${ activeButton === "About Me" ? "bg-[#28292f] shadow-[0_16px_16px_rgba(0,0,0,0.25)]" : ""}`}
                    >
                        About Me
                    </li>
                    <li 
                        onClick={e => setActiveButton("Experiences")} 
                        className={`w-full max-w-[150px] leading-[34px] text-center rounded-xl
                        ${ activeButton === "Experiences" ? "bg-[#28292f]" : ""}`}
                    >
                        Experiences
                    </li>
                    <li 
                        onClick={e => setActiveButton("Recommended")}
                        className={`w-full max-w-[150px] leading-[34px] text-center rounded-xl
                        ${ activeButton === "Recommended" ? "bg-[#28292f]" : ""}`}
                    >
                        Recommended
                    </li>
                </ul>
            </header>
            <p className="px-10 pt-4 text-[0.9rem]">
                Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now.<br /><br />
                I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a...      
            </p>
          </div>    
    </>
  );
}
