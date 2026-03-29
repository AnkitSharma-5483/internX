'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

const Joblist = ({ selectedCategory, titleSearch, selectedCountries, selectedTypes  }) => {
      const router = useRouter()
      const [jobs, setJobs] = useState([])
      const [loading, setLoading] = useState(true)

      useEffect(() => {
        const fetchJobs = async () => {
          const res = await fetch('/api/Jobpost')
          const data = await res.json()
          setJobs(data.jobs || [])
          setLoading(false)
        }

        fetchJobs()
      }, [])

      const filteredJobs = jobs.filter((job) => {

        // 1️ Category filter
        const categoryMatch =
          selectedCategory === "" ||
          selectedCategory === "All Others" ||
          job.category === selectedCategory;

        // 2️ Title match
        const titleMatch = job.title
          ?.toLowerCase()
          .includes(titleSearch.toLowerCase());

        // 3 Country match
        const countriesMatch =
          selectedCountries.length === 0
            ? true
            : selectedCountries.includes(job.location);

        // 4 type match
        const typesMatch =
          selectedTypes.length === 0
            ? true
            : selectedTypes.includes(job.type?.toLowerCase());

        return categoryMatch && titleMatch && countriesMatch && typesMatch;
      });

      if (loading) {
        return <p className="text-white pl-10">Loading jobs...</p>
      }


  return (
    <main className="h-auto w-full px-4 lg:px-10 pt-16 bg-amber-800">
        {filteredJobs.length === 0 ? (
            <p className="text-white">No jobs found.</p>
          ) : (
            filteredJobs.map((job) => (
              <button
                key={job.jobId}
                onClick={() => router.push(`/Jobdetails/${job.jobId}`)}
                className="hover:bg-amber-500 w-full h-[60px] rounded-full mb-3 px-6 flex justify-between items-center bg-amber-600 text-black">
                <span>{job.title}</span>
                <span className="text-sm opacity-70">
                  {job.location || 'View'}
                </span>
              </button>
            ))
          )
        }            
    </main>
  )
}

export default Joblist

