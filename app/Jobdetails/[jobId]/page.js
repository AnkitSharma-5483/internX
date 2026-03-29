'use client'

import { useEffect, useState } from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"


export default function JobDetailsPage() {
    const { jobId } = useParams()
    const router = useRouter()

    const [jobdetails, setJobdetails] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
      if (!jobId) return
      
      const fetchJobdetails = async () => {
          try {
          const res = await fetch(`/api/Jobdetails/${jobId}`)
          const data = await res.json()

          if (!res.ok || !data.success) {
            router.push("/") // redirect if not found
            return
          }

          setJobdetails(data.jobdetails)
          } catch (err) {
          console.error(err)
          } finally {
          setLoading(false)
          }
      }

      if (jobId) fetchJobdetails()
    }, [jobId])

    if (loading) {
        return <div className="p-10 text-center">Loading Job details...</div>
    }

    if (!jobdetails) {
        return <div className="p-10 text-center">Job details not found</div>
    }

  return (
    <div className="job-container max-h-400 flex gap-[30px] p-[40px] bg-[#faf7f2] md:flex-row flex-col">
      {/* LEFT CONTENT */}
        <div className="job-main flex-3 bg-[#ffffff] rounded-3xl p-[30px] border">
            {/* <p className="breadcrumb text-md text-[#888]">
            Back to Remote Jobs / Software Development
            </p> */}

            <h1 className="job-title my-4 font-bold text-4xl">
                {jobdetails.title}
            </h1>

            <div className="job-meta grid grid-cols-1 sm:flex gap-5 text-sm text-[#555] mb-[15px]">
                <span>📅 {new Date(jobdetails.createdAt).toLocaleDateString()}</span>
                <span>💰 ${jobdetails.salary}/ hour</span>
                <span>📍 {jobdetails.location}</span>
            </div>

            <p className="job-warning text-[#a94442] italic mb-5">
            *Note:- {jobdetails.note}
            </p>

            <section className="mt-10 mb-15">
                <p className="mb-15">
                    {jobdetails.description}
                </p>
                <div className="text-lg mb-3 font-bold">Requirements</div>
                <p>
                    {jobdetails.requirements}
                </p>
            </section>

            <div className="">
                <div className="text-xl m-5 font-bold">About The Company</div>
                <div className="bg-amber-200 rounded-2xl p-5">
                    <p className="mb-4 text-3xl font-bold">
                        <Link className="underline" href={jobdetails.company_website}>
                            {jobdetails.company_name}
                        </Link>
                    </p>
                    <p>{jobdetails.tag_line}</p>
                </div>
            </div>
        </div>

      {/* RIGHT SIDEBAR */}
      <div className="job-sidebar flex-1">
        <div className="job-card sticky top-8 bg-white p-6 rounded-lg shadow-md">
          <h3 className="mb-3">{jobdetails.title}</h3>
          <p className="company text-gray-500 mb-4">@{jobdetails.company_name}</p>

          <div className="card-info mb-6">
            <p><strong>Salary:</strong> ${jobdetails.salary}/ hour</p>
            <p><strong>Job Type:</strong> {jobdetails.type}</p>
            <p><strong>Location:</strong> {jobdetails.location}</p>
            <p><strong>Deadline:</strong> {jobdetails.deadline}</p>
          </div>

          <button className="apply-btn w-full p-3 bg-[#7a3df0] hover:bg-[#5f2cd8] text-white rounded-md text-base cursor-pointer hover:opacity-90 active:scale-[0.98] transition">
            <Link href={jobdetails.applyLink}>
              Apply for this position →
            </Link>
          </button>
        </div>
      </div>
    </div>
  );
};


