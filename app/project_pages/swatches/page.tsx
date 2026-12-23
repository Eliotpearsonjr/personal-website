"use client";
import Image from "next/image";
import {useState} from "react";
import SiteHeader from "../../components/SiteHeader";
// Personal Portfolio Website
// Swatches Subpage
// Eliot Pearson Jr
// Developement Started: 5/2/25

// cute candy stripe border for each gallery element
function CandyFrame({ children }: { children: React.ReactNode }) {
    return (
      <div
        className="rounded-2xl p-[10px] sm:p-1"
        style={{
          background:
            "repeating-linear-gradient(45deg, rgba(255, 196, 206, 0.8) 0 14px, rgba(255, 255, 255, 0.8) 14px 28px, rgb(300, 280, 190, 0.8) 28px 42px, rgb(255, 255, 255, 0.8) 42px 56px)",
        }}
      >
        {/* Your original white panel stays intact inside here */}
        <div className="rounded-xl">
          {children}
        </div>
      </div>
    );
}

export default function Swatches() {
    return (
        // inner postcard background
        <>
        <SiteHeader />
        <div className="bg-pink-100 text-stone-700 mb-10 p-4 border-2 border-rose-200 transition-opacity duration-300">

            {/* text box div, mt-35 makes the top border of the postcard visible from the header */}
            <div className="flex flex-col">
                
                {/* Section Title - Plip Pets */}
                <div className="text-stone-700 border-b-2 border-orange-900/10 pb-2 mx-2 sm:mx-2 md:mx-6 lg:mx-7 mb-2 sm:justify-items-left md:justify-items-center lg:justify-items-center">
                    <p className="font-heading text-xl sm:text-xl md:text-3xl lg:text-4xl font-extrabold">
                        Swatches - Color Palette Generator
                    </p>
                </div>

                {/* Core Skills Tags */}
                <div className="flex border-b-2 border-orange-900/10 pb-2 mx-2 sm:mx-2 md:mx-6 lg:mx-7 sm:justify-items-left md:justify-items-center lg:justify-items-center justify-center">

                    <p className="bg-amber-400 text-white mx-1 p-2 px-8 rounded-xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-sm">
                        Frontend / Web Design 
                    </p>

                    <p className="bg-lime-400 text-white mx-1 p-2 px-8 rounded-xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-sm">
                        Logo Design
                    </p>

                    <p className="bg-green-400 text-white mx-1 p-2 px-8 rounded-xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-sm">
                        Consumer Goods
                    </p>

                </div>

                {/* Holds split subsections */}
                <div className="flex flex-col lg:flex-row gap-8 justify-center items-center">
                    {/* Section Body - Summary */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-full mb-5">
                        <p className="bg-white text-stone-800 mx-2 my-5 p-4 rounded-2xl text-left text-sm sm:text-sm md:text-lg lg:text-xl border-2 border-neutral-100 font-regular">
                            Swatches is a color palette app that I made to have a simple and clean place to keep track
                            of my color palettes for graphic design work. This one is minimalist and free of ads cluttering
                            the swatches of color.
                            I created this app with <b> Next .Js,</b> and mockups using <b>Procreate.</b>              
                        </p>
                    </div>
                

                    {/* Stamps with logos of software products used */}
                    <div className= "flex flex-row ml-5 mb-5">
                        <a
                            className="transition-transform ease-in-out hover:scale-120"
                            href="https://rainbow-swatches.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Image
                                className="rotate-345 drop-shadow-lg"
                                src="/Sprites/Swatches_Stamp.png"
                                width={150}
                                height={150}
                                alt="Swatches Stamp Button"
                            />
                            <p className="text-sm sm:text-sm md:text-md lg:text-md font-semibold">Try Swatches here!</p>
                        </a>

                        <a className="text-center">
                            <Image
                                className="rotate-5"       
                                src="/Sprites/Procreate_Stamp.webp"
                                width={150}
                                height={150}
                                alt="Procreate Logo Stamp"
                            />
                            <p className="text-sm sm:text-sm md:text-md lg:text-lg font-semibold">Procreate</p>
                        </a>

                        <a className="text-center">
                            <Image
                                className="rotate-350"       
                                src="/Sprites/Next_Js_Stamp.png"
                                width={150}
                                height={150}
                                alt="Next Js Logo Stamp"
                            />
                            <p className="text-sm sm:text-sm md:text-md lg:text-lg font-semibold">Next .Js</p>
                        </a>
                    </div>
                </div>
                
                {/* Section Title - Promotional Materials Gallery */}
                <div className="text-stone-700 border-b-2 border-orange-900/10 pb-2 ml-7 mr-7 mt-4 mb-4">
                    <p className="font-heading text-2xl font-semibold">Screenshots and Concept</p>
                </div>

                {/* Promotional Images - horizontal scrollable gallery */}
                <CandyFrame>
                <div className="bg-stone-50 my-2 mx-2 pt-8 pb-8 px-8 rounded-xl overflow-x-auto">
                    <div className="flex space-x-6 items-center justify-start min-w-fit w-max">

                        <a
                            className="transition-transform ease-in-out hover:scale-110"
                            href="/Sprites/swatches_sc.webp"
                            target="_self"
                            rel="noopener noreferrer"
                        >
                            <Image
                                className="rounded-xl drop-shadow-lg"
                                src="/Sprites/swatches_sc.webp"
                                width={300}
                                height={300}
                                alt="swatches app screenshot"
                            />
                        </a>

                        <a
                            className="transition-transform ease-in-out hover:scale-110"
                            href="/Sprites/swatches_text.webp"
                            target="_self"
                            rel="noopener noreferrer"
                        >
                            <Image
                                className="rounded-xl drop-shadow-lg"
                                src="/Sprites/swatches_text.webp"
                                width={300}
                                height={300}
                                alt="swatches app screenshot with text"
                            />
                        </a>

                        <a
                            className="transition-transform ease-in-out hover:scale-110"
                            href="/Sprites/swatches_app_concept.png"
                            target="_self"
                            rel="noopener noreferrer"
                        >
                            <Image
                                className="rounded-xl drop-shadow-lg"
                                src="/Sprites/swatches_app_concept.png"
                                width={300}
                                height={300}
                                alt="swatches app concept 1"
                            />
                        </a>

                        <a
                            className="transition-transform ease-in-out hover:scale-110"
                            href="/Sprites/swatches_app_concept_text.png"
                            target="_self"
                            rel="noopener noreferrer"
                        >
                            <Image
                                className="rounded-xl drop-shadow-lg"
                                src="/Sprites/swatches_app_concept_text.png"
                                width={300}
                                height={300}
                                alt="swatches app concept 2"
                            />
                        </a>  
                    </div>
                    
                </div>
                </CandyFrame>

                <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-full mb-5">
                        <p className="bg-white text-stone-800 mx-2 my-5 p-4 rounded-2xl text-left text-sm sm:text-sm md:text-lg lg:text-xl border-2 border-neutral-100 font-regular">
                            This app allows for multiple colors to be chosen via hexcode, and these codes may be
                            copy and pasted to another source. The plus button will generate another color that
                            is similar to the last swatch in the grid. 

                            <a
                                className="transition-transform ease-in-out hover:scale-110"
                                href="https://rainbow-swatches.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                >
                            <b> Try Swatches Out Here!</b>
                        </a>

                        </p>

                        
                    </div>
            </div>
            
        </div>
        </>
    );
}