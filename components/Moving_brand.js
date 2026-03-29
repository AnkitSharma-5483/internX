"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
// import Image from "next/image"

export default function MovingBrand() {
  const trackRef = useRef(null)
  const tweenRef = useRef(null)

  useEffect(() => {
    // create infinite marquee animation ONCE
    tweenRef.current = gsap.to(trackRef.current, {
      xPercent: -50,          // 75% visual movement achieved via layout
      duration: 8,
      ease: "none",
      repeat: -1,
    })

    const handleWheel = (e) => {
      // control direction ONLY
      gsap.to(tweenRef.current, {
        timeScale: e.deltaY > 0 ? 1 : -1,
        duration: 0.3,
      })
    }

    window.addEventListener("wheel", handleWheel)

    return () => window.removeEventListener("wheel", handleWheel)
  }, [])

  return (
        <div className="h-40 lg:h-60 content-center overflow-hidden">
        {/* VIEWPORT */}
        <div className="w-full overflow-hidden">

            {/* TRACK */}
            <div ref={trackRef} className="flex w-max gap-10">
            {/* FIRST SET */}
            <div className="flex gap-10 text-5xl sm:text-6xl lg:text-8xl font-bold h-30 lg:h-40 items-center">
                <span className="text-gray-300 hover:text-black">amazon</span>
                <span className="text-gray-300 hover:text-red-600">Coca-Cola</span>
                <span className="text-gray-300 hover:text-black">amazon</span>
                <span className="text-gray-300 hover:text-red-600">Coca-Cola</span>
            </div>

            {/* DUPLICATE SET (CRUCIAL) */}
            <div className="flex gap-10 text-5xl sm:text-6xl lg:text-8xl font-bold h-30 lg:h-40 items-center">
                <span className="text-gray-300 hover:text-black">amazon</span>
                <span className="text-gray-300 hover:text-red-600">Coca-Cola</span>
                <span className="text-gray-300 hover:text-black">amazon</span>
                <span className="text-gray-300 hover:text-red-600">Coca-Cola</span>
            </div>
            </div>

        </div>
        </div>
  )
}
