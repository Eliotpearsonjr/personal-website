import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
// Personal Portfolio Website
// About Page
// Eliot Pearson Jr
// Developement Started: 5/2/25

export default function About() {
    return (
    // inner postcard background
        <>
        <SiteHeader />
        <div className="bg-pink-100 text-stone-700 my-10 p-4 border-2 border-rose-200 transition-opacity duration-300">

            {/* text box div, makes the top border of the postcard visible from the header */}
            <div className="flex flex-col mt-10">

                {/* Section Title - Welcome */}
                <div className="text-stone-700 border-b-2 border-orange-900/10 pb-2 ml-7 mr-7 mb-2">
                    <p className="font-heading text-4xl font-semibold">Get To Know Me!</p>
                </div>

                {/* Holds split subsections */}
                <div className="flex flex-col lg:flex-row gap-4 items-center">
                    {/* Section Body - Summary */}
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full lg:w-full mb-5">
                        <p className="bg-white text-stone-800 mx-2 my-5 p-4 rounded-2xl text-left text-sm sm:text-sm md:text-lg lg:text-lg border-2 border-neutral-100 font-regular">
                            Hi there, I’m Eliot!<br />
                            <br  />
                            I’ve been drawing and designing for as long as I can remember. My science fair presentations in grade school always turned 
                            into "how can I make my poster board look the prettiest?, rather than having the coolest experiment of the class. <br />
                            <br />
                            Having been enamored by numerous brands, video games, and graphics when I was little, it only felt natural to 
                            dedicate myself to design as my artistic skills developed. Now, I bring that lifelong curiosity to my clients, 
                            using my creativity to build visual identities for brands that captivate and inspire others just as those early designs did for me.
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
                <div className="text-stone-700 border-b-2 border-orange-900/10 pb-2 ml-7 mr-7 mb-2">
                    <p className="font-heading text-2xl font-semibold">Eliot's Stats</p>
                </div>

                {/* Information about myself */}
                {/* Holds split subsections */}
                <div className="flex flex-col lg:flex-row gap-4 items-center">
                
                    {/* Profile picture of myself */}
                    <div className= "flex flex-col lg:flex-row mx-5">
                        <a className="text-center">
                            <Image
                                // className="rounded-full border-8 border-white"
                                src="/Sprites/About_Eliot_Sticker.png"
                                width={500}
                                height={500}
                                alt="Sticker of Chibi Eliot"
                            />
                        </a>

                    </div>

                    {/* Section Body - Additional Information */}
                    <div className="flex flex-col sm:flex-col justify-center items-left gap-4 w-full lg:w-full mx-10 my-5">
                        <p className="bg-gradient-to-r from-orange-50 to-fuchsia-200 border-2 border-fuchsia-200 text-stone-700/90 ml-5 mr-5 p-4 rounded-2xl text-xl font-regular">
                            <b>Titles: </b>Front End Developer, Digital Strategist, Illustrator
                        </p>

                        <p className="bg-gradient-to-r from-orange-50 to-blue-200 border-2 border-blue-200 text-stone-700/90 ml-5 mr-5 p-4 rounded-2xl text-2xl font-regular">
                            <b>Skills: </b>UI/UX Design, Strong Communication, Graphic Design, Marketing Strategy
                        </p>

                        <p className="bg-gradient-to-r from-orange-50 to-emerald-200 border-2 border-emerald-200 text-stone-700/90 ml-5 mr-5 p-4 rounded-2xl text-2xl font-regular">
                            <b>Hobbies: </b>Gaming, Drawing, Baking, Gardening, Collecting Pokémon related items
                        </p>
                       
                        <p className="bg-gradient-to-r from-orange-50 to-amber-200 border-2 border-amber-200 text-stone-700/90 ml-5 mr-5 p-4 rounded-2xl text-2xl font-regular">
                            <b>Birthday: </b>May 5
                        </p>
                        
                        <p className="bg-gradient-to-r from-orange-50 to-rose-200 border-2 border-rose-200 text-stone-700/90 ml-5 mr-5 p-4 rounded-2xl text-2xl font-regular">
                            <b>Favorite Color: </b>Pink
                        </p>
                        
                    </div>


                </div>


                {/* Section Title - Github Information */}
                <div className="text-stone-700 border-b-2 border-orange-900/10 pb-2 ml-7 mr-7 mb-2">
                    <p className="font-heading text-2xl font-semibold">While You're Here...</p>
                </div>


                {/* Holds split subsections */}
                <div className="flex flex-col lg:flex-row gap-4 items-center">
                    {/* Section Body - GitHub */}
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full lg:w-full mb-5">
                        <p className="bg-pink-50 text-stone-800 ml-5 mr-5 mb-5 p-4 rounded-2xl text-left border-2 border-rose-900/30 transition-opacity duration-300 text-xl font-regular">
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

    
    