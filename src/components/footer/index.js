"use client"
import React, { useState } from "react";
import Icon from "../icon";
import Link from "next/link";
import { FooterSocialIcons } from "@/mock/data";

// ----------------------------------------------

const Footer = () => {

    const [socialIcons] = useState(FooterSocialIcons)

    return (
        <>
            <footer className="w-full bg-gray-50 py-12 px-6">
                <div className="max-w-[1200px] mx-auto bg-white rounded-3xl shadow-lg p-8 md:p-14">
                    {/* Brand + Social */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left mb-10">
                        <Link href="/">
                            <div className="flex items-center gap-2 text-purple-700 font-bold text-3xl mb-4">
                                <span
                                    className="font-extrabold tracking-wide"
                                    style={{ fontFamily: "cursive" }}
                                >
                                    Trakky
                                </span>
                            </div>
                        </Link>
                        <p className="text-gray-600 text-base mb-6 max-w-md">
                            Book salon & spa appointments and experience top-rated services
                            in trusted luxury salons near you.
                        </p>

                        {/* Social Icons */}
                        <div>
                            <span className="block text-gray-800 font-semibold mb-3">
                                Follow Us
                            </span>
                            <div className="flex gap-3 justify-center md:justify-start">
                                {socialIcons.map(({ icon, url }) => (
                                    <a
                                        key={icon}
                                        href={url}
                                        className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:text-white hover:bg-purple-600 transition-all duration-300 shadow-sm"
                                    >
                                        <Icon
                                            icon={icon}
                                            width="20"
                                            height="20"
                                        />
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="mt-6 text-md lg:text-lg font-medium text-purple-700">
                            Customer care:{" "}
                            <a href="tel:+916355167304" className="text-gray-700 hover:underline">
                                +91 63551 67304
                            </a>
                        </div>

                    </div>

                    {/* Links grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left">
                        {/* Company */}
                        <div>
                            <h5 className="font-semibold text-lg text-purple-700 mb-4">
                                Company
                            </h5>
                            <ul className="space-y-2 text-gray-600">
                                <li>
                                    <a href="#" className="hover:text-purple-600">
                                        Register Salon
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-purple-600">
                                        Blogs
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-purple-600">
                                        For Spas
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Support */}
                        <div>
                            <h5 className="font-semibold text-lg text-purple-700 mb-4">
                                Support
                            </h5>
                            <ul className="space-y-2 text-gray-600">
                                <li><a href="#" className="hover:text-purple-600">
                                    Contact Us
                                </a>
                                </li>
                                <li><a href="#" className="hover:text-purple-600">
                                    Partner With Us
                                </a>
                                </li>
                                <li><a href="#" className="hover:text-purple-600">
                                    Privacy Policy
                                </a>
                                </li>
                                <li><a href="#" className="hover:text-purple-600">
                                    Terms of Use
                                </a>
                                </li>
                            </ul>
                        </div>

                        {/* City */}
                        <div>
                            <h5 className="font-semibold text-lg text-purple-700 mb-4">
                                City
                            </h5>
                            <ul className="space-y-2 text-gray-600">
                                <li>
                                    <a href="#" className="hover:text-purple-600">
                                        Ahmedabad
                                    </a></li>
                                <li>
                                    <a href="#" className="hover:text-purple-600">
                                        Gandhinagar
                                    </a></li>
                            </ul>
                        </div>

                        {/* Categories */}
                        <div>
                            <h5 className="font-semibold text-lg text-purple-700 mb-4">
                                Categories
                            </h5>
                            <ul className="space-y-2 text-gray-600">
                                <li>
                                    <a href="#" className="hover:text-purple-600">
                                        Top Rated Salons
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-purple-600">
                                        Bridal Salons
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-purple-600">
                                        Unisex Salons
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-purple-600">
                                        Kids Special Salons
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Copyright */}
                    <div className="mt-12 pt-6 border-t border-gray-200 text-center text-sm text-gray-500">
                        © {new Date().getFullYear()}{" "}
                        <span className="text-purple-700 font-medium">Trakky</span>. All Rights
                        Reserved. | Crafted in India with ❤️ by{" "}
                        <span className="text-purple-700 font-medium">Trakky</span>
                    </div>
                </div>
            </footer>

        </>
    )
};

export default Footer;
