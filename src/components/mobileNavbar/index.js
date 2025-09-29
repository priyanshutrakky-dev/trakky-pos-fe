"use client"
import React, { useEffect, useState } from 'react'
import { TrakkyLogo } from '@/assets'
import Image from 'next/image'
import Icon from '../icon'
import Link from 'next/link'
import { usePathname } from "next/navigation";

// -------------------------------------------------

const MobileNavbar = ({ navbarData }) => {

    const [menuOpen, setMenuOpen] = useState(false)
    const pathname = usePathname();

    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    return (
        <>
            <div className='w-full px-8 flex justify-center items-center absolute z-[10] xl:hidden'>
                <div className='w-full relative flex h-[74px] mt-[40px] justify-between items-center px-8 py-4 bg-gradient-to-r from-[#CBC7F0] to-[#5E38D1] shadow-lg rounded-full'>
                    <Link href={"/"}>
                        <div>
                            <Image
                                src={TrakkyLogo}
                                width={80}
                                height={80}
                                alt='Trakky Logo'
                            />
                        </div>
                    </Link>
                    <div>
                        <button className='flex justify-center items-center' onClick={() => setMenuOpen(!menuOpen)}>
                            <Icon
                                icon={menuOpen ? "mdi:close" : "mdi:menu"}
                                className="text-white text-3xl h-fit flex justify-center items-center"
                            />
                        </button>
                    </div>

                    {menuOpen && (
                        <div className="absolute top-[90px] left-1/2 transform -translate-x-1/2 w-full bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-6 z-50">
                            <div className='flex flex-col gap-4 text-[#5E38D1] font-medium text-lg'>
                                {
                                    navbarData.map((item, idx) => (
                                        <Link href={item?.url} key={idx}>
                                            <p key={idx} className="cursor-pointer hover:text-[#7C5CDB] transition">
                                                {item?.title}
                                            </p>
                                        </Link>
                                    ))
                                }
                            </div>

                            <div className="flex flex-col gap-4 mt-4">
                                <Link href={"/login"}>
                                    <button className="w-full px-5 py-3 rounded-full border border-[#5E38D1] text-[#5E38D1] font-medium 
                                hover:bg-[#5E38D1] hover:text-white transition-all duration-300">
                                        Login
                                    </button>
                                </Link>

                                <Link href={"/schedule-demo"}>
                                    <button className="w-full px-6 py-3 rounded-full bg-[#5E38D1] text-white font-semibold shadow-md 
                                hover:bg-[#4B2EAC] transition-all duration-300">
                                        Book a Demo
                                    </button>
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default MobileNavbar
