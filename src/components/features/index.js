"use client"
import React, { useState } from "react";
import Image from "next/image";
import { FeaturesData } from "@/mock/data";
import Link from "next/link";

// -----------------------------------------------------

const FeaturesPOS = () => {

    const [features] = useState(FeaturesData)
    const [selectedFeature, setSelectedFeature] = useState(features[0]);

    return (
        <>
            <section className="relative w-full min-h-screen bg-white pb-20 lg:pt-20 overflow-hidden">

                {/* Subtle Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                    <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-[#5E38D1]/5 to-[#5E38D1]/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-40 left-20 w-48 h-48 bg-[#5E38D1]/5 rounded-full blur-2xl"></div>
                </div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-8 xl:px-0">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#5E38D1]/5 rounded-full text-[#5E38D1] text-sm font-medium mb-6">
                            <div className="w-2 h-2 bg-[#5E38D1] rounded-full animate-pulse"></div>
                            Complete Business Solution
                        </div>
                        <h2 className="text-3xl md:text-6xl md:!leading-[4.5rem] font-black text-gray-900 mb-6 !leading-[2.5rem] lg:!leading-[5rem]">
                            Everything You Need in
                            <span className="block text-[#5E38D1]">
                                One Powerful Platform
                            </span>
                        </h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Streamline your business operations with our comprehensive POS system designed for modern entrepreneurs.
                        </p>
                    </div>

                    {/* Main Content - Split Layout */}
                    <div className="grid lg:grid-cols-2 gap-12 items-start">
                        {/* Left Side - Feature List */}
                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold text-gray-900 mb-8">
                                Core Features
                            </h3>
                            {features.map((feature) => (
                                <div key={feature.id} className="mb-4">
                                    <div
                                        onClick={() => setSelectedFeature(feature)}
                                        className={`group relative cursor-pointer transition-all duration-300 ${selectedFeature.id === feature.id
                                            ? 'bg-[#5E38D1]/5 border-[#5E38D1]/20'
                                            : 'bg-gray-50/50 hover:bg-gray-50 border-gray-200/50'
                                            } border rounded-2xl p-6`}
                                    >
                                        {/* Active Indicator */}
                                        {selectedFeature.id === feature.id && (
                                            <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-12 bg-[#5E38D1] rounded-r-full"></div>
                                        )}

                                        <div className="flex items-start gap-4">
                                            {/* Icon */}
                                            <div
                                                className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 ${selectedFeature.id === feature.id
                                                    ? 'bg-[#5E38D1]/10'
                                                    : 'bg-white group-hover:bg-[#5E38D1]/5'
                                                    }`}
                                            >
                                                <Image
                                                    src={feature.img}
                                                    width={24}
                                                    height={24}
                                                    alt={feature.title}
                                                    className="object-contain"
                                                />
                                            </div>

                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-2">
                                                    <h4
                                                        className={`font-semibold transition-colors ${selectedFeature.id === feature.id
                                                            ? 'text-[#5E38D1]'
                                                            : 'text-gray-900 group-hover:text-[#5E38D1]'
                                                            }`}
                                                    >
                                                        {feature.title}
                                                    </h4>
                                                    <div
                                                        className={`w-4 h-4 lg:w-6 lg:h-6 rounded-full border-2 transition-all duration-300 ${selectedFeature.id === feature.id
                                                            ? 'border-[#5E38D1] bg-[#5E38D1]'
                                                            : 'border-gray-300 group-hover:border-[#5E38D1]'
                                                            }`}
                                                    >
                                                        {selectedFeature.id === feature.id && (
                                                            <div className="w-full h-full rounded-full bg-white scale-50"></div>
                                                        )}
                                                    </div>
                                                </div>
                                                <p className="text-sm text-gray-600 leading-relaxed">
                                                    {feature.desc}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Mobile-only Feature Detail below selected item */}
                                    {selectedFeature.id === feature.id && (
                                        <div className="lg:hidden mt-4 bg-gradient-to-br from-[#5E38D1]/5 to-[#5E38D1]/10 rounded-3xl p-6 border border-[#5E38D1]/10">
                                            <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-4">
                                                <Image
                                                    src={selectedFeature.img}
                                                    width={32}
                                                    height={32}
                                                    alt={selectedFeature.title}
                                                    className="object-contain"
                                                />
                                            </div>
                                            <h3 className="text-2xl font-bold text-[#5E38D1] mb-3">{selectedFeature.title}
                                            </h3>
                                            <p className="text-gray-700 text-base leading-relaxed mb-4">{selectedFeature.desc}
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedFeature.badges?.map((badge, i) => (
                                                    <span
                                                        key={i}
                                                        className="px-3 py-1 bg-[#5E38D1]/20 text-[#5E38D1] font-semibold rounded-full text-xs"
                                                    >
                                                        {badge}
                                                    </span>
                                                ))}
                                            </div>
                                            <button className="mt-6 w-full bg-[#5E38D1] text-white font-semibold py-3 rounded-xl hover:bg-[#5E38D1]/90 transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
                                                Explore {selectedFeature.title}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Right Side - Feature Detail (Desktop only) */}
                        <div className="hidden lg:block lg:sticky lg:top-8">
                            <div className="bg-gradient-to-br from-[#5E38D1]/5 to-[#5E38D1]/10 rounded-3xl p-8 border border-[#5E38D1]/10">
                                <Image
                                    className="w-full"
                                    alt="..."
                                    src={selectedFeature?.dashBoardImg}
                                    width={300} height={300} />
                                {/* <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-6">
                                <Image
                                    src={selectedFeature.img}
                                    width={40}
                                    height={40}
                                    alt={selectedFeature.title}
                                    className="object-contain"
                                />
                            </div>
                            <h3 className="text-3xl font-bold text-[#5E38D1] mb-4">{selectedFeature.title}
                            </h3>
                            <p className="text-gray-700 text-lg leading-relaxed mb-8">{selectedFeature.desc}
                            </p>
                            <div className="space-y-3 mb-8">
                                <h4 className="font-semibold text-gray-900 mb-4">
                                    Key Benefits:
                                </h4>
                                {selectedFeature.badges?.map((badge, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-[#5E38D1] rounded-full"></div>
                                        <span className="text-gray-700 font-medium">
                                            {badge}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full bg-[#5E38D1] text-white font-semibold py-4 rounded-xl hover:bg-[#5E38D1]/90 transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
                                Explore {selectedFeature.title}
                            </button> */}
                            </div>

                            <div className="grid grid-cols-3 gap-4 mt-6">
                                <div className="text-center p-4 bg-white rounded-xl border border-gray-200">
                                    <div className="text-2xl font-bold text-[#5E38D1] mb-1">
                                        50K+
                                    </div>
                                    <div className="text-xs text-gray-600">
                                        Users
                                    </div>
                                </div>
                                <div className="text-center p-4 bg-white rounded-xl border border-gray-200">
                                    <div className="text-2xl font-bold text-[#5E38D1] mb-1">
                                        99.9%
                                    </div>
                                    <div className="text-xs text-gray-600">
                                        Uptime
                                    </div>
                                </div>
                                <div className="text-center p-4 bg-white rounded-xl border border-gray-200">
                                    <div className="text-2xl font-bold text-[#5E38D1] mb-1">
                                        24/7
                                    </div>
                                    <div className="text-xs text-gray-600">
                                        Support
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CTA Section */}
                    <div className="w-full flex flex-col items-center mt-24 relative z-10">
                        <div className="relative w-full max-w-3xl px-6 mx-auto text-center rounded-3xl bg-gradient-to-r from-blue-600/90 to-purple-600/90 shadow-2xl py-16 overflow-hidden">
                            <div className="absolute -left-20 top-1/2 w-40 h-40 bg-white/20 rounded-full blur-3xl pointer-events-none"></div>
                            <h3 className="lg:text-4xl text-2xl !leading-[2rem] lg:!leading-[3rem] font-bold text-white mb-4">
                                Ready to Revolutionize Your Business?
                            </h3>
                            <p className="text-white/95 text-xs lg:text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                                Join thousands of businesses using our POS system to streamline operations and accelerate growth.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link href={"/pricing"}>
                                    <button
                                        className="px-10 py-4 bg-white text-blue-600 font-semibold rounded-xl shadow-md transition duration-300 hover:bg-transparent hover:border hover:border-white hover:scale-105 hover:text-white"
                                    >
                                        View Pricing
                                    </button>
                                </Link>
                                <Link href={"/schedule-demo"}>
                                    <button
                                        className="px-10 py-4 border-2 border-white text-white font-semibold rounded-xl transition duration-300 hover:bg-white/10 hover:scale-105"
                                    >
                                        Schedule Demo
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default FeaturesPOS;

