// src/Components/Banner.jsx
import React from "react";
import BannerImage from "../assets/banner.jpg"; // replace with your own image

const Banner = () => {
  return (
    <div className="relative w-full h-screen">
      {/* Background Image */}
      <img
        src={BannerImage}
        alt="Banner"
        className="w-full h-full object-cover"
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
          Freshly Brewed Happiness!
        </h1>
        <p className="text-lg lg:text-xl text-white mb-6 max-w-2xl">
          Welcome to Coffee House — where every sip tells a story. Enjoy our
          handpicked beans and cozy atmosphere!
        </p>
        <button className="btn btn-primary btn-lg">Order Now</button>
      </div>
    </div>
  );
};

export default Banner;

