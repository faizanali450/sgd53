"use client";
import Image from "next/image";
import React from "react";

const ContactPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white p-6 rounded-2xl shadow-xl max-w-3xl">
        <Image
          src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff"
          alt="Contact Travel"
          width={800}
          height={500}
          className="rounded-xl mb-6 mx-auto"
        />
        <h1 className="text-4xl font-bold mb-4 text-yellow-500">Contact Us</h1>
        <p className="text-lg text-gray-700 mb-4">
          Ready to plan your next adventure? Let’s make it happen together!
        </p>
        <button className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-full shadow hover:bg-yellow-300 transition">
          Get in Touch
        </button>
      </div>
    </section>
  );
};

export default ContactPage;
