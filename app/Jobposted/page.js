// 'use client'

// import React, { useEffect, useState } from 'react'
// import { useRouter } from 'next/navigation'
// import Image from 'next/image'

// const Jobposted = () => {
//   const router = useRouter()

//   const [jobs, setJobs] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState(null)

//   const deleteJob = async (e,jobId) => {
//     e.stopPropagation() // prevent navigating to job details
//     const employeeId = localStorage.getItem("employeeId")

//     if (!employeeId) {
//       alert("You are not logged in")
//       return
//     }

//     const confirmDelete = confirm("Are you sure you want to delete this job?")
//     if (!confirmDelete) return
    
//     try{
//       const res = await fetch(`/api/Jobposted?employeeId=${employeeId}&jobId=${jobId}`, {method: 'DELETE',})
      
//       const data = await res.json()

//       if (!res.ok || !data.success) {
//         throw new Error(data.message || 'Failed to delete job')
//       }
//       setJobs((prevJobs) => prevJobs.filter((job) => job.jobId !== jobId))
//     } catch (err) {
//       console.error(err)
//       alert(err.message)
//     }
//   }

//   useEffect(() => {
//     const fetchJobs = async () => {
//       try {
//         const employeeId = localStorage.getItem('employeeId')

//         if (!employeeId) {
//             throw new Error('Employee not logged in')
//         }

//         const res = await fetch( `/api/Jobposted?employeeId=${employeeId}`)

//         if (!res.ok) {
//           throw new Error('Failed to fetch jobs')
//         }

//         const data = await res.json()
//         setJobs(data.jobs || [])
//       } catch (err) {
//         setError(err.message)
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchJobs()
//   }, [])

//   if (loading) {
//     return <p className="text-white pl-10 pt-10">Loading jobs...</p>
//   }

//   if (error) {
//     return <p className="text-red-400 pl-10 pt-10">{error}</p>
//   }

//   return (
//     <main className="min-h-screen w-full px-4 md:px-10 pt-16 bg-amber-800">
//       <h1 className="text-2xl font-bold text-white mb-6">
//         Jobs Posted by You
//       </h1>

//       {jobs.length === 0 ? (
//         <p className="text-white">No jobs found.</p>
//       ) : (
//         <div className="space-y-3">
//           {jobs.map((job) => (
//             <button
//               key={job.jobId}
//               onClick={() => router.push(`/Jobdetails/${job.jobId}`)}
//               className="hover:bg-amber-500 w-full h-[60px] gap-5 rounded-full px-6 flex items-center bg-amber-600 text-black font-medium">
//               {/* <div className=""></div> */}
//               <span>{job.title}</span>
//               <span className="text-sm ml-auto opacity-70">
//                 {job.location || 'View'}
//               </span>
//               <div onClick={(e) => deleteJob(e, job.jobId)} className="">
//                 <Image width={20} height={20} src="/delete.svg" alt="" />
//               </div>
//             </button>
//           ))}
//         </div>
//       )}
//     </main>
//   )
// }

// export default Jobposted












// 'use client'

// import React, { useEffect, useState } from 'react'
// import { useRouter } from 'next/navigation'
// import Image from 'next/image'

// const Jobposted = () => {
//   const router = useRouter()

//   const [jobs, setJobs] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState(null)

//   // ======================
//   // DELETE JOB
//   // ======================
//   const deleteJob = async (e, jobId) => {
//     e.stopPropagation()

//     const confirmDelete = confirm("Are you sure you want to delete this job?")
//     if (!confirmDelete) return

//     try {
//       const res = await fetch(`/api/Jobposted?jobId=${jobId}`, {
//         method: "DELETE"
//       })

//       const data = await res.json()

//       if (!res.ok || !data.success) {
//         throw new Error(data.message || "Failed to delete job")
//       }

//       // Remove job from UI
//       setJobs(prev => prev.filter(job => job.jobId !== jobId))

//     } catch (err) {
//       console.error(err)
//       alert(err.message)
//     }
//   }

//   // ======================
//   // FETCH JOBS
//   // ======================
//   useEffect(() => {
//     const fetchJobs = async () => {
//       try {
//         const res = await fetch("/api/Jobposted")

//         if (!res.ok) {
//           throw new Error("Failed to fetch jobs")
//         }

//         const data = await res.json()
//         setJobs(data.jobs || [])

//       } catch (err) {
//         setError(err.message)
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchJobs()
//   }, [])

//   if (loading) {
//     return <p className="text-white pl-10 pt-10">Loading jobs...</p>
//   }

//   if (error) {
//     return <p className="text-red-400 pl-10 pt-10">{error}</p>
//   }

//   return (
//     <main className="min-h-screen w-full px-4 md:px-10 pt-16 bg-amber-800">
//       <h1 className="text-2xl font-bold text-white mb-6">
//         Jobs Posted by You
//       </h1>

//       {jobs.length === 0 ? (
//         <p className="text-white">No jobs found.</p>
//       ) : (
//         <div className="space-y-3">
//           {jobs.map((job) => (
//             <button
//               key={job.jobId}
//               onClick={() => router.push(`/Jobdetails/${job.jobId}`)}
//               className="hover:bg-amber-500 w-full h-[60px] gap-5 rounded-full px-6 flex items-center bg-amber-600 text-black font-medium"
//             >
//               <span>{job.title}</span>

//               <span className="text-sm ml-auto opacity-70">
//                 {job.location || "View"}
//               </span>

//               <div
//                 onClick={(e) => deleteJob(e, job.jobId)}
//                 className="ml-4"
//               >
//                 <Image
//                   width={20}
//                   height={20}
//                   src="/delete.svg"
//                   alt="Delete job"
//                 />
//               </div>
//             </button>
//           ))}
//         </div>
//       )}
//     </main>
//   )
// }

// export default Jobposted























// const deletePassword = async (id) => {
//         console.log("Deleting password with id", id)
//         let c = confirm("Do you want to delete this password?")
//         if(c){
//             setPasswordArray(passwordArray.filter(item=>item.id !== id))
//             await fetch("http://localhost:3000/", {method: "DELETE", headers: {"Content-Type": "application/json"},body: JSON.stringify({id}) })

//             // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item=>item.id !== id)))
//             toast('Password Deleted Succesfully!', {
//             position: "top-right",
//             autoClose: 5000,
//             hideProgressBar: false,
//             closeOnClick: false,
//             pauseOnHover: true,
//             draggable: true,
//             progress: undefined,
//             theme: "dark",
//             transition: Bounce,
//         });
//         }
//     }











'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

const Jobposted = () => {
  const router = useRouter()

  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const deleteJob = async (e,jobId) => {
    e.stopPropagation() // prevent navigating to job details
    const employeeId = localStorage.getItem("employeeId")

    if (!employeeId) {
      alert("You are not logged in")
      return
    }

    const confirmDelete = confirm("Are you sure you want to delete this job?")
    if (!confirmDelete) return
    
    try{
      const res = await fetch(`/api/Jobposted?jobId=${jobId}`, {method: 'DELETE',})
      
      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to delete job')
      }
      setJobs((prevJobs) => prevJobs.filter((job) => job.jobId !== jobId))
    } catch (err) {
      console.error(err)
      alert(err.message)
    }
  }

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const employeeId = localStorage.getItem('employeeId')

        if (!employeeId) {
            throw new Error('Employee not logged in')
        }

        const res = await fetch( `/api/Jobposted?employeeId=${employeeId}`)

        if (!res.ok) {
          throw new Error('Failed to fetch jobs')
        }

        const data = await res.json()
        setJobs(data.jobs || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchJobs()
  }, [])

  if (loading) {
    return <p className="text-white pl-10 pt-10">Loading jobs...</p>
  }

  if (error) {
    return <p className="text-red-400 pl-10 pt-10">{error}</p>
  }

  return (
    <main className="min-h-screen w-full px-4 md:px-10 pt-16 bg-amber-800">
      <h1 className="text-2xl font-bold text-white mb-6">
        Jobs Posted by You
      </h1>

      {jobs.length === 0 ? (
        <p className="text-white">No jobs found.</p>
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => (
            <button
              key={job.jobId}
              onClick={() => router.push(`/Jobdetails/${job.jobId}`)}
              className="hover:bg-amber-500 w-full h-[60px] gap-5 rounded-full px-6 flex items-center bg-amber-600 text-black font-medium">
              {/* <div className=""></div> */}
              <span>{job.title}</span>
              <span className="text-sm ml-auto opacity-70">
                {job.location || 'View'}
              </span>
              <div onClick={(e) => deleteJob(e, job.jobId)} className="">
                <Image width={20} height={20} src="/delete.svg" alt="" />
              </div>
            </button>
          ))}
        </div>
      )}
    </main>
  )
}

export default Jobposted





// const deletePassword = async (id) => {
//         console.log("Deleting password with id", id)
//         let c = confirm("Do you want to delete this password?")
//         if(c){
//             setPasswordArray(passwordArray.filter(item=>item.id !== id))
//             await fetch("http://localhost:3000/", {method: "DELETE", headers: {"Content-Type": "application/json"},body: JSON.stringify({id}) })

//             // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item=>item.id !== id)))
//             toast('Password Deleted Succesfully!', {
//             position: "top-right",
//             autoClose: 5000,
//             hideProgressBar: false,
//             closeOnClick: false,
//             pauseOnHover: true,
//             draggable: true,
//             progress: undefined,
//             theme: "dark",
//             transition: Bounce,
//         });
//         }
//     }


