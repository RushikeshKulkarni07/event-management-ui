import React, { useState, useEffect, useCallback } from 'react';

// Main App Component to render the slider
export default function App() {
  const slideData = [
    {
      imgSrc: "https://media.licdn.com/dms/image/v2/D560BAQFAOFeTyMlQVA/company-logo_200_200/company-logo_200_200/0/1737348652432/pioneer_kitcoek_logo?e=2147483647&v=beta&t=pz-kUMNbyHox6PDTgISCz_a_4--6NpBCDTRNVfVnOWo",
      title: "Pioneer Technical Event",
      description: "Host a flagship technical event with speaker sessions, workshops, project showcases."
    },
    {
      imgSrc: "https://i.ytimg.com/vi/GKwZlxQ2ARE/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGDQgUCh_MA8=&rs=AOn4CLD3BWfryWNTpYLx7bOkdNWOZMDLYQ",
      title: "Meraki",
      description: "Annual Cultural event of KIT College Of engineering."
    },
    {
      imgSrc: "https://cdn1.expresscomputer.in/wp-content/uploads/2019/07/25100405/Microsoft-Hackathon.jpg",
      title: "National Hackathon Event",
      description: "National level Hackathon event where coders can show their skills and knowledge meet and greet with other coders."
    },
    {
      imgSrc: "https://www.bookeventz.com/blog/wp-content/uploads/2016/01/freshers-party.png",
      title: "Freshers Party",
      description: "Freshers party where new students can meet and greet with other students and enjoy the party."
    },
    {
      imgSrc: "https://images.indianexpress.com/2024/10/garba_77d830.jpg",
      title: "Garbha Dandiya Event",
      description: "Celebrate the festive spirit with a traditional Garba & Dandiya night—vibrant décor and Cultural ,Traditional thinking."
    },
    {
      imgSrc: "https://images.stockcake.com/public/8/b/8/8b8a459d-badc-4520-b027-b9d692f3a25a_large/dj-at-party-stockcake.jpg",
      title: "DJ Rocking Party",
      description: "Welcome the newest addition to the life with a rocking party."
    },
  ];

  return (
    <div className="bg-gray-100 flex items-center justify-center font-sans sm:p-2">
      <EnhancedSlider slides={slideData} />
    </div>
  );
}


const ChevronLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);


function EnhancedSlider({ slides }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = useCallback(() => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  }, [currentIndex, slides.length]);

  const nextSlide = useCallback(() => {
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  }, [currentIndex, slides.length]);

  const goToSlide = (slideIndex) => {
    setCurrentIndex(slideIndex);
  };

  useEffect(() => {
    const sliderInterval = setInterval(() => {
      nextSlide();
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(sliderInterval);
  }, [nextSlide]);

  return (
    <div className="w-full max-w-5xl mx-auto relative group ">
      <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden rounded-2xl shadow-2xl border-4 border-white">
        {/* Slides container */}
        <div 
          className="w-full h-full flex transition-transform ease-out duration-700"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="w-full h-full flex-shrink-0 relative">
              <img
                src={slide.imgSrc}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-4 sm:p-6 md:p-8 text-white text-left">
                <h3 className="text-2xl md:text-4xl font-bold tracking-tight">
                  {slide.title}
                </h3>
                <p className="text-sm md:text-lg mt-2 max-w-lg">
                  {slide.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute top-1/2 -translate-y-1/2 left-2 sm:left-4 z-10 p-2 rounded-full bg-black/30 text-white hover:bg-black/60 transition-all opacity-70 group-hover:opacity-100"
      >
        <ChevronLeftIcon />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute top-1/2 -translate-y-1/2 right-2 sm:right-4 z-10 p-2 rounded-full bg-black/30 text-white hover:bg-black/60 transition-all opacity-70 group-hover:opacity-100"
      >
        <ChevronRightIcon />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
        {slides.map((_, slideIndex) => (
          <button
            key={slideIndex}
            onClick={() => goToSlide(slideIndex)}
            className={`h-2.5 rounded-full transition-all duration-300 ${currentIndex === slideIndex ? 'w-6 bg-white' : 'w-2.5 bg-white/70 hover:bg-white'}`}
          />
        ))}
      </div>
    </div>
  );
}

