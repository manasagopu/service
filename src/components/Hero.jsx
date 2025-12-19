import React from "react";
import heroImg from "../assets/hero.jpg"; // replace with your image

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-10 py-16 bg-white">
      <div className="max-w-xl">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Speed You Trust,<br /> Service You Deserve
        </h2>
        <p className="text-gray-600 mb-6">
          We handle your deliveries, shipping, and local transfers with ease — giving you
          peace of mind every step of the way.
        </p>
        <button className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800">
          Explore Our Services
        </button>
      </div>
      <img
        src={heroImg}
        alt="Courier service"
        className="w-80 h-80 object-cover rounded-full mt-10 md:mt-0"
      />
    </section>
  );
};

export default Hero;
