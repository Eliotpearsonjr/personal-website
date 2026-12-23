"use client";
import Image from "next/image";
import { useState } from "react";
import SiteHeader from "../../components/SiteHeader";

// Personal Portfolio Website
// Football Scouting Portfolio Subpage
// Eliot Pearson Jr
// Developement Started: 5/7/2026

// cute candy stripe border for each gallery element
function CandyFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-2xl p-[10px] sm:p-1"
      style={{
        background:
          "repeating-linear-gradient(45deg, rgba(184, 207, 254, 0.8) 0 14px, rgba(255, 255, 255, 0.8) 14px 28px, rgb(150, 254, 251, 0.8) 28px 42px, rgb(255, 255, 255, 0.8) 42px 56px)",
      }}
    >
      {/* white inner panel */}
      <div className="rounded-xl">{children}</div>
    </div>
  );
}

export default function CCLPlaybook() {
  // lightbox state
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(
    null
  );

  // gallery images
  const galleryItems = [
    {
        type: "image",
        src: "/Sprites/football/Football_Title_Page.png",
        alt: "Football Scouting Report Porfolio Title Page",
    },

    {
        type: "image",
        src: "/Sprites/football/Footballp_Approach_1.png",
        alt: "Football Scouting Report Porfolio Title Page_Methodology",
    },

    {
        type: "image",
        src: "/Sprites/football/Footballp_Approach_2.png",
        alt: "Football Scouting Report Porfolio Page 1",
    },

    {
        type: "image",
        src: "/Sprites/football/Footballp_Dowdell_1.png",
        alt: "Football Scouting Report Porfolio Page 2",
    },

    {
        type: "image",
        src: "/Sprites/football/Footballp_Metayer_1.png",
        alt: "Football Scouting Report Porfolio Page 3",
    },

    {
        type: "image",
        src: "/Sprites/football/Footballp_Metayer_2.png",
        alt: "Football Scouting Report Porfolio Page 4",
    },
  ];


  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const showPreviousImage = () => {
    if (selectedImageIndex === null) return;

    setSelectedImageIndex(
      (selectedImageIndex - 1 + galleryItems.length) % galleryItems.length
    );
  };

  const showNextImage = () => {
    if (selectedImageIndex === null) return;

    setSelectedImageIndex(
      (selectedImageIndex + 1) % galleryItems.length
    );
  };

  return (
    // inner postcard background
    <>
    <SiteHeader />
    <div className="bg-pink-100 text-stone-700 mb-10 p-4 border-2 border-rose-200 transition-opacity duration-300">
      {/* text box div, mt-35 makes the top border of the postcard visible from the header */}
      <div className="flex flex-col">

        {/* Section Title - Scouting Report */}
        <div className="text-stone-700 border-b-2 border-orange-900/10 pb-2 mx-2 sm:mx-2 md:mx-6 lg:mx-7 mb-2 sm:justify-items-left md:justify-items-center lg:justify-items-center">
          <p className="font-heading text-xl sm:text-xl md:text-3xl lg:text-4xl font-extrabold">
            Scouting Report Portfolio Visualization
          </p>
        </div>

        {/* Core Skills Tags */}
        <div className="flex border-b-2 border-orange-900/10 pb-2 mx-2 sm:mx-2 md:mx-6 lg:mx-7 sm:justify-items-left md:justify-items-center lg:justify-items-center justify-center overflow-x-auto">

          <p className="bg-pink-300 text-white mx-1 p-2 px-8 rounded-xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-sm">
              Graphic Design
          </p>

          <p className="bg-teal-400 text-white mx-1 p-2 px-8 rounded-xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-sm">
              Print & Prepress
          </p>

          <p className="bg-sky-400 text-white mx-1 p-2 px-8 rounded-xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-sm">
              Sports Media
          </p>

        </div>

        {/* Holds split subsections */}
        <div className="flex flex-col lg:flex-row gap-8 justify-center items-center">
          {/* Section Body - Summary */}

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full lg:w-full">
            <p className="bg-white text-stone-800 mx-2 my-5 p-4 rounded-2xl text-left text-sm sm:text-sm md:text-lg lg:text-lg border-2 border-neutral-100 font-regular">
              This project was made per request of a client who wished to visualize their portfolio of
              scouting reports. <b> I DO NOT claim ownership of any of the metrics or written material, 
              which remains intellectual property of the client. </b> I used <b> Canva</b> to realize the client's vision.
            </p>
          </div>

          {/* Stamps with logos of software products used */}
          <div className="flex flex-row ml-5 mb-5">
            <a className="text-center">
              <Image
                className="rotate-4"
                src="/Sprites/Canva_Logo_Stamp.png"
                width={150}
                height={150}
                alt="Canva Logo Stamp"
              />
              <p className="text-sm sm:text-sm md:text-md lg:text-lg font-semibold">Canva</p>
            </a>
          </div>
        </div>

        {/* Section Title - Promotional Materials */}
        <div className="text-stone-700 border-b-2 border-rose-900/10 pb-2 ml-7 mr-7 mb-2">
          <p className="font-heading text-3xl font-bold">Portfolio Contents</p>
        </div>

        <div className="bg-white text-stone-800 mx-2 my-5 p-4 rounded-2xl text-left text-sm sm:text-sm md:text-lg lg:text-lg border-2 border-neutral-100 font-regular">
          <p>
            I wanted to capture the aesthetic found in online media and television for football games. Clean lines,
            bold fonts, and dark colors that matched each teams colors helped to create contrast, highlighting
            player performance.
          </p>
        </div>

        {/* Responsive Gallery */}
        <CandyFrame>
          <div className="bg-stone-50 my-2 mx-2 p-6 rounded-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryItems.map((item, index) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => openLightbox(index)}
                  className="group relative overflow-hidden rounded-xl transition-transform duration-300 hover:scale-102 focus:outline-none"
                >
                  {item.type === "image" ? (
                    <Image
                      className="rounded-xl drop-shadow-lg w-full h-auto object-cover"
                      src={item.src}
                      width={600}
                      height={600}
                      alt={item.alt}
                    />
                  ) : (
                    <div className="relative">
                      <Image
                        className="rounded-xl drop-shadow-lg w-full h-auto object-cover"
                        src="/Sprites/roboceo/RoboCEO_Promo_Thumbnail.png"
                        width={600}
                        height={600}
                        alt={item.alt}
                      />

                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-xl">
                        <div className="bg-white/90 text-black text-3xl rounded-full w-20 h-20 flex items-center justify-center shadow-lg">
                          ▶
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-black/0 group-hover:bg-white/10 transition-colors duration-300 rounded-xl" />
                </button>
              ))}
            </div>
          </div>
        </CandyFrame>

        {/* Lightbox */}
        {selectedImageIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-200/70 p-4">
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-5 right-5 text-stone-500 text-5xl font-bold hover:scale-110 transition-transform"
              aria-label="Close lightbox"
            >
              ×
            </button>

            {/* Previous Button */}
            <button
              type="button"
              onClick={showPreviousImage}
              className="absolute left-4 sm:left-8 text-white text-5xl font-bold bg-stone-500 hover:bg-pink-300 px-4 py-2 rounded-full transition-colors"
              aria-label="Previous image"
            >
              ‹
            </button>

            {/* Main Image */}
            <div className="relative max-w-5xl w-full flex justify-center items-center">
              {galleryItems[selectedImageIndex].type === "image" ? (
                <Image
                  className="rounded-2xl object-contain max-h-[85vh] w-auto h-auto"
                  src={galleryItems[selectedImageIndex].src}
                  width={1400}
                  height={1400}
                  alt={galleryItems[selectedImageIndex].alt}
                />
              ) : (
                <video
                  className="rounded-2xl max-h-[85vh] w-full bg-black"
                  controls
                  autoPlay
                >
                  <source
                    src={galleryItems[selectedImageIndex].src}
                    type="video/mp4"
                  />
                  Your browser does not support the video tag.
                </video>
              )}
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={showNextImage}
              className="absolute right-4 sm:right-8 text-white text-5xl font-bold bg-stone-500 hover:bg-pink-300 px-4 py-2 rounded-full transition-colors"
              aria-label="Next image"
            >
              ›
            </button>
          </div>
        )}
      </div>
    </div>
    </>
  );
}

