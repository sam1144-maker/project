import React from 'react';
import Header from './Header';
import Aurora from './Aurora';
import BlurText from './BlurText';
import Carousel from './Carousel';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Header with Navigation Menu */}
      <Header />

      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      {/* Aurora Background */}
      <div className="absolute inset-0 z-0">
        <Aurora
          colorStops={["#3A29FF", "#FF94B4", "#FF3232"]}
          blend={0.5}
          amplitude={1.0}
          speed={0.5}
        />

      </div>

      <div className="container mx-auto px-4 sm:px-6 py-16 md:py-24 lg:py-0 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 xl:gap-32 items-center relative z-10">
        {/* Left Content */}
        <div className="flex flex-col gap-6 sm:gap-8 text-center lg:text-left">
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-white">
            <BlurText text="CAMPUS NAVIGATOR"
            />
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-xl leading-relaxed mx-auto lg:mx-0">
            <BlurText text="The Smart Navigation System has been guiding students and visitors since 2024 and is your trusted campus wayfinding solution. Find your way to any building, classroom, or facility with real-time directions."
              delay={25}
              direction='bottom'
              duration={1000}
              animateBy='words'
            />
          </p>

          <button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-6 py-3 sm:px-10 sm:py-4 rounded-full font-semibold text-base sm:text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 w-fit flex items-center gap-3 group mx-auto lg:mx-0">
            <span>Find Your Way</span>
            <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>

        {/* Right Content - Now visible on all screens */}
        <div className="flex justify-center lg:justify-end items-center w-full mt-8 lg:mt-0">
          <div className="w-full max-w-[280px] sm:max-w-[350px] lg:max-w-none">
            <Carousel
              baseWidth={280}
              autoplay={true}
              autoplayDelay={2000}
              pauseOnHover={true}
              loop={true}
              round={true}
            />
          </div>
        </div>



      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;