"use client"
import { TrakkyLogo } from '@/assets'
import Image from 'next/image'
import React, { useState } from 'react'
import MobileNavbar from '../mobileNavbar'
import Link from 'next/link'
import { NavbarData } from '@/mock/data'

// -----------------------------------------------

const Navbar = () => {

    const [navbarData] = useState(NavbarData)

    return (
        <>
            <div className='w-full z-[10] relative justify-center items-center px-8 hidden xl:flex'>
                <div className="w-full h-[74px] rounded-full px-8 py-4 absolute top-[40px] bg-gradient-to-r from-[#CBC7F0] to-[#5E38D1] max-w-[1200px] flex justify-between items-center shadow-lg">
                    <Link href={"/"}>
                        <div>
                            <Image
                                src={TrakkyLogo}
                                width={90}
                                height={90}
                                alt='Trakky Logo'
                            />
                        </div>
                    </Link>
                    <div className='flex gap-x-8 text-white font-medium'>
                        {
                            navbarData.map((item, idx) => (
                                <Link href={item?.url} key={idx}>
                                    <p className="relative cursor-pointer after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-white after:rounded-full hover:after:w-full after:transition-all after:duration-300">
                                        {item?.title}
                                    </p>
                                </Link>

                            ))
                        }
                    </div>

                    <div className="flex items-center gap-4">
                        <Link href={'/login'}>
                            <button className="px-5 py-2 rounded-full border border-white text-white font-medium 
                            hover:bg-white/20 hover:shadow-md transition-all duration-300">
                                Login
                            </button>
                        </Link>

                        <Link href={"/schedule-demo"}>
                            <button className="px-6 py-2 rounded-full bg-white text-[#5E38D1] font-semibold shadow-md 
                            hover:bg-[#F2EEFF] hover:shadow-lg transition-all duration-300">
                                Book a Demo
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

            <MobileNavbar navbarData={navbarData} />
        </>
    )
}

export default Navbar
