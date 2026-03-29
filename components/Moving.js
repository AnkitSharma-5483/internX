'use client'

import Image from 'next/image'
import React from 'react'

export default function Moving () {
    return(
        <main>
            <div className="collage flex gap-3 xl:gap-6">
                <div className="pic-col">
                    <div className="pic w-30 lg:w-40 xl:w-60 pb-5"><Image width={240} height={360} src="/images/Goku.jpg" alt="" /></div>
                    <div className="pic w-30 lg:w-40 xl:w-60 pb-5"><Image width={240} height={360} src="/images/Killua.jpg" alt="" /></div>
                    <div className="pic w-30 lg:w-40 xl:w-60 pb-5"><Image width={240} height={360} src="/images/Subaru.jpg" alt="" /></div>
                    <div className="pic sm:hidden block w-30 pb-5"><Image width={240} height={360} src="/images/Hachiman.jpg" alt="" /></div>
                </div>
                <div className="pic-col pt-19 lg:pt-25 xl:pt-45">
                    <div className="pic w-30 lg:w-40 xl:w-60 pb-5"><Image width={240} height={360} src="/images/Luffy.jpg" alt="" /></div>
                    <div className="pic w-30 lg:w-40 xl:w-60 pb-5"><Image width={240} height={360} src="/images/Ippo.jpg" alt="" /></div>
                    <div className="pic sm:hidden block w-30 pb-5"><Image width={240} height={360} src="/images/Down.jpg" alt="" /></div>
                </div>
                <div className="pic-col hidden sm:block pt-40 lg:pt-50 xl:pt-71">
                    <div className="pic w-30 lg:w-40 xl:w-60 pb-5"><Image width={240} height={360} src="/images/Hachiman.jpg" alt="" /></div>
                    <div className="pic w-30 lg:w-40 xl:w-60 pb-5"><Image width={240} height={360} src="/images/Down.jpg" alt="" /></div>
                </div>
                <div className="pic-col hidden sm:block">
                    <div className="flex gap-2 xl:gap-5">
                        <div className="pic w-20 lg:w-30 xl:w-45 pt-33 lg:pt-41 xl:pt-61 pb-5"><Image width={180} height={300} src="/images/Thorfinn.jpg" alt="" /></div>
                        <div className="pic w-30 lg:w-40 xl:w-60 pb-5"><Image width={240} height={360} src="/images/Load.jpg" alt="" /></div>
                    </div>
                    <div className="pic w-52 lg:w-75 xl:w-110 pb-5"><Image width={440} height={400} src="/images/Ichigo and the gang.jpg" alt="" /></div>
                    <div className="pic w-52 lg:w-75 xl:w-110 pb-5"><Image width={440} height={400} src="/images/Naruto and the gang.jpg" alt="" /></div>
                </div>
            </div>
            <div className="collage sm:hidden block gap-3 xl:gap-6">
                <div className="pic w-63 pb-5"><Image width={440} height={400} src="/images/Ichigo and the gang.jpg" alt="" /></div>
                <div className="pic w-63 pb-5"><Image width={440} height={400} src="/images/Naruto and the gang.jpg" alt="" /></div>
            </div>
        </main>
    )
}