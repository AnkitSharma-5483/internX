// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { FcGoogle } from "react-icons/fc";
// import { FaApple } from "react-icons/fa";
// import  Link  from "next/link";


// const Signup = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [emailError, setEmailError] = useState("");
//   const [passwordError, setPasswordError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const router = useRouter();

//   const handleSignup = async (e) => {
//     e.preventDefault();
//     setLoading(true);
    
//     // Clear previous errors
//     setEmailError("");
//     setPasswordError("");
    
//     try {
//       const res = await fetch("/api/SignUp", {
//         method: "POST",
//         headers: {"Content-Type": "application/json",},
//         body: JSON.stringify({                  // Converts JS object → JSON string.
//           "email": email,
//           "password": password
//         }),
//       });

//       const data = await res.json();       // Converts server response into usable JS object.

//       if (!data.success) {

//         // If backend sends multiple errors
//         if (data.errors){
//           if (data.errors.email) setEmailError(data.errors.email);
//           if (data.errors.password) setPasswordError(data.errors.password);
//         }

//         // If backend sends single message
//         else {
//           setEmailError(data.message);
//         }
        
//         setLoading(false);
//         return;
//       }

//       // ✅ success → redirect
//       router.push("/Generate");

//     } 
//     catch (error) {
//       alert("Something went wrong");
//     }
//     finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex justify-center lg:justify-between lg:pl-[9rem] xl:pl-[14rem] gap-5 sm:gap-[3rem bg-[#d5a334]">
//       <div className="flex items-center min-h-screen bg-[#d5a334]">
//         <div className="pt-40 w-full max-w-md bg-white rounded-2xl shadow-md p-8 text-center">
//           {/* Logo / Heading */}
//           <h1 className="text-3xl font-bold mb-2 text-gray-900">Join internX</h1>
//           <p className="text-gray-500 mb-6">Sign up for free!</p>


//           {emailError && (
//             <p className="text-red-500 text-sm mt-1 text-left">
//               {emailError}
//             </p>
//           )}

//           {/* Email Input */}
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => {
//               setEmail(e.target.value),
//               setEmailError(""); // clear error while typing
//             }}
//             placeholder="Email"
//             className={`w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 ${
//               emailError
//               ?"border-red-500 focus:ring-red-500"
//               :"border-gray-300 focus:ring-green-500"
//             }`}
//           />


//           {passwordError && (
//             <p className="text-red-500 text-sm mt-1 text-left">
//               {passwordError}
//             </p>
//           )}

//           {/* Password Input */}
//           <input
//             type="text"
//             value={password}
//             onChange={(e) => {
//               setPassword(e.target.value),
//               setPasswordError(""); // clear error while typing
//             }}
//             placeholder="Password"
//             className={`w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 ${
//               passwordError
//               ?"border-red-500 focus:ring-red-500"
//               :"border-gray-300 focus:ring-green-500"
//             }`}
//           />

//           {/* Continue Button */}
//           <button
//             onClick={handleSignup}
//             disabled={!email || !password || loading}
//             className={`w-full py-3 mb-4 rounded-lg font-medium transition ${
//               email && password
//                 ? "bg-green-500 text-white hover:bg-green-600"
//                 : "bg-gray-200 text-gray-400 cursor-not-allowed"
//             }`}
//           >
//             {loading ? "Signing up..." : "Continue"}
//           </button>

//           {/* Terms and Conditions */}
//           <p className="text-xs text-gray-500 mb-4">
//             By clicking <strong>Create account</strong>, you agree to internX{" "}
//             <a href="#" className="text-green-600 underline">
//               privacy notice
//             </a>
//             ,{" "}
//             <a href="#" className="text-green-600 underline">
//               T&Cs
//             </a>
//             , and to receive offers, news and updates.
//           </p>

//           {/* OR Divider */}
//           <div className="flex items-center mb-4">
//             <div className="flex-1 h-px bg-gray-300"></div>
//             <span className="px-3 text-gray-500 text-sm">OR</span>
//             <div className="flex-1 h-px bg-gray-300"></div>
//           </div>

//           {/* Google Signup */}
//           <button className="w-full flex items-center justify-center gap-2 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 transition mb-3">
//             <FcGoogle className="text-xl" />
//             <span>Continue with Google</span>
//           </button>

//           {/* Apple Signup */}
//           <button className="w-full flex items-center justify-center gap-2 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 transition mb-3">
//             <FaApple className="text-xl" />
//             <span>Continue with Apple</span>
//           </button>

//           {/* Login Link */}
//           <p className="text-sm text-gray-600 mt-4">
//             Already have an account?{" "}
//             <Link href="/LogIn" className="text-purple-600 font-medium hover:underline">
//               Log in
//             </Link>
//           </p>
//         </div>
//       </div>
//       <div className="hidden lg:block h-screen w-[50%] overflow-hidden"><img className="h-full w-full object-cover" src="https://linktr.ee/universal-login/assets/banner-signup-desktop-Dq7usIXX.webp" alt="" /></div>
//     </div>
//   );
// };

// export default Signup;






"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import  Link  from "next/link";
import { signIn } from "next-auth/react";



const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Clear previous errors
    setEmailError("");
    setPasswordError("");
    
    try {
      const res = await fetch("/api/SignUp", {
        method: "POST",
        headers: {"Content-Type": "application/json",},
        body: JSON.stringify({                  // Converts JS object → JSON string.
          "email": email,
          "password": password
        }),
      });

      const data = await res.json();       // Converts server response into usable JS object.

      if (!data.success) {

        // If backend sends multiple errors
        if (data.errors){
          if (data.errors.email) setEmailError(data.errors.email);
          if (data.errors.password) setPasswordError(data.errors.password);
        }

        // If backend sends single message
        else {
          setEmailError(data.message);
        }
        
        setLoading(false);
        return;
      }

      await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      // ✅ success → redirect
      router.push("/Generate");

    } 
    catch (error) {
      alert("Something went wrong");
    }
    finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center lg:justify-between lg:pl-[9rem] xl:pl-[14rem] gap-5 sm:gap-[3rem bg-[#d5a334]">
      <div className="flex items-center min-h-screen bg-[#d5a334]">
        <div className="pt-40 w-full max-w-md bg-white rounded-2xl shadow-md p-8 text-center">
          {/* Logo / Heading */}
          <h1 className="text-3xl font-bold mb-2 text-gray-900">Join internX</h1>
          <p className="text-gray-500 mb-6">Sign up for free!</p>


          {emailError && (
            <p className="text-red-500 text-sm mt-1 text-left">
              {emailError}
            </p>
          )}

          {/* Email Input */}
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value),
              setEmailError(""); // clear error while typing
            }}
            placeholder="Email"
            className={`w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 ${
              emailError
              ?"border-red-500 focus:ring-red-500"
              :"border-gray-300 focus:ring-green-500"
            }`}
          />


          {passwordError && (
            <p className="text-red-500 text-sm mt-1 text-left">
              {passwordError}
            </p>
          )}

          {/* Password Input */}
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value),
              setPasswordError(""); // clear error while typing
            }}
            placeholder="Password"
            className={`w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 ${
              passwordError
              ?"border-red-500 focus:ring-red-500"
              :"border-gray-300 focus:ring-green-500"
            }`}
          />

          {/* Continue Button */}
          <button
            onClick={handleSignup}
            disabled={!email || !password || loading}
            className={`w-full py-3 mb-4 rounded-lg font-medium transition ${
              email && password
                ? "bg-green-500 text-white hover:bg-green-600"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {loading ? "Signing up..." : "Continue"}
          </button>

          {/* Terms and Conditions */}
          <p className="text-xs text-gray-500 mb-4">
            By clicking <strong>Create account</strong>, you agree to internX{" "}
            <a href="#" className="text-green-600 underline">
              privacy notice
            </a>
            ,{" "}
            <a href="#" className="text-green-600 underline">
              T&Cs
            </a>
            , and to receive offers, news and updates.
          </p>

          {/* OR Divider */}
          <div className="flex items-center mb-4">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="px-3 text-gray-500 text-sm">OR</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          {/* Google Signup */}
          <button className="w-full flex items-center justify-center gap-2 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 transition mb-3">
            <FcGoogle className="text-xl" />
            <span>Continue with Google</span>
          </button>

          {/* Apple Signup */}
          {/* <button className="w-full flex items-center justify-center gap-2 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 transition mb-3">
            <FaApple className="text-xl" />
            <span>Continue with Apple</span>
          </button> */}

          {/* Login Link */}
          <p className="text-sm text-gray-600 mt-4">
            Already have an account?{" "}
            <Link href="/LogIn" className="text-purple-600 font-medium hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
      <div className="hidden lg:block h-screen w-[50%] overflow-hidden"><img className="h-full w-full object-cover" src="https://linktr.ee/universal-login/assets/banner-signup-desktop-Dq7usIXX.webp" alt="" /></div>
    </div>
  );
};

export default Signup;
