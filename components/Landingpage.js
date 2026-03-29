'use client'

import React from 'react'
import Moving from '@/components/Moving'
import MovingBrand from './Moving_brand'
import Image from 'next/image'
import { useRouter } from "next/navigation";
import Carousel from './Carousel'

export default function Landingpage () {
    const router = useRouter()

  return (
    <main>
        <div className='landingpage'>
            <section className="hero-section bg-gray-100  flex-col sm:flex-row h-auto lg:h-182 gap-3 sm:gap-12 lg:gap-20 items-center">
                <div className="overflow-x-hidden h-209 sm:h-182">
                    <div className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-center sm:flex sm:justify-around font-bold pt-70 h-100">
                        We are embarking on a profound mission
                    </div>
                    <div className="flex justify-around pt-20 h-200">
                        <Moving/>
                    </div>
                </div>

                {/* this will make the cloudy effect to the bottom */}
                <div className="pointer-events-none absolute bottom-0 left-0 w-full h-18 sm:h-48 bg-gradient-to-b from-transparent via-white/70 to-white z-20" />
            </section>
            <section className="steps-section bg-gray-50 flex flex-col sm:flex-row h-auto lg:h-140 gap-3 sm:gap-12 lg:gap-20 justify-around items-center">
                <div className="pt-36 pb-10 sm:py-16 bg-white text-center">
                    {/* Heading */}
                    <p className="text-gray-400 text-sm mb-2">How it Works</p>
                    <h2 className="text-3xl font-bold text-gray-800 mb-12">
                        Easy Steps To Get Your Dream Job <br />
                        With Our Platform
                    </h2>

                    {/* Steps */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-4">
                        
                        {/* Step 1 */}
                        <div className="p-6 rounded-xl shadow-sm hover:shadow-md transition">
                        <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-blue-100 rounded-full">
                            👤
                        </div>
                        <h3 className="font-semibold text-lg mb-2">Create Account</h3>
                        <p className="text-gray-500 text-sm">
                            Contrary to popular belief, Lorem Ipsum is not simply random text.
                        </p>
                        </div>

                        {/* Step 2 */}
                        <div className="p-6 rounded-xl shadow-sm hover:shadow-md transition">
                        <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-blue-100 rounded-full">
                            📄
                        </div>
                        <h3 className="font-semibold text-lg mb-2">Upload Your Resume</h3>
                        <p className="text-gray-500 text-sm">
                            Contrary to popular belief, Lorem Ipsum is not simply random text.
                        </p>
                        </div>

                        {/* Step 3 */}
                        <div className="p-6 rounded-xl shadow-sm hover:shadow-md transition">
                        <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-blue-100 rounded-full">
                            🔍
                        </div>
                        <h3 className="font-semibold text-lg mb-2">Search Job</h3>
                        <p className="text-gray-500 text-sm">
                            Contrary to popular belief, Lorem Ipsum is not simply random text.
                        </p>
                        </div>

                        {/* Step 4 */}
                        <div className="p-6 rounded-xl shadow-sm hover:shadow-md transition">
                        <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-blue-100 rounded-full">
                            ⬆️
                        </div>
                        <h3 className="font-semibold text-lg mb-2">Apply Your Dream Job</h3>
                        <p className="text-gray-500 text-sm">
                            Contrary to popular belief, Lorem Ipsum is not simply random text.
                        </p>
                        </div>

                    </div>
                </div>
            </section>
            <section className="creator-section bg-gray-50 flex flex-col sm:flex-row h-auto xl:h-140 gap-3 sm:gap-12 lg:gap-20 justify-around items-center">
                <div className="sm:flex py-5 gap-3 grid grid-cols-2 sm:gap-6">
                    {/* CARD */}
                    <div className="relative w-35 md:w-40 lg:w-55 xl:w-72 h-50 md:h-60 lg:h-75 xl:h-96 rounded-2xl overflow-hidden group">
                        <img src="/images/person1.jpg" alt="Karen Stevanie" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                        {/* Text */}
                        <div className="absolute bottom-4 left-4 text-white">
                            <h3 className="text-lg font-semibold">Karen Stevanie Allen</h3>
                            <p className="text-sm opacity-80">Content marketing specialist</p>
                        </div>
                    </div>

                    {/* CARD */}
                    <div className="relative w-35 md:w-40 lg:w-55 xl:w-72 h-50 md:h-60 lg:h-75 xl:h-96 rounded-2xl overflow-hidden group">
                        <img src="/images/person2.jpg" alt="Brian Armstrong" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                        <div className="absolute bottom-4 left-4 text-white">
                            <h3 className="text-lg font-semibold">Brian Armstrong</h3>
                            <p className="text-sm opacity-80">Business and risk operation</p>
                        </div>
                    </div>

                    {/* CARD */}
                    <div className="relative w-35 md:w-40 lg:w-55 xl:w-72 h-50 md:h-60 lg:h-75 xl:h-96 rounded-2xl overflow-hidden group">
                        <img src="/images/person3.jpg" alt="Emily Eva Anderson" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                        <div className="absolute bottom-4 left-4 text-white">
                            <h3 className="text-lg font-semibold">Emily Eva Anderson</h3>
                            <p className="text-sm opacity-80">Engineering manager</p>
                        </div>
                    </div>

                    {/* CARD */}
                    <div className="relative w-35 md:w-40 lg:w-55 xl:w-72 h-50 md:h-60 lg:h-75 xl:h-96 rounded-2xl overflow-hidden group">
                        <img src="/images/person4.jpg" alt="Anand Choudhury" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                        <div className="absolute bottom-4 left-4 text-white">
                            <h3 className="text-lg font-semibold">Anand Choudhury</h3>
                            <p className="text-sm opacity-80">Lead of product designer</p>
                        </div>
                    </div>
                </div>
            </section>
            <section className="brands-section bg-gray-50 flex flex-col sm:flex-row h-auto lg:h-60 overflow-hidden justify-around items-center">
                <MovingBrand/>
            </section>          
            <section className="details-section bg-gray-50 relative flex flex-col sm:flex-row h-auto lg:h-200 gap-3 sm:gap-12 lg:gap-20 justify-around items-center">
                <Image fill className="object-cover z-0" src="/wave.svg" alt=""/>

                <div className="pb-8 z-10 sm:pt-20 w-full sm:w-[50%] flex justify-center items-center"><img className="w-full max-w-md sm:max-w-lg lg:max-w-xl 2xl:max-w-xl h-auto" src="https://cdn.prod.website-files.com/666255f7f2126f4e8cec6f8f/68b80693934ab0ccd4bf7482_home-section-4.avif" alt="graphs" /></div>
                <div className="sm:ml-15 z-10 text-black py-15 sm:py-45 text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold w-full sm:w-[50%] text-center sm:text-left ">Share your Linktree anywhere you like!
                    <div className=" text-sm sm:text-lg lg:text-xl font-bold my-10">
                        Add your unique Linktree URL to all the platforms and places you find your audience. Then use your QR code to drive your offline traffic back to your link in bio.
                    </div>
                    <div className="flex items-center h-20 w-80 gap-5 text-lg justify-center sm:justify-start sm:mx-0 mx-auto">
                        <div onClick={()=> router.push("/SignUp")} className="bg-pink-300 text-black px-8 py-4 text-center h-16 w-80 rounded-full cursor-pointer">
                            <button>Sign up now</button>
                        </div>
                    </div>
                </div>
                
            </section>
            <section className="carousel-section bg-gray-300 flex flex-col sm:flex-row h-140 lg:h-180 gap-3 sm:gap-12 lg:gap-20 justify-around items-center">
                <div className="h-60 w-80 sm:h-80 sm:w-120 md:h-100 md:w-160 lg:h-140 lg:w-200 flex flex-row snap-x snap-mandatory rounded-4xl shadow-2xl bg-white">
                    <Carousel/>               
                </div>
            </section>
            <section className="footer-section relative bg-gray-800 text-white overflow-hidden flex flex-col sm:flex-row h-auto lg:h-200 gap-3 sm:gap-12 lg:gap-20 justify-around items-center">
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black opacity-90" />

                <div className="relative w-full mx-auto px-15 sm:px-30 py-10 sm:py-20">
                
                    {/* Top badge */}
                    <span className="inline-flex items-center gap-2 px-4 py-1 mb-6 text-sm bg-gray-800 rounded-full">
                    Let’s try
                    <span className="bg-white text-black px-2 py-0.5 rounded-full">
                        Zantic v1.1 🔥
                    </span>
                    </span>

                    {/* Hero row */}
                    <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
                    
                        {/* Left content */}
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight max-w-3xl">
                            Align team on top <br />
                            priorities to deliver fast <br />
                            results ~
                        </h1>

                        {/* CTA */}
                        <button onClick={()=> router.push("/SignUp")} className="mt-4 lg:mt-0 px-6 py-3 rounded-full bg-lime-400 text-black font-medium hover:bg-lime-300 transition">
                            Let’s get started!
                        </button>
                    </div>

                    {/* Footer content */}
                    <div className="grid grid-cols-1 sm:flex justify-between">
                        <div className="mt-24 max-w-50 gap-12 text-sm text-gray-400">
                            {/* Brand */}
                            <div>
                                <h3 className="text-white text-lg font-semibold mb-4">zantic</h3>
                                <p className="mb-4">
                                We are Zantic, crafting solutions to simplify your product development workflow
                                </p>
                                <p>📧 support@zantic.com</p>
                            </div>
                        </div>
                        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 text-sm text-gray-400">
                            {/* Company */}
                            <div>
                                <h4 className="text-white font-medium mb-4">Company</h4>
                                <ul className="space-y-2">
                                <li>About us</li>
                                <li>Pricing</li>
                                <li className="flex items-center gap-2">
                                    Career
                                    <span className="text-xs bg-white text-black px-2 rounded-full">
                                    Hiring!
                                    </span>
                                </li>
                                <li>Blog</li>
                                </ul>
                            </div>

                            {/* Product */}
                            <div>
                                <h4 className="text-white font-medium mb-4">Product</h4>
                                <ul className="space-y-2">
                                <li>Product management</li>
                                <li>Product planning</li>
                                <li>Goal management</li>
                                <li>To-do lists</li>
                                </ul>
                            </div>

                            {/* Help */}
                            <div>
                                <h4 className="text-white font-medium mb-4">Help center</h4>
                                <ul className="space-y-2">
                                <li>Knowledge base</li>
                                <li>Community</li>
                                <li>Academy</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="mt-16 border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between text-xs text-gray-500">
                        <p>Copyright © 2024 Zantic. All rights reserved.</p>
                        <div className="flex gap-4 mt-4 md:mt-0">
                            <span>Terms of service</span>
                            <span>Privacy policy</span>
                            <span>Cookies</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </main>
  )
}
























{/* <section className="jobs-section bg-gray-200 flex flex-col max-h-200 sm:flex-row h-auto lg:h-200 gap-3 sm:gap-12 lg:gap-20 justify-around items-center">
                <div className="relative h-auto overflow-x-hidden py-4 bg-gray-50">
                    <div className="overflow-hidden max-w-7xl mx-auto px-6"> */}
                        
                        {/* Header */}
                        {/* <span className="flex w-41 gap-2 mb-4 px-2 py-1 text-sm bg-gray-200 rounded-full">Career at <div className="bg-purple-800 text-gray-50 px-2 rounded-4xl">Zentic v1.1</div></span> */}
                            
                        // <h1 className="text-4xl font-bold text-gray-900 mb-4">When only the best talent will <br /> do, magic happens</h1>
                        // <p className="text-gray-600 max-w-xl mb-8"> We are always looking for passionate, dynamic, and talented individuals to join our distributed team all around the world.</p>

                        {/* Tabs */}
                        // <div className="flex bg-gray-100 ml-190 rounded-4xl gap-3 mb-10">
                        //     <button className="px-4 py-2 bg-white shadow rounded-full text-sm font-medium">Development</button>
                        //     <button className="px-4 py-2 text-gray-500 text-sm">Finance</button>
                        //     <button className="px-4 py-2 text-gray-500 text-sm">Business</button>
                        // </div>

                        {/* Job Cards */}
                        // <div className="grid overflow-x-hidden h-auto grid-cols-1 md:grid-cols-2 gap-6">

                            {/* Card */}
                            // <div className="bg-white p-6 rounded-xl shadow-sm">
                            //     <div className="flex justify-between items-start mb-2">
                            //         <h3 className="font-semibold text-lg">Engineering manager</h3>
                            //         <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">On-site, Melbourne</span>
                            //     </div>
                            //     <p className="text-sm text-gray-500 mb-3">
                            //     Posted 2 days ago · 1 seat available
                            //     </p>
                            //     <p className="text-gray-600 text-sm mb-4">
                            //     We’re looking for an experienced engineering manager to join our team.
                            //     </p>
                            //     <div className="flex gap-4 text-sm text-gray-500">
                            //         <span>Full-time position</span>
                            //         <span>90k – 120k</span>
                            //     </div>
                            // </div>

                            // {/* Card */}
                            // <div className="bg-white p-6 rounded-xl shadow-sm">
                            //     <div className="flex justify-between items-start mb-2">
                            //     <h3 className="font-semibold text-lg">Quality assurance</h3>
                            //     <span className="text-xs bg-yellow-100 text-yellow-600 px-2 py-1 rounded-full">
                            //         Remote, Asia
                            //     </span>
                            //     </div>
                            //     <p className="text-sm text-gray-500 mb-3">
                            //     Posted 5 days ago · 1 seat available
                            //     </p>
                            //     <p className="text-gray-600 text-sm mb-4">
                            //     We’re looking for a passionate quality assurance to join our team.
                            //     </p>
                            //     <div className="flex gap-4 text-sm text-gray-500">
                            //     <span>Full-time position</span>
                            //     <span>65k – 80k</span>
                            //     </div>
                            // </div>

            //                 {/* Card */}
            //                 <div className="bg-white p-6 rounded-xl shadow-sm">
            //                     <div className="flex justify-between items-start mb-2">
            //                     <h3 className="font-semibold text-lg">Quality assurance</h3>
            //                     <span className="text-xs bg-yellow-100 text-yellow-600 px-2 py-1 rounded-full">
            //                         Remote, Asia
            //                     </span>
            //                     </div>
            //                     <p className="text-sm text-gray-500 mb-3">
            //                     Posted 5 days ago · 1 seat available
            //                     </p>
            //                     <p className="text-gray-600 text-sm mb-4">
            //                     We’re looking for a passionate quality assurance to join our team.
            //                     </p>
            //                     <div className="flex gap-4 text-sm text-gray-500">
            //                     <span>Full-time position</span>
            //                     <span>65k – 80k</span>
            //                     </div>
            //                 </div>

            //             </div>

            //             {/* Load More */}
            //             <div className="text-center mb-5">
            //             <button className="px-6 relative z-30 py-2 border rounded-full text-sm hover:bg-gray-100">
            //                 Load more
            //             </button>
            //             </div>
            //             <div className="pointer-events-none absolute bottom-0 left-0 w-full h-48 bg-gradient-to-b from-transparent via-gray-50/80 to-gray-50 z-20" />
            //         </div>
            //     </div>
            // </section>