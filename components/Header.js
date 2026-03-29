"use client"

import React, { useState } from 'react'

const Header = ({ selectedCategory, setSelectedCategory, titleSearch, setTitleSearch }) => {
    const categories = [
      "Software Development",
      "Customer Service",
      "Design",
      "Marketing",
      "Sales / Business",
      "Product",
      "Project Management",
      "AI / ML",
      "Data Analysis",
      "Devops / Sysadmin",
      "Finance",
      "Human Resources",
      "QA",
      "Writing",
      "Legal",
      "Medical",
      "Education",
      "All Others",
    ]


  return (
    <header className="bg-[#fff4e8] pt-8 pb-20 px-4">
      <div className="max-w-5xl mx-auto text-center">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-[#6b2f1a] mb-4">
          Find your dream job without the hassle
        </h1>

        {/* Subtitle */}
        <p className="text-[#8b4a2f] mb-10">
          Browse 110,000+ fully remote jobs from vetted companies and get more
          jobs interviews.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-3xl mx-auto mb-8">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            🔍
          </span>
          <input
            type="text"
            value={titleSearch}
            onChange={(e) => setTitleSearch(e.target.value)}
            placeholder="Search Job..."
            className="w-full pl-12 pr-4 py-4 rounded-xl shadow-md border focus:outline-none focus:ring-2 focus:ring-orange-300"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setSelectedCategory(item)}
              className={`px-4 py-2 rounded-full text-sm transition
                ${
                    selectedCategory === item
                        ? "bg-orange-500 text-white"
                        : "bg-[#f3e6d8] text-[#6b2f1a] hover:bg-[#ecd7c4]"
                    }
                `}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;


