"use client";
import Image from "next/image";


const HomePage = () => {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">
      
      <img
        src="adventure.jpg"
        alt="Travel Beach"
        
        className="object-cover -w-Full"
      />
      <div className="absolute inset-0 bg-black/60 -z-10"></div>

      
      <h1 className="text-6xl font-extrabold text-yellow-400 drop-shadow-lg mb-4">
        Explore The World 🌍
      </h1>
      <p className="text-lg text-gray-200 max-w-xl mb-6">
        Discover breathtaking destinations and create unforgettable memories.
      </p>
      <button className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-full shadow hover:bg-yellow-300 transition">
        Start Journey
      </button>
    </main>
  );
};

export default HomePage;
