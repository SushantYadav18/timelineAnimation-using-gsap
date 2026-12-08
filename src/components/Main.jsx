"use client"; // only needed in Next.js
import React from "react";
import useMainAnimation from "../Animation/useMainAnimation";

const Main = () => {
  const { container } = useMainAnimation();
  const name = "SUSHANT";

  return (
    <div
      ref={container}
      className=" absolute inset-0 bg-black/50 text-white flex flex-col items-center justify-center gap-4 overflow-x-hidden"
    >
      {/* overflow-hidden hides the letters before they slide up */}
      <h1 className="text-8xl font-bold overflow-hidden flex">
        {name.split("").map((letter, i) => (
          <span key={i} className="hero-letter inline-block">
            {letter}
          </span>
        ))}
      </h1>

      <h2 className="hero-sub text-3xl text-amber-500 font-serif">
        Frontend Developer
      </h2>

      <p className="hero-text text-lg text-gray-300 max-w-md text-center">
        I build fast, modern full-stack web applications.
      </p>

      <button className="hero-btn mt-4 px-8 py-3 bg-amber-500 text-black rounded-full font-semibold cursor-pointer">
        Contact Me
      </button>
    </div>
  );
};

export default Main;