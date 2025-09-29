"use client";
import React, { useState } from "react";
import Icon from "../../icon";
import Image from "next/image";
import { SalonFeaturesData } from "@/mock/data";

// ---------------------------------------------

const SalonFeaturesSection = () => {

    const [openIndex, setOpenIndex] = useState(null);
    const [salonFeatures] = useState(SalonFeaturesData)

    return (
        <>
            <section className="relative w-full py-10 xl:py-20 bg-white flex justify-center items-center px-8 xl:px-0 transition-all">
                <div className="max-w-[1200px] w-full flex flex-col items-center text-center gap-y-14">
                    {/* Heading */}
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                        Tools Designed for{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5E38D1] to-[#9D7FF5]">
                            Salons
                        </span>
                    </h2>

                    <p className="text-lg text-gray-600 max-w-2xl">
                        Explore salon-specific features that go beyond simple POS — crafted to grow your business, retain clients, and maximize profits.
                    </p>

                    {/* Feature Cards */}
                    <div className="w-full flex flex-wrap gap-8 justify-center items-start">
                        {salonFeatures.map((feature, idx) => (
                            <div
                                key={idx}
                                className="group relative rounded-3xl shadow-xl bg-white border border-[#E0DDF3] hover:border-[#5E38D1] hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden flex-1 min-w-[320px] max-w-[500px] flex flex-col my-4"
                                onMouseEnter={() => setOpenIndex(idx)}
                                onMouseLeave={() => setOpenIndex(null)}
                                style={{ flexBasis: "45%" }}
                            >
                                {/* Gradient Overlay on Hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#5E38D1]/5 via-transparent to-[#9D7FF5]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                                {/* Top Content */}
                                <div className="relative p-8 flex flex-col items-center gap-y-5">
                                    <div
                                        className="w-16 h-16 flex justify-center items-center rounded-2xl bg-gradient-to-br from-[#b5accf8f] via-[#ab97e3] to-[#A088F7] shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                                    >
                                        <Icon
                                            icon={feature.icon}
                                            width={32}
                                            height={32}
                                            className="text-white"
                                        />
                                    </div>

                                    <h3 className="text-2xl font-semibold text-[#5E38D1] group-hover:scale-105 transition-transform duration-300">
                                        {feature.title}
                                    </h3>

                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        {feature.desc}
                                    </p>

                                    <div className="w-full h-[300px] relative rounded-2xl overflow-hidden mt-2 shadow-md group-hover:shadow-xl transition-shadow duration-300 ring-2 ring-transparent group-hover:ring-[#5E38D1]/20">
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#5E38D1]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                                        <Image
                                            src={feature.img}
                                            alt={feature.title}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                    </div>
                                </div>

                                {/* Expandable Details */}
                                {openIndex === idx && (
                                    <div className="relative bg-gradient-to-br from-[#f9f8ff] via-[#f4f0ff] to-[#faf9ff] border-t-2 border-[#5E38D1]/20 p-6 text-left">
                                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#5E38D1] to-[#9D7FF5]" />
                                        <ul className="space-y-3 text-gray-700 text-sm">
                                            {feature.details.map((point, i) => (
                                                <li key={i} className="flex items-start gap-3">
                                                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#5E38D1] to-[#9D7FF5] mt-1.5" />
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default SalonFeaturesSection;