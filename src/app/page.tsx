// app/page.tsx
"use client";
import React from "react";
import Image from "next/image";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="w-full bg-white shadow-md px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">MyBrand</h1>
        
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center px-6 py-12 gap-12">
        {/* Text */}
        <div className="flex-1 text-center lg:text-left">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-800 leading-tight">
            Welcome to <span className="text-blue-600">Next.js 15</span> World
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-xl">
            Build modern, fast and responsive websites easily with Next.js 15
            and Tailwind CSS. Future of web development is here!
          </p>
          <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-full font-semibold shadow-md hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>

        {/* Images */}
        <div className="flex-1 flex flex-col items-center gap-6">
          <Image
            src="/ttt.png"
            alt="Modern Design"
            width={400}
            height={300}
            className="rounded-2xl shadow-lg"
          />
          <Image
            src="/uuu.png"
            alt="Teamwork"
            width={400}
            height={300}
            className="rounded-2xl shadow-lg"
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p>© {new Date().getFullYear()} MyBrand. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
