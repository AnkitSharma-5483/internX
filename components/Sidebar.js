'use client'

import React, { useState } from 'react'
import { SKILLS } from "@/data/skills";
// import { useRouter } from 'next/navigation'


const Sidebar = ({ selectedCategory, selectedCountries, setSelectedCountries, selectedTypes, setSelectedTypes }) => {

  const [countrySearch, setCountrySearch] = useState('')
  const [SkillSearch, setSkillSearch] = useState('')

  const countries = ["USA", "Germany", "UK", "France", "Canada", "Spain"];

  const filteredCountries = countries.filter((country) =>
    country.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const filteredSkills = SKILLS.filter((skill) =>{
    const categoryMatch =
      !selectedCategory || 
      selectedCategory === "All Others" || 
      skill.category === selectedCategory;

    const searchMatch = skill.skill
      .toLowerCase()
      .includes(SkillSearch.toLowerCase());

    return categoryMatch && searchMatch;
  })

  const handleCountryChange = (country) => {
    if (selectedCountries.includes(country)) {
      setSelectedCountries(
        selectedCountries.filter((c) => c !== country)
      );
    } else {
      setSelectedCountries([...selectedCountries, country]);
    }
  };

  const handleTypeChange = (type) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(
        selectedTypes.filter((t) => t !== type)
      );
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };


  // const router = useRouter()

  return (
    <aside className="w-auto lg:w-100 h-auto bg-white border-r p-4 overflow-y-auto">
      {/* Header */}
      <h2 className="text-lg font-semibold mb-4">
        I Want to Work Remotely From...
      </h2>

      {/* Country Search */}
      <input
        type="text"
        value={countrySearch}
        onChange={(e) => setCountrySearch(e.target.value)}
        placeholder="Search country"
        className="w-full mb-3 px-3 py-2 border rounded-md text-sm"
      />

      {/* Countries */}
      <div className="grid grid-cols-2 lg:block space-y-2 text-sm mb-6">
        {filteredCountries.map((country) => (
            <label key={country} className="flex items-center gap-2">
              <input 
                type="checkbox" 
                checked={selectedCountries.includes(country)}
                onChange={() => handleCountryChange(country)}
                />
              {country}
            </label>
        ))}
      </div>

      {/* Employment Type */}
      <h3 className="font-semibold mb-2">Employment Types</h3>
      <div className="grid grid-cols-2 lg:block space-y-2 text-sm mb-6">
        {["contract", "freelance", "full-time", "internship", "part-time"].map(
          (type) => (
            <label key={type} className="flex items-center gap-2 capitalize">
              <input type="checkbox" 
                checked={selectedTypes.includes(type)}
                onChange={() => handleTypeChange(type)}              
              />
              {type}
            </label>
          )
        )}
      </div>

      {/* Skills */}
      <h3 className="font-semibold mb-2 flex justify-between items-center">
        Skills
      </h3>

      <input
        type="text"
        value={SkillSearch}
        onChange={(e) => setSkillSearch(e.target.value)}
        placeholder="Search skills..."
        className="w-full mb-3 px-3 py-2 border rounded-md text-sm"
      />

      <div className="grid grid-cols-2 lg:block space-y-2 text-sm mb-4">
        {filteredSkills.map((skill) => (
            <label key={skill.id}
            // onClick={() => router.push(`/skills/${skill.id}`)}
            className="flex items-center gap-2 capitalize">
              <input type="checkbox" />
              {skill.skill}
            </label>
          )
        )}
      </div>

      <button className="text-sm text-purple-600 mb-6">Show more</button>

      {/* Salary */}
      <h3 className="font-semibold mb-2">Min salary (USD/year)</h3>
      <input
        type="number"
        placeholder="Min salary"
        className="w-full mb-6 px-3 py-2 border rounded-md text-sm"
      />

      {/* Job Listing Language */}
      <h3 className="font-semibold mb-2">Job Listing Language</h3>
      <div className="grid grid-cols-2 gap-2 text-sm">
        {["en", "de", "fr", "pt", "es", "it"].map((lang) => (
          <label key={lang} className="flex items-center gap-2 uppercase">
            <input type="checkbox" />
            {lang}
          </label>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar



// working of search technique on the basis of country, etc