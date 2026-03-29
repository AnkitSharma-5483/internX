"use client";

import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { useState } from "react";
import { useRouter } from 'next/navigation';
import { ToastContainer, toast } from "react-toastify";


export default function JobPostPage() {
  const router = useRouter()

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [applyLink, setApplyLink] = useState("");
  const [description, setDescription] = useState("");
  const [note, setNote] = useState("");
  const [requirements, setRequirements] = useState("");
  const [deadline, setDeadline] = useState("");
  const [company_name, setCompany_name] = useState("");
  const [company_website, setCompany_website] = useState("");
  const [tag_line, setTag_line] = useState("");
  const [your_name, setYour_name] = useState("");
  const [your_email, setYour_email] = useState("");

  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "loading") return;

    if (!session || session.user.role !== "employee") {
      router.replace("/Emphome");
    }
  }, [session, status, router]);

  const submitlinks = async () => {
    if (!session) {
      toast.error("Not authorized");
      return;
    }
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const employeeId = session?.user?.id
    const raw = JSON.stringify({
      "employeeId": employeeId,
      "title": title,
      "category": category,
      "type": type, 
      "location": location,
      "salary": salary,
      "applyLink": applyLink,
      "description": description,
      "requirements": requirements,
      "note": note,
      "deadline": deadline,
      "company_name": company_name,
      "company_website": company_website, 
      "tag_line": tag_line,
      "your_name": your_name,
      "your_email": your_email,
    });

    console.log(raw)

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    const r = await fetch("/api/Jobpost", requestOptions)
    const result = await r.json()
    if(result.success){
      toast.success(result.message);

      // ✅ extract username from API
      const username = session?.user?.username;

      // redirect AFTER success

      setTimeout(() => {
        router.replace(`/Emphome/${username}`);
      }, 5000); // optional delay so toast is visible
    }
    else{
      toast.error(result.message)
    }

    setTitle("")
    setCategory("")
    setType("")
    setLocation("")
    setSalary("")
    setApplyLink("")
    setDescription("")
    setRequirements("")
    setNote("")
    setDeadline("")
    setCompany_name("")
    setCompany_website("")
    setTag_line("")    
    setYour_name("")    
    setYour_email("")

  };

  // const handleChange = (e) => {
  //   setForm({ ...form, [e.target.name]: e.target.value });
  // };

  return (
    <div className="min-h-screen bg-[#fff7ed]">
      {/* Header */}
      <div className="border-b bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-sm sm:text-xl font-semibold">
            <span className="text-orange-600">Create your listing</span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-2 sm:px-6 py-3 sm:py-8 grid lg:grid-cols-3 gap-8">
        {/* Form Section */}
        <div className="lg:col-span-2 bg-white rounded-xl border p-4 sm:p-8">
            <div className="space-y-6 text-xl sm:text-4xl font-bold mb-20">Tell us about your Job</div>
          <button className="mb-6 bg-orange-100 text-orange-700 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium">
            ✨ Magic Import from URL
          </button>

            <div className="space-y-6">
                <div>
                <label className="block text-sm font-medium mb-2">Job Title *</label>
                <input
                    type="text"
                    placeholder="e.g. Lead developer, Project Manager"
                    value={title || ""}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full border rounded-lg p-3"
                />
                </div>

                <div>
                <label className="block text-sm font-medium mb-2">Category *</label>
                <select
                    name="category"
                    value={category || ""}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border rounded-lg p-3"
                >
                    <option>Select category</option>
                    <option>Software Development</option>
                    <option>Design</option>
                    <option>Marketing</option>
                    <option>Customer Service</option>
                    <option>Sales / Business</option>
                    <option>Product</option>
                    <option>Project Management</option>
                    <option>Finance</option>
                    <option>Legal</option>
                    <option>Writing</option>
                    <option>Medical</option>
                    <option>Education</option>
                    <option>QA</option>
                    <option>Data Analysis</option>
                    <option>Human Resources</option>
                    <option>Devops / Sysadmin</option>
                    <option>AI / ML</option>
                    <option>Others</option>
                </select>
                </div>

                <div>
                <label className="block text-sm font-medium mb-2">Employment type *</label>
                <select
                    name="type"
                    value={type || ""}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full border rounded-lg p-3"
                >
                    <option>Select type</option>
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                    <option>Freelance</option>
                    <option>Internship</option>
                </select>
                </div>

                <div>
                <label className="block text-sm font-medium mb-2">Remote Location Requirement</label>
                <div className="grid grid-cols-2 sm:flex gap-6">
                    {["USA", "Germany", "UK", "France", "Canada", "Spain"].map((opt) => (
                    <label key={opt} className="flex items-center gap-2">
                        <input
                        type="radio"
                        name="location"
                        value={opt || ""}
                        checked={location === opt}
                        onChange={(e) => setLocation(e.target.value)}
                        />
                        {opt}
                    </label>
                    ))}
                </div>
                </div>

                <div>
                <label className="block text-sm font-medium mb-2">Salary</label>
                <input
                    name="salary"
                    placeholder="For e.g:- $90 - $100 / hour"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    className="w-full border rounded-lg p-3"
                />
                <p className="text-xs text-gray-500 mt-2">
                    Highly recommended. Helps visibility and Google Jobs listing.
                </p>
                </div>
                
                <div>
                    <label className="block text-sm font-medium mb-2">Description*</label>
                    <textarea
                    name="description"
                    placeholder="Job description"
                    rows={6}
                    value={description || ""}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full border rounded-xl p-3"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Job Requirements*</label>
                    <textarea
                    name="Requirements"
                    placeholder="Job Requirements"
                    rows={6}
                    value={requirements || ""}
                    onChange={(e) => setRequirements(e.target.value)}
                    className="w-full border rounded-xl p-3"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Deadline*</label>
                    <textarea
                    name="Deadline"
                    placeholder="Deadline"
                    rows={1}
                    value={deadline || ""}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full border rounded-xl p-3"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Notes*</label>
                    <textarea
                    name="Note"
                    placeholder="Notes"
                    rows={1}
                    value={note || ""}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full border rounded-xl p-3"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Apply Link*</label>
                    <textarea
                    name="Apply Link"
                    placeholder="Apply Link"
                    rows={1}
                    value={applyLink || ""}
                    onChange={(e) => setApplyLink(e.target.value)}
                    className="w-full border rounded-xl p-3"
                    />
                </div>
            </div>

        </div>

        {/* Sidebar */}
        <div className="bg-white rounded-xl border p-6 h-fit">
          <div className="bg-[#4a1f14] text-white rounded-lg p-4 text-sm mb-6">
            Hiring for multiple roles? Save up to 40% with bundles.
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <span>Total</span>
              <span className="font-bold text-lg">$398</span>
            </div>

            <select className="w-full border rounded-lg p-2">
              <option>USD</option>
            </select>

            <input
              placeholder="Coupon code"
              className="w-full border rounded-lg p-2"
            />

            <p className="text-xs text-gray-500">
              Your job will automatically renew every 30 days.
            </p>

            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-medium">
              Preview Job – $398 →
            </button>
          </div>
        </div>

        {/* company details */}
        <div className="lg:col-span-2 bg-white rounded-xl border p-8">
          <div className="space-y-6 text-xl sm:text-4xl font-bold mb-20">Tell us about your Company</div>
          <div className="space-y-6">
              <div>
              <label className="block text-sm font-medium mb-2">Company name*</label>
              <input
                  name="Company_name"
                  placeholder="Company name"
                  value={company_name || ""}
                  onChange={(e) => setCompany_name(e.target.value)}
                  className="w-full border rounded-lg p-3"
              />
              </div>
              <div>
              <label className="block text-sm font-medium mb-2">Company website*</label>
              <input
                  name="Company_website"
                  placeholder="Company website"
                  value={company_website || ""}
                  onChange={(e) => setCompany_website(e.target.value)}
                  className="w-full border rounded-lg p-3"
              />
              </div>
              <div>
              <label className="block text-sm font-medium mb-2">Company tag line (max 20 words)</label>
              <input
                  name="tag_line"
                  placeholder="Tag line"
                  value={tag_line || ""}
                  onChange={(e) => setTag_line(e.target.value)}
                  className="w-full border rounded-lg p-3"
              />
              </div>
          </div>
        </div>

        {/* personal details */}
        <div className="lg:col-span-2 bg-white rounded-xl border p-8">
            <div className="space-y-6 text-xl sm:text-4xl font-bold mb-20">Contact information</div>
            <div className="space-y-6">
                <div>
                <label className="block text-sm font-medium mb-2">Your name*</label>
                <input
                    name="Your_name"
                    placeholder="Name"
                    value={your_name || ""}
                    onChange={(e) => setYour_name(e.target.value)}
                    className="w-full border rounded-lg p-3"
                />
                </div>
                <div>
                <label className="block text-sm font-medium mb-2">Your email*</label>
                <input
                    name="Your_email"
                    placeholder="Email"
                    value={your_email || ""}
                    onChange={(e) => setYour_email(e.target.value)}
                    className="w-full border rounded-lg p-3"
                />
                </div>
            </div>
        </div>

        {/* post button */}
        <button
          disabled={!title || !category || !type}
          onClick={()=> {submitlinks()}}
          className={`lg:col-span-2 text-center p-4 rounded-4xl w-40 h-14 ${
            title && category && type
              ? "bg-orange-400 text-white hover:bg-orange-500"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          Post
        </button>
        <ToastContainer />
      </div>
    </div>
  );
}



