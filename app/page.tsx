import Image from "next/image";
import Ingredients from "../components/Ingredients";
import FlavorLab from "../components/FlavorLab";
import Footer from "../components/Footer";
import MeltingCaramel from "../components/MeltingCaramel";
import FloatingPeanuts from "../components/FloatingPeanuts";
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-snickersBg text-snickersBlue overflow-hidden">

      
      
      {/* 1. Navbar Section */}
      <nav className="w-full flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <h1 className="text-3xl font-extrabold tracking-tighter text-snickersBlue">
          SNICKERS<span className="text-snickersRed">.AI</span>
        </h1>
        <div className="space-x-8 hidden md:flex font-semibold">
          <a href="#" className="hover:text-snickersRed transition">Products</a>
          <a href="#" className="hover:text-snickersRed transition">Ingredients</a>
          <a href="#" className="hover:text-snickersRed transition">AI Labs</a>
        </div>
        <button className="bg-snickersRed text-white px-6 py-2 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
          Order Now
        </button>
      </nav>

      {/* 2. Hero Section */}
      <main className="flex-1 flex flex-col md:flex-row items-center justify-center px-6 max-w-7xl mx-auto w-full mt-8 md:mt-0">
        <FloatingPeanuts />
        
        
        {/* Left Side: Text Content */}
        <div className="flex-1 space-y-6 text-center md:text-left z-10">
          <span className="bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
            Rebranded with AI
          </span>
          <h2 className="text-5xl md:text-7xl font-black leading-tight">
            NOT YOU WHEN <br />
            <span className="text-snickersRed">YOU'RE HUNGRY?</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-lg mx-auto md:mx-0">
            Experience the future of caramel, nougat, and peanuts. 
            Designed by AI, tasted by humans.
          </p>
          <div className="flex gap-4 justify-center md:justify-start pt-4">
            <button className="bg-snickersBlue text-white px-8 py-4 rounded-xl font-bold text-lg shadow-2xl hover:bg-blue-900 transition">
              Grab a Bar
            </button>
            <button className="border-2 border-snickersBlue text-snickersBlue px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition">
              View 3D Model
            </button>
          </div>
        </div>

        {/* Right Side: AI Image */}
        {/* Make sure 'hero-snickers.png' is inside your 'public' folder */}
        <div className="flex-1 relative w-full h-[400px] md:h-[600px] flex items-center justify-center">
          {/* Glowing Effect behind the image */}
          <div className="absolute w-[300px] h-[300px] bg-snickersRed/20 blur-[100px] rounded-full"></div>
          
          <Image 
            src="/hero-snickers-v2.png" 
            alt="AI Generated Snickers Bar" 
            width={600} 
            height={600}
            className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500 animate-float"
            priority
          />
        </div>
        <MeltingCaramel />
      </main>
      <Ingredients />
      <FlavorLab />
      <Footer />
    </div>
  );
}