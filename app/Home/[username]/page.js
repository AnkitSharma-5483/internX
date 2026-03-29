'use client'

import Header from '@/components/Header'
import Joblist from '@/components/Joblist'
import Sidebar from '@/components/Sidebar'
import React, { useEffect, useState } from 'react'
import { useRouter } from "next/navigation"
import { signOut } from "next-auth/react";
import { useSession } from "next-auth/react";


export default function Homepage() {
    const [selectedCategory, setSelectedCategory] = useState("");
    const [titleSearch, setTitleSearch] = useState("");
    const [selectedCountries, setSelectedCountries] = useState([]);
    const [selectedTypes, setSelectedTypes] = useState([]);
    const router = useRouter()
    // const { username } = useParams();

    const [home, setHome] = useState(null)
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
        
        const fetchHome = async () => {
            try {
            const res = await fetch(`/api/Home/${session.user.username}`)
            const data = await res.json()

            if (!data.success) {
                router.push("/") // Home not found
                return
            }

            setHome(data.home)
            } catch (err) {
            console.error(err)
            } finally {
            setLoading(false)
            }
        }

        fetchHome();
    },[status, session, router]);

    if (status === "loading" || loading) {
        return <div className="p-10 text-center">Loading home...</div>
    }

    if (!home) {
        return <div className="p-10 text-center">Home not found</div>
    }

  return (
    <main className='h-auto w-full bg-[#fff4e8]'>
        <div className="flex pt-3 gap-5 items-center h-16 px-6">
          <button onClick={()=> router.push(`/profile/${session.user.username}`)} className="ml-auto bg-white h-14 w-14 rounded-4xl"><img className=' rounded-4xl' src={home.picture} alt="" /></button>
          <button onClick={handleLogout} className="bg-gray-200 h-10 sm:h-14 w-18 sm:w-fit text-black text-xs sm:text-base font-semibold border-0 rounded-xl items-center px-3 sm:px-8 hover:bg-gray-300">Log out</button>
        </div>
        <Header 
            selectedCategory={selectedCategory} 
            setSelectedCategory={setSelectedCategory} 
            titleSearch={titleSearch}
            setTitleSearch={setTitleSearch}
        />
        <div className="md:flex">
            <Sidebar 
                selectedCategory={selectedCategory}
                selectedCountries={selectedCountries}
                setSelectedCountries={setSelectedCountries}
                selectedTypes={selectedTypes}
                setSelectedTypes={setSelectedTypes}
                />
            <Joblist 
                selectedCategory={selectedCategory}
                titleSearch={titleSearch}
                selectedCountries={selectedCountries}
                selectedTypes={selectedTypes}
            />
        </div>
    </main>
  )
}




// --------------------------------------------------------------------------------------------------------------------------------------------------

// ✔ Removed useParams() (not safe for auth)
// ✔ Wait for session before fetching
// ✔ Use session.user.username
// ✔ Prevent page load when not authenticated
// ✔ Clean logout

// User CANNOT manually visit /Home/otherUser
// Page only loads if authenticated
// Logout fully destroys session
// No race condition between session + fetch

// Login → NextAuth session
// Homepage → useSession()
// Logout → signOut()