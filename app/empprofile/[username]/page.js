'use client'

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Edit, Mail, Phone, MapPin, Briefcase, GraduationCap } from "lucide-react"
import { signOut } from "next-auth/react";
import { useSession } from "next-auth/react";


export default function EmpProfilePage() {
    // const { username } = useParams()
    const router = useRouter()
    const [empprofile, setEmpprofile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [totalJobs, setTotalJobs] = useState(0)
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

        const fetchEmpprofile = async () => {
            try {
            const res = await fetch(`/api/empprofile/${session.user.username}`)
            const data = await res.json()

            if (!data.success) {
                router.push("/") // empprofile not found
                return
            }

            setEmpprofile(data.empprofile)
            setTotalJobs(data.totalJobs)
            } catch (err) {
            console.error(err)
            } finally {
            setLoading(false)
            }
        }

        fetchEmpprofile()
    }, [status, session, router])

    if (status === "loading" || loading) {
        return <div className="p-10 text-center">Loading profile...</div>
    }

    if (!empprofile) {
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
                src={empprofile.picture}
                alt="empprofile"
                className="w-28 h-28 rounded-full mb-4"
                />

                <h2 className="text-xl font-semibold">{empprofile.username}</h2>
                <p className="text-sm text-gray-500">{empprofile.description}</p>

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
                    <Mail size={16} /> {empprofile.email}
                </p>
                <p className="flex items-center gap-2">
                    <Phone size={16} /> {empprofile.contact}
                </p>
                <p className="flex items-center gap-2">
                    <MapPin size={16} /> {empprofile.country}
                </p>
                </div>
            </div>

            {/* RIGHT DETAILS SECTION */}
            <div className="md:col-span-2 space-y-6">

                {/* ABOUT */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-2">About</h3>
                <p className="text-gray-600 text-sm">
                    {empprofile.about}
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
                    {empprofile.experience}
                </p>
                </div>

                {/* company details */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <Briefcase size={18} /> Company Details
                </h3>
                <p className="text-sm text-gray-600">
                    {empprofile.company_details}
                </p>
                </div>

                {/* EDUCATION */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <GraduationCap size={18} /> Education
                </h3>
                <p className="text-sm text-gray-600">
                    {empprofile.education}
                </p>
                </div>

            </div>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 gap-6">
            <div className="md:col-span-1 bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center text-center" onClick={()=> router.push("/Jobposted")}>
                <div className="text-4xl mb-7">Jobs Posted</div>
                <div className="text-3xl">{totalJobs}</div>
            </div>
            {/* <div className="md:col-span-1 bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center text-center">
                <div className="text-4xl mb-7">Recruited</div>
                <div className="text-3xl">999</div>
            </div> */}
        </div>
    </main>
  )
}
