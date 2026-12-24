"use client";
import Image from "next/image";
import { useState } from "react";
import SiteHeader from "../../components/SiteHeader";

// Personal Portfolio Website
// Math Identity Matters Subpage
// Eliot Pearson Jr
// Developement Started: 11/16/2026

// cute candy stripe border for each gallery element
function CandyFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-2xl p-[2px]"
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

export default function PlipPets() {
  // lightbox state
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(
    null
  );

  const [selectedApparelIndex, setSelectedApparelIndex] = useState<number | null>(
    null
  );

  // gallery images
  const galleryItems = [
    
    {
        type: "image",
        src: "/Sprites/plip_pets/Plip_Port_Logo.png",
        alt: "Plip Pets Logo Render",
    },

    {
        type: "image",
        src: "/Sprites/plip_pets/Plip_Port_Colors.png",
        alt: "Plip Pets Logo Color Palette",
    },

    {
        type: "image",
        src: "/Sprites/plip_pets/Plip_Port_Capymel_1.png",
        alt: "Plip Pets Capymel Art",
    },

    {
        type: "image",
        src: "/Sprites/plip_pets/Plip_Port_Book.png",
        alt: "Plip Pets Capymel and Nymblu Art",
    },

    {
        type: "image",
        src: "/Sprites/plip_pets/Plip_Port_Kitsune_2.png",
        alt: "Plip Pets Kistune Art",
    },

    {
        type: "image",
        src: "/Sprites/Capymel_And_Friend.png",
        alt: "Plip Pets Capymel and Nymblu Art",
    },

    {
        type: "image",
        src: "/Sprites/plip_pets/Plip_Port_Nymblu_1.png",
        alt: "Plip Pets Nymblu Art",
    },

    {
        type: "image",
        src: "/Sprites/plip_pets/Plip_Port_Kitsune_1.png",
        alt: "Plip Pets Capymel and Nymblu Art",
    },

    {
        type: "image",
        src: "/Sprites/plip_pets/Plip_Port_Types_Square.png",
        alt: "Plip Pets Nymblu Art",
    },

    {
        type: "image",
        src: "/Sprites/plip_pets/Plip_Pets_Grass.png",
        alt: "Plip Pets Key Art Render",
    },

    {
        type: "image",
        src: "/Sprites/plip_pets/Plip_Pets_Type_Banner.png",
        alt: "Plip Pets Type Icons",
    },

    {
        type: "image",
        src: "/Sprites/plip_pets/Capymel_Phone_Wallpaper.png",
        alt: "Plip Pets Capymel Phone Wallpaper",
    },

    
    

  ];

// Apparel gallery
  const apparelGallery = [
    {
        type: "image",
        src: "/Sprites/plip_pets/Low_Cortisol_Capymel.png",
        alt: "Capymel_Shirt_Design_2",
    },

    {
        type: "image",
        src: "/Sprites/plip_pets/Theyll_Never_Notice_Shirt.png",
        alt: "Capymel_Shirt_Design_2",
    },

    {
        type: "image",
        src: "/Sprites/plip_pets/5_More_Minutes_Pink_Design.png",
        alt: "Capymel_Shirt_Design_3",
    },

    {
        type: "image",
        src: "/Sprites/plip_pets/Plip_Port_Shirts_1.png",
        alt: "Capymel_Shirt_Concept_2",
    },

    {
        type: "image",
        src: "/Sprites/plip_pets/Plip_Port_Shirts_2.png",
        alt: "Capymel_Shirt_Concept_2",
    },

    {
        type: "image",
        src: "/Sprites/plip_pets/Plip_Port_Shirts_3.png",
        alt: "Capymel_Shirt_Concept_3",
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

  // Functions for Apparel Gallery Lightbox

  const openApparelLightbox = (index: number) => {
    setSelectedApparelIndex(index);
  };

  const closeApparelLightbox = () => {
    setSelectedApparelIndex(null);
  };

  const showPreviousApparel = () => {
    if (selectedApparelIndex === null) return;

    setSelectedApparelIndex(
      (selectedApparelIndex - 1 + apparelGallery.length) % apparelGallery.length
    );
  };

  const showNextApparel = () => {
    if (selectedApparelIndex === null) return;

    setSelectedApparelIndex(
      (selectedApparelIndex + 1) % apparelGallery.length
    );
};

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
            Plip Pets
          </p>
        </div>

        {/* Core Skills Tags */}
        <div className="flex border-b-2 border-orange-900/10 pb-2 mx-2 sm:mx-2 md:mx-6 lg:mx-7 sm:justify-items-left md:justify-items-center lg:justify-items-center justify-center overflow-x-auto">

          <p className="bg-rose-300 text-white mx-1 p-2 px-8 rounded-xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-sm">
              Illustration
          </p>

          <p className="bg-rose-400 text-white mx-1 p-2 px-8 rounded-xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-sm">
              Brand Identity 
          </p>

          <p className="bg-lime-400 text-white mx-1 p-2 px-8 rounded-xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-sm">
              Logo Design
          </p>

          <p className="bg-green-400 text-white mx-1 p-2 px-8 rounded-xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-sm">
              Consumer Goods
          </p>

          <p className="bg-teal-400 text-white mx-1 p-2 px-8 rounded-xl text-center text-sm sm:text-sm md:text-lg lg:text-lg font-bold drop-shadow-sm">
              Print & Prepress
          </p>
        </div>

        {/* Holds split subsections */}
            <div className="flex flex-row justify-center items-center">
        
                      {/* Section Body - Summary */}
                      <div className="flex flex-row sm:flex-row justify-center items-center w-full lg:w-full mb-5">
                        <p className="bg-white text-stone-800 mx-2 my-5 p-4 rounded-2xl text-left text-sm sm:text-sm md:text-lg lg:text-xl border-2 border-neutral-100 font-regular">
                        Plip Pets is my original character brand: a handcrafted world full of adorable, wondrous creatures known as 'Plips'.
                        I create everything from the characters and logo to the illustrations and apparel designs.
                        Join Capymel and his friends in making every day the best it can be.
                        Each Plip has its own story and aesthetic: unique, playful, and just downright cute!
                        </p>
                      </div>
        
                      {/* Stamps with logos of software products used */}
                      <div className="flex flex-col sm:flex-cols-2 md:flex-row lg:flex-row mb-2">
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

                        <a className="text-center">
                          <Image
                            className="rotate-356"
                            src="/Sprites/Procreate_Stamp.png"
                            width={150}
                            height={150}
                            alt="Procreate Logo Stamp"
                          />
                          <p className="text-sm sm:text-sm md:text-md lg:text-lg font-semibold">Procreate</p>
                          
                        </a>     
                      </div>
                    </div>


            <div className="text-stone-700 border-b-2 border-orange-900/10 pb-2 mx-2 sm:mx-2 md:mx-6 lg:mx-7 sm:justify-items-left md:justify-items-left lg:justify-items-left">
                <p className="font-heading text-3xl font-bold">Meet Your Plips!</p>
            </div>
       
            {/* Character Icons */}
            <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-1 items-center justify-center">
            <a
                    className="transition-transform ease-in-out hover:scale-110"
                    href=""
                    target=""
                    rel="noopener noreferrer"
                >
                <Image
                    className="drop-shadow-lg"
                    src="/Sprites/Profile_Squares/Capymel_Profile_Square.png"
                    width={300}
                    height={300}
                    alt="Capymel Profile Icon"
                />
            </a>

            <a
                    className="transition-transform ease-in-out hover:scale-110"
                    href=""
                    target=""
                    rel="noopener noreferrer"
                >
                <Image
                    className="drop-shadow-lg"
                    src="/Sprites/Profile_Squares/Pretzeal_Profile_Square.png"
                    width={300}
                    height={300}
                    alt="Pretzeal Profile Icon"
                />
            </a>

            <a
                    className="transition-transform ease-in-out hover:scale-110"
                    href=""
                    target=""
                    rel="noopener noreferrer"
                >
                <Image
                    className="drop-shadow-lg"
                    src="/Sprites/Profile_Squares/Nymblu_Profile_Square_3.png"
                    width={300}
                    height={300}
                    alt="Nymblu Profile Icon"
                />
            </a>

            <a
                    className="transition-transform ease-in-out hover:scale-110"
                    href=""
                    target=""
                    rel="noopener noreferrer"
                >
                <Image
                    className="drop-shadow-lg"
                    src="/Sprites/Profile_Squares/Flawnbe_Profile_Square.png"
                    width={300}
                    height={300}
                    alt="Flawne Profile Icon"
                />
            </a>

            <a
                    className="transition-transform ease-in-out hover:scale-110"
                    href=""
                    target=""
                    rel="noopener noreferrer"
                >
                <Image
                    className="drop-shadow-lg"
                    src="/Sprites/Profile_Squares/Squark_Profile_Square.png"
                    width={300}
                    height={300}
                    alt="Squark Profile Icon"
                />
            </a>

            <a
                    className="transition-transform ease-in-out hover:scale-110"
                    href=""
                    target=""
                    rel="noopener noreferrer"
                >
                <Image
                    className="drop-shadow-lg"
                    src="/Sprites/Profile_Squares/Kitsune_Profile_Square.png"
                    width={300}
                    height={300}
                    alt="Kistune Profile Icon"
                />
            </a>
            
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

        <div className="text-stone-700 ml-7 mr-7 my-10 sm:justify-items-left md:justify-items-left lg:justify-items-left">
                <p className="font-heading text-4xl font-bold">Branded Apparel</p>
            </div>

        {/* Responsive Apparel Gallery */}
        <CandyFrame>
          <div className="bg-stone-50 my-2 mx-2 p-6 rounded-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {apparelGallery.map((item, index) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => openApparelLightbox(index)}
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

        

        {/* Apparel Lightbox */}
        {selectedApparelIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-200/70 p-4">
            {/* Close Button */}
            <button
              type="button"
              onClick={closeApparelLightbox}
              className="absolute top-5 right-5 text-stone-500 text-5xl font-bold hover:scale-110 transition-transform"
              aria-label="Close lightbox"
            >
              ×
            </button>

            {/* Previous Button */}
            <button
              type="button"
              onClick={showPreviousApparel}
              className="absolute left-4 sm:left-8 text-white text-5xl font-bold bg-stone-500 hover:bg-pink-300 px-4 py-2 rounded-full transition-colors"
              aria-label="Previous image"
            >
              ‹
            </button>

            {/* Main Image */}
            <div className="relative max-w-5xl w-full flex justify-center items-center">
              {apparelGallery[selectedApparelIndex].type === "image" ? (
                <Image
                  className="rounded-2xl object-contain max-h-[85vh] w-auto h-auto"
                  src={apparelGallery[selectedApparelIndex].src}
                  width={1400}
                  height={1400}
                  alt={apparelGallery[selectedApparelIndex].alt}
                />
              ) : (
                <video
                  className="rounded-2xl max-h-[85vh] w-full bg-black"
                  controls
                  autoPlay
                >
                  <source
                    src={apparelGallery[selectedApparelIndex].src}
                    type="video/mp4"
                  />
                  Your browser does not support the video tag.
                </video>
              )}
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={showNextApparel}
              className="absolute right-4 sm:right-8 text-white text-5xl font-bold bg-stone-500 hover:bg-pink-300 px-4 py-2 rounded-full transition-colors"
              aria-label="Next image"
            >
              ›
            </button>
          </div>
        )}

            <div className="justify-items-center items-center bg-white text-stone-800 mx-2 my-5 p-4 rounded-2xl text-left border-2 border-neutral-100 text-left text-sm sm:text-sm md:text-lg lg:text-2xl font-regular">
                <p>© 2026 Plip Pets. All rights reserved.</p>
            </div>
      </div>
    </div>
    </>
  );
}

