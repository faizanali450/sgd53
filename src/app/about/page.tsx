"use client";
import Image from "next/image";
import React from "react";

const AboutPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white p-6 rounded-2xl shadow-xl max-w-3xl">
        <Image
          src="https://images.unsplash.com/photo-1518684079-3c830dcef090"
          alt="Travel About"
          width={800}
          height={500}
          className="rounded-xl mb-6 mx-auto"
        />
        <h1 className="text-4xl font-bold mb-4 text-yellow-500">About Us</h1>
        <p className="text-lg text-gray-700">
          We inspire explorers to find hidden gems, connect with cultures, and embrace new adventures around the globe.
        </p>
      </div>
    </section>
  );
};

export default AboutPage;
