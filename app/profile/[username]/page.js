'use client'

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Edit, Mail, Phone, MapPin, Briefcase, GraduationCap } from "lucide-react"
import { signOut } from "next-auth/react";
import { useSession } from "next-auth/react";

export default function ProfilePage() {
    // const { username } = useParams()
    const router = useRouter()
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const { data: session, status } = useSession();

    const handleLogout = async () => {
      await signOut({
          callbackUrl: "/", // redirect after logout
      });
    };

    useEffect(() => {
      if (status === "loading") return;

      if (status === "unauthenticated") {
          router.push("/");
          return;
      }

      const fetchProfile = async () => {
        try {
          const res = await fetch(`/api/profile/${session.user.username}`)
          const data = await res.json()

          if (!data.success) {
              router.push("/") // profile not found
              return
          }

          setProfile(data.profile)
        } catch (err) {
        console.error(err)
        } finally {
        setLoading(false)
        }
      }

      fetchProfile()
    }, [status, session, router])

    if (status === "loading" || loading) {
        return <div className="p-10 text-center">Loading profile...</div>
    }

    if (!profile) {
        return <div className="p-10 text-center">Profile not found</div>
    }



  return (
    <main className="min-h-screen bg-gray-100 p-6">

      <div className="flex items-center mb-6 h-14 px-6">
        <button onClick={handleLogout} className="ml-auto bg-gray-200 h-10 sm:h-14 w-18 sm:w-fit text-black text-xs sm:text-base font-semibold border-0 rounded-xl items-center px-3 sm:px-8 hover:bg-gray-300">Log out</button>
      </div>

      <div className="max-w-5xl mb-10 mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* LEFT PROFILE SECTION */}
        <div className="md:col-span-1 bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center text-center">
          <img
            src={profile.picture}
            alt="profile"
            className="w-28 h-28 rounded-full mb-4"
          />

          <h2 className="text-xl font-semibold">{profile.username}</h2>
          <p className="text-sm text-gray-500">{profile.description}</p>

          <button
            className="mt-4 w-full flex items-center justify-center gap-2
                       rounded-xl border border-orange-500
                       px-4 py-2 text-orange-600
                       hover:bg-orange-500 hover:text-white
                       transition"
          >
            <Edit size={16} />
            Edit Profile
          </button>

          <div className="mt-6 space-y-3 text-sm text-gray-600 w-full text-left">
            <p className="flex items-center gap-2">
              <Mail size={16} /> {profile.email}
            </p>
            <p className="flex items-center gap-2">
              <Phone size={16} /> {profile.contact}
            </p>
            <p className="flex items-center gap-2">
              <MapPin size={16} /> {profile.country}
            </p>
          </div>
        </div>

        {/* RIGHT DETAILS SECTION */}
        <div className="md:col-span-2 space-y-6">

          {/* ABOUT */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-2">About</h3>
            <p className="text-gray-600 text-sm">
              {profile.about}
            </p>
          </div>

          {/* SKILLS */}
          {/* <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-3">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Git'].map(skill => (
                <span
                  key={skill}
                  className="px-3 py-1 text-sm bg-amber-100 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div> */}

          {/* EXPERIENCE */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Briefcase size={18} /> Experience
            </h3>
            <p className="text-sm text-gray-600">
              {profile.experience}
            </p>
          </div>

          {/* EDUCATION */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <GraduationCap size={18} /> Education
            </h3>
            <p className="text-sm text-gray-600">
              {profile.education}
            </p>
          </div>

        </div>

      </div>

      {/* removing this part cause right now application form is given by the company and we dont really need to track the jobs applied by the user right now */}
      
      {/* <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-1 bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center text-center">
            <div className="text-4xl mb-7">Applied for job</div>
            <div className="text-3xl">9999</div>
        </div>
        <div className="md:col-span-1 bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center text-center">
            <div className="text-4xl mb-7">Rejected</div>
            <div className="text-3xl">9000</div>
        </div>
      </div> */}

    </main>
  )
}









// its working but we can't change the username. I will recommend not to use this code for now use the simple one where edit option is not usable.

// 'use client'

// import { useEffect, useState } from "react"
// import { useParams, useRouter } from "next/navigation"
// import { Edit, Mail, Phone, MapPin, Briefcase, GraduationCap } from "lucide-react"
// // import Image from "next/image";
// // import clientPromise from "@/lib/mongodb";
// // import { notFound } from "next/navigation";

// export default function ProfilePage() {
//     const { username } = useParams()
//     const router = useRouter()

//     const [profile, setProfile] = useState(null)
//     const [loading, setLoading] = useState(true)
//     const [editMode, setEditMode] = useState(false)
//     const [formData, setFormData] = useState(null)

//     const handleSave = async () => {
//       try {
//         const res = await fetch(`/api/profile/${username}`, {
//           method: "PUT",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(formData),
//         })

//         const data = await res.json()
//         console.log("API RESPONSE:", data)


//         if (data.success) {
//           setProfile(data.updatedProfile)
//           setEditMode(false)
//         }
//       } catch (err) {
//         console.error(err)
//       }
//     }

//     useEffect(() => {
//       const fetchProfile = async () => {
//         try {
//           const res = await fetch(`/api/profile/${username}`)
//           const data = await res.json()

//           // if (!data.success) {
//           //     router.push("/") // profile not found
//           //     return
//           // }

//           setProfile(data.profile)
//           setFormData(data.profile)
//         } catch (err) {
//         console.error(err)
//         } finally {
//         setLoading(false)
//         }
//       }

//       if (username) fetchProfile()
//     }, [username])

//     if (loading) {
//         return <div className="p-10 text-center">Loading profile...</div>
//     }

//     if (!profile) {
//         return <div className="p-10 text-center">Profile not found</div>
//     }



//   return (
//     <main className="min-h-screen bg-gray-100 p-6">

//       <div className="flex items-center mb-6 h-14 px-6">
//         <button onClick={()=> router.push("/")} className="ml-auto bg-gray-200 h-10 sm:h-14 w-18 sm:w-fit text-black text-xs sm:text-base font-semibold border-0 rounded-xl items-center px-3 sm:px-8 hover:bg-gray-300">Log out</button>
//       </div>

//       <div className="max-w-5xl mb-10 mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

//         {/* LEFT PROFILE SECTION */}
//         <div className="md:col-span-1 bg-white rounded-2xl shadow-sm p-6
//                         flex flex-col items-center text-center">

//           <img
//             src={profile.picture}
//             alt="profile"
//             className="w-28 h-28 rounded-full mb-4"
//           />

//           {/* username */}
//           {editMode ? (
//             <input
//               value={formData.username}
//               disabled
//               onChange={(e)=> setFormData({ ...formData, username: e.target.value })}
//               className="border p-1 rounded"
//             />
//           ):(
//             <h2 className="text-xl font-semibold">{profile.username}</h2>
//           )}

//           {/* <h2 className="text-xl font-semibold">{profile.username}</h2> */}

//           {/* course */}
//           {editMode ? (
//             <input
//               value={formData.course}
//               onChange={(e)=> setFormData({ ...formData, course: e.target.value })}
//               className="border p-1 rounded"
//             />
//           ):(
//             <p className="text-sm text-gray-500">{profile.course}</p>
//           )}

//           {/* Edit button */}
//           <button
//             onClick={()=>{
//               if (editMode) {
//                 handleSave()
//               } else {
//                 setEditMode(true)
//               }
//             }}
//             className="mt-4 w-full flex items-center justify-center gap-2 rounded-xl border border-orange-500 px-4 py-2 text-orange-600 hover:bg-orange-500 hover:text-white transition"
//           >
//             {editMode ? "Save Changes" : "Edit Profile"}
//           </button>


//           <div className="mt-6 space-y-3 text-sm text-gray-600 w-full text-left">
            
//             {/* email */}
//             {editMode ? (
//               <input
//                 value={formData.email}
//                 onChange={(e)=> setFormData({ ...formData, email: e.target.value })}
//                 className="border p-1 rounded"
//               />
//             ):(
//               <p className="flex items-center gap-2">
//                 <Mail size={16} /> {profile.email}
//               </p>
//             )}

//             {/* contact */}
//             {editMode ? (
//               <input
//                 value={formData.contact}
//                 onChange={(e)=> setFormData({ ...formData, contact: e.target.value })}
//                 className="border p-1 rounded"
//               />
//             ):(
//               <p className="flex items-center gap-2">
//                 <Phone size={16} /> {profile.contact}
//               </p>
//             )}            

//             {/* country */}
//             {editMode ? (
//               <input
//                 value={formData.country}
//                 onChange={(e)=> setFormData({ ...formData, country: e.target.value })}
//                 className="border p-1 rounded"
//               />
//             ):(
//               <p className="flex items-center gap-2">
//                 <MapPin size={16} /> {profile.country}
//               </p>              
//             )}
//           </div>
//         </div>

//         {/* RIGHT DETAILS SECTION */}
//         <div className="md:col-span-2 space-y-6">

//           {/* ABOUT */}
//           <div className="bg-white rounded-2xl shadow-sm p-6">
//             <h3 className="text-lg font-semibold mb-2">About</h3>

//             {editMode ? (
//               <textarea
//                 value={formData.about}
//                 onChange={(e)=> setFormData({ ...formData, about: e.target.value })}
//                 className="border p-1 rounded"
//                 rows={4}
//               />
//             ):(
//               <p className="text-gray-600 text-sm">
//                 {profile.about}
//               </p>
//             )}
//           </div>

//           {/* SKILLS */}
//           {/* <div className="bg-white rounded-2xl shadow-sm p-6">
//             <h3 className="text-lg font-semibold mb-3">Skills</h3>
//             <div className="flex flex-wrap gap-2">
//               {['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Git'].map(skill => (
//                 <span
//                   key={skill}
//                   className="px-3 py-1 text-sm bg-amber-100 rounded-full"
//                 >
//                   {skill}
//                 </span>
//               ))}
//             </div>
//           </div> */}

//           {/* EXPERIENCE */}
//           <div className="bg-white rounded-2xl shadow-sm p-6">
//             <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
//               <Briefcase size={18} /> Experience
//             </h3>

//             {editMode ? (
//               <textarea
//                 value={formData.experience}
//                 onChange={(e) =>
//                   setFormData({ ...formData, experience: e.target.value })
//                 }
//                 className="w-full border p-2 rounded text-sm"
//                 rows={4}
//               />
//             ) : (
//               <p className="text-sm text-gray-600">
//                 {profile.experience}
//               </p>
//             )}
//           </div>

//           {/* EDUCATION */}
//           <div className="bg-white rounded-2xl shadow-sm p-6">
//             <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
//               <GraduationCap size={18} /> Education
//             </h3>

//             {editMode ? (
//               <textarea
//                 value={formData.education}
//                 onChange={(e) =>
//                   setFormData({ ...formData, education: e.target.value })
//                 }
//                 className="w-full border p-2 rounded text-sm"
//                 rows={4}
//               />
//             ) : (
//               <p className="text-sm text-gray-600">
//                 {profile.education}
//               </p>
//             )}
//           </div>

//         </div>

//       </div>

//       {/* removing this part cause right now application form is given by the company and we dont really need to track the jobs applied by the user right now */}
      
//       {/* <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div className="md:col-span-1 bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center text-center">
//             <div className="text-4xl mb-7">Applied for job</div>
//             <div className="text-3xl">9999</div>
//         </div>
//         <div className="md:col-span-1 bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center text-center">
//             <div className="text-4xl mb-7">Rejected</div>
//             <div className="text-3xl">9000</div>
//         </div>
//       </div> */}
//     </main>
//   )
// }