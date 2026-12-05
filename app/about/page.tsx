import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
// Personal Portfolio Website
// About Page
// Eliot Pearson Jr
// Developement Started: 5/2/25

// cute candy stripe border for each gallery element
function CandyFrame({ children }: { children: React.ReactNode }) {
    return (
      <div
        className="rounded-2xl p-[2px] w-full mx-5"
        style={{
          background:
          "repeating-linear-gradient(45deg, rgba(255, 182, 193, 0.8) 0 14px, rgba(255, 255, 255, 0.8) 14px 28px, rgb(150, 218, 241, 0.8) 28px 42px, rgb(255, 255, 255, 0.8) 42px 56px)",
        }}
      >
        {/* white inner panel */}
        <div className="rounded-xl">{children}</div>
      </div>
    );
  }

export default function About() {
    return (
    // inner postcard background
        <>
        <SiteHeader />
        <div className="bg-pink-100 text-stone-700 mb-10 p-4 border-2 border-rose-200 transition-opacity duration-300">

            {/* text box div, makes the top border of the postcard visible from the header */}
            <div className="flex flex-col mt-10">

                {/* Section Title - Welcome */}
                <div className="text-stone-700 text-center sm:text-left md:text-left lg:text-left border-b-2 border-orange-900/10 pb-2 mx-2 sm:mx-2 md:mx-5 lg:mx-7 mb-2">
                    <p className="font-heading text-3xl sm:text-3xl md:text-3xl lg:text-4xl font-extrabold">Get To Know Me!</p>
                </div>

                {/* Holds split subsections */}
                <div className="flex flex-col lg:flex-row gap-4 items-center">
                    {/* Section Body - Summary */}
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full lg:w-full mb-5">
                        <p className="bg-white text-stone-800 mx-2 my-5 p-4 rounded-2xl text-left text-xs sm:text-xs md:text-lg lg:text-lg border-2 border-neutral-100 font-regular">
                            Hi there, I’m Eliot!<br />
                            <br  />
                            I’ve been drawing and designing for as long as I can remember. My science fair presentations in grade school always turned 
                            into "how can I make my poster board look the prettiest?", rather than having the coolest experiment of the class. <br />
                            <br />
                            Having been enamored by numerous brands, video games, and graphics when I was little, it only felt natural to 
                            dedicate myself to design as my artistic skills developed. Now, I bring that lifelong curiosity to my clients, 
                            using my creativity and illustrations to build visual identities for brands that captivate and inspire others, 
                            just as those early designs did for me.
                        </p>
                    </div>
                

                    {/* Profile picture of myself */}
                    <div className= "flex flex-col lg:flex-row mx-5">
                        <a className="text-center">
                            <Image
                                className="rounded-full border-10 border-white"
                                src="/Sprites/LinkedIn_Profile_Pic_Pink.png"
                                width={350}
                                height={350}
                                alt="Image of Eliot Pearson Jr"
                            />
                        </a>

                    </div>
                </div>
                
                {/* Section Title -Eliot's Stats */}
                <div className="text-stone-700 border-b-2 border-orange-900/10 pb-2 mx-2 sm:mx-2 md:mx-5 lg:mx-7 mb-2">
                    <p className="font-heading text-xl sm:text-xl md:text-2xl lg:text-3xl font-bold">My Skillset</p>
                </div>

                {/* Information about myself */}
                {/* Holds split subsections */}
                <div className="flex flex-col lg:flex-row gap-4 items-center">
                
                    {/* Illustrated personal stat card */}
                    <div className= "flex flex-col lg:flex-row">
                        <a className="text-center">
                            <Image
                                className="rounded-xl mx-1"
                                src="/Sprites/Eliot_Stats_and_Hobbies_Final.png"
                                width={800}
                                height={800}
                                alt="Chibi Eliot Postacrd with Hobbies and Stats"
                            />
                        </a>

                    </div>

                    <CandyFrame>
                        {/* Section Body - Additional Information */}
                        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-3 bg-neutral-50 rounded-xl px-1 sm:px-1 md:px-2 lg:px-2 py-5 sm:py-5 md:py-15 lg:py-15 justify-center items-left gap-4 mx-2 my-2">
                            <p className="bg-pink-300 text-white mx-1 p-4 rounded-2xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-lg">
                                Graphic Design
                            </p>

                            <p className="bg-rose-300 text-white mx-1 p-4 rounded-2xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-lg">
                                Illustration
                            </p>

                            <p className="bg-rose-400 text-white mx-1 p-4 rounded-2xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-lg">
                                Brand Strategy
                            </p>

                            <p className="bg-yellow-400 text-white mx-1 p-4 rounded-2xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-lg">
                                Social Media Marketing
                            </p>

                            <p className="bg-amber-400 text-white mx-1 p-4 rounded-2xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-lg">
                                Frontend / Web Design
                            </p>

                            <p className="bg-orange-400 text-white mx-1 p-4 rounded-2xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-lg">
                                Short-Form Video
                            </p>

                            <p className="bg-lime-400 text-white mx-1 p-4 rounded-2xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-lg">
                                Logo Design
                            </p>

                            <p className="bg-green-400 text-white mx-1 p-4 rounded-2xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-lg">
                                Consumer Goods
                            </p>

                            <p className="bg-teal-400 text-white mx-1 p-4 rounded-2xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-lg">
                                Print & Prepress
                            </p>                   
                        </div>
                    </CandyFrame>
                    


                </div>


                {/* Section Title - Github Information */}
                <div className="text-stone-700 border-b-2 border-orange-900/10 pb-2 mx-2 sm:mx-2 md:mx-5 lg:mx-7 mt-5">
                    <p className="font-heading text-xl sm:text-xl md:text-2xl lg:text-3xl font-bold">While You're Here...</p>
                </div>


                {/* Holds split subsections */}
                <div className="flex flex-col lg:flex-row gap-4 items-center">
                    {/* Section Body - GitHub */}
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full lg:w-full mb-5">
                        <p className="bg-white text-stone-800 mx-2 mt-5 p-4 rounded-2xl text-left text-xs sm:text-xs md:text-lg lg:text-lg border-2 border-neutral-100 font-regular">
                            If you would like to learn more about how I developed my projects, and see
                            the frameworks that I used in the process, please check out my <b>Github!</b>
                        </p>
                    </div>
                

                    {/* Clickable link to GitHub */}
                    <div className= "flex flex-col lg:flex-row mx-5">
                        <a
                            className="transition-transform ease-in-out hover:scale-120"
                            href="https://github.com/Eliotpearsonjr"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Image
                                className="rotate-5 drop-shadow-lg"
                                src="/Sprites/GitHub_Stamp.png"
                                width={300}
                                height={200}
                                alt="GitHub Stamp Button"
                            />
                        </a>

                    </div>
                </div>

                

            </div>
            
        </div>
        </>
    );
}

    
    