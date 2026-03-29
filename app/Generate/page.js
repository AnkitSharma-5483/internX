"use client";

import { useRouter } from 'next/navigation';
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useSearchParams } from "next/navigation";

const Generate = () => {
  const router = useRouter()

  const searchParams = useSearchParams() // returns 'Ankit' as username when we search this on  http://localhost:3000/generate?username=Ankit

  const [username, setUsername] = useState(searchParams.get('username'));
  const [course, setCourse] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [country, setCountry] = useState("");
  const [picture, setPicture] = useState("");
  const [about, setAbout] = useState("");
  const [skills, setSkills] = useState("");
  const [education, setEducation] = useState("");
  const [experience, setExperience] = useState("");
  

  const submitlinks = async () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "course": course,
      "username": username,
      "email": email,
      "contact": contact,
      "country": country,
      "picture": picture, 
      "about": about,
      "skills": skills,
      "education": education, 
      "experience": experience, 
    });

    console.log(raw)

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    const r = await fetch("/api/Generate", requestOptions)
    const result = await r.json()
    if(result.success){
      toast.success(result.message)
      toast.success(result.extraMessage)

      // 🔥 redirect AFTER success
      setTimeout(() => {
        router.push("/");
      }, 4500); // optional delay so toast is visible
    }
    else{
      toast.error(result.message)
    }
    setUsername("")
    setCourse("")
    setEmail("")
    setContact("")
    setCountry("")
    setPicture("")
    setAbout("")
    setSkills("")
    setEducation("")   
    setExperience("")    
    
  };

  return (
    <div className="flex justify-center lg:pl-[9rem] lg:pr-[9rem] xl:pl-[14rem] xl:pr-[14rem] bg-blue-400">
      <div className="flex items-center  min-h-screen bg-blue-400">
        <div className="pt-40 w-full max-w-2xl bg-white rounded-2xl shadow-md p-8 text-center">
          {/* Logo / Heading */}
          <h1 className="text-3xl font-bold mb-10 text-gray-900">
            Generate your internX
          </h1>

          <div className="grid grid-cols-2 gap-2 w-full">
            <input
              type="text"
              value={username || ""}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="text"
              value={course || ""}
              onChange={(e) => setCourse(e.target.value)}
              placeholder="Course"
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="text"
              value={email || ""}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="text"
              value={contact || ""}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Contact"
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="text"
              value={country || ""}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="Country"
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="url"
              value={picture || ""}
              onChange={(e) => setPicture(e.target.value)}
              placeholder="Picture"
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          
          <textarea
            name="About"
            value={about || ""}
            onChange={(e) => setAbout(e.target.value)}
            placeholder="About"
            className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          {/* <textarea
            name="Skills"
            value={skills || ""}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="Skills"
            className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          /> */}
          <textarea
            name="Experience"
            value={experience || ""}
            onChange={(e) => setExperience(e.target.value)}
            placeholder="Experience"
            className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <textarea
            name="Education"
            value={education || ""}
            onChange={(e) => setEducation(e.target.value)}
            placeholder="Education"
            className="w-full p-3 mb-8 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />


          {/* Continue Button */}
          <button
            disabled={!username || !picture || !about}
            onClick={()=> {submitlinks()}}
            className={`w-full py-3 mb-4 rounded-lg font-medium transition ${
              username && picture && about
                ? "bg-green-500 text-white hover:bg-green-600"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Continue
          </button>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Generate;









// solve this automatically getting email




// "use client";

// import { useRouter } from 'next/navigation';
// import { useEffect, useState } from "react";
// import { ToastContainer, toast } from "react-toastify";
// import { useSearchParams } from "next/navigation";

// const Generate = () => {
//   const router = useRouter()

//   const searchParams = useSearchParams() // returns 'Ankit' as username when we search this on  http://localhost:3000/generate?username=Ankit

//   const [username, setUsername] = useState(searchParams.get('username'));
//   const [course, setCourse] = useState("");
//   const [email, setEmail] = useState("");
//   const [contact, setContact] = useState("");
//   const [country, setCountry] = useState("");
//   const [picture, setPicture] = useState("");
//   const [about, setAbout] = useState("");
//   const [skills, setSkills] = useState("");
//   const [education, setEducation] = useState("");
//   const [experience, setExperience] = useState("");


//   const submitlinks = async () => {
//     const myHeaders = new Headers();
//     myHeaders.append("Content-Type", "application/json");

//     const raw = JSON.stringify({
//       "email": email,
//       "course": course,
//       "username": username,
//       "contact": contact,
//       "country": country,
//       "picture": picture, 
//       "about": about,
//       "skills": skills,
//       "education": education, 
//       "experience": experience, 
//     });

//     console.log(raw)

//     const requestOptions = {
//       method: "POST",
//       headers: myHeaders,
//       body: raw,
//       redirect: "follow",
//     };

//     const r = await fetch("/api/Generate", requestOptions)
//     const result = await r.json()
//     if(result.success){
//       toast.success(result.message)
//       toast.success(result.extraMessage)

//       // 🔥 redirect AFTER success
//       setTimeout(() => {
//         router.push("/");
//       }, 4500); // optional delay so toast is visible
//     }
//     else{
//       toast.error(result.message)
//     }
//     setUsername("")
//     setCourse("")
//     setEmail("")
//     setContact("")
//     setCountry("")
//     setPicture("")
//     setAbout("")
//     setSkills("")
//     setEducation("")   
//     setExperience("")    
    
//   };

//   useEffect(() => {
//         const fetchEmail = async () => {
//           try {
//             const res = await fetch(`/api/Generate`)
//             const data = await res.json()  
            
//             setEmail(data.email)
//           } catch (err) {
//           console.error(err)
//           }
//         }
  
//         if (email) fetchEmail()
//       },)

//   return (
//     <div className="flex justify-center lg:pl-[9rem] lg:pr-[9rem] xl:pl-[14rem] xl:pr-[14rem] bg-blue-400">
//       <div className="flex items-center  min-h-screen bg-blue-400">
//         <div className="pt-40 w-full max-w-2xl bg-white rounded-2xl shadow-md p-8 text-center">
//           {/* Logo / Heading */}
//           <h1 className="text-3xl font-bold mb-10 text-gray-900">
//             Generate your internX
//           </h1>

//           <div className="grid grid-cols-2 gap-2 w-full">
//             <input
//               type="text"
//               value={username || ""}
//               onChange={(e) => setUsername(e.target.value)}
//               placeholder="Username"
//               className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//             />
//             <input
//               type="text"
//               value={course || ""}
//               onChange={(e) => setCourse(e.target.value)}
//               placeholder="Course"
//               className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//             />
//             <input
//               type="text"
//               value={email.email}
//               readOnly
//               className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//             />
//             <input
//               type="text"
//               value={contact || ""}
//               onChange={(e) => setContact(e.target.value)}
//               placeholder="Contact"
//               className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//             />
//             <input
//               type="text"
//               value={country || ""}
//               onChange={(e) => setCountry(e.target.value)}
//               placeholder="Country"
//               className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//             />
//             <input
//               type="url"
//               value={picture || ""}
//               onChange={(e) => setPicture(e.target.value)}
//               placeholder="Picture"
//               className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//             />
//           </div>
          
//           <textarea
//             name="About"
//             value={about || ""}
//             onChange={(e) => setAbout(e.target.value)}
//             placeholder="About"
//             className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//           />
//           {/* <textarea
//             name="Skills"
//             value={skills || ""}
//             onChange={(e) => setSkills(e.target.value)}
//             placeholder="Skills"
//             className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//           /> */}
//           <textarea
//             name="Experience"
//             value={experience || ""}
//             onChange={(e) => setExperience(e.target.value)}
//             placeholder="Experience"
//             className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//           />
//           <textarea
//             name="Education"
//             value={education || ""}
//             onChange={(e) => setEducation(e.target.value)}
//             placeholder="Education"
//             className="w-full p-3 mb-8 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//           />


//           {/* Continue Button */}
//           <button
//             disabled={!username || !picture || !about}
//             onClick={()=> {submitlinks()}}
//             className={`w-full py-3 mb-4 rounded-lg font-medium transition ${
//               username && picture && about
//                 ? "bg-green-500 text-white hover:bg-green-600"
//                 : "bg-gray-200 text-gray-400 cursor-not-allowed"
//             }`}
//           >
//             Continue
//           </button>
//         </div>
//       </div>
//       <ToastContainer />
//     </div>
//   );
// };

// export default Generate;
