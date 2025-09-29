"use client";
import React from "react";
import { motion } from "framer-motion";

const NotFoundPage = () => {
    return (
        <section className="min-h-screen flex items-center justify-center bg-white px-6">
            <div className="max-w-[1200px] w-full flex lg:pt-10 flex-col items-center text-center">
                {/* Illustration with animation */}
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-10 relative"
                >
                    {/* Big 404 Illustration */}
                    <div className="flex items-center justify-center gap-4 text-[#5E38D1] font-extrabold">
                        <motion.span
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.3, type: "spring", stiffness: 120 }}
                            className="text-[7rem] md:text-[10rem]"
                        >
                            4
                        </motion.span>

                        {/* Middle Zero as animated character */}
                        <motion.div
                            initial={{ rotate: -15, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            transition={{ delay: 0.6, duration: 0.7 }}
                            className="w-24 h-24 md:w-40 md:h-40 rounded-full bg-[#6B48E7] flex items-center justify-center shadow-lg"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                className="w-12 h-12 md:w-16 md:h-16 text-white"
                                fill="currentColor"
                            >
                                <path d="M12 2a10 10 0 100 20 10 10 0 000-20zM11 6h2v6h-2V6zm0 8h2v2h-2v-2z" />
                            </svg>
                        </motion.div>

                        <motion.span
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.9, type: "spring", stiffness: 120 }}
                            className="text-[7rem] md:text-[10rem]"
                        >
                            4
                        </motion.span>
                    </div>
                </motion.div>

                {/* Heading */}
                <motion.h1
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1, duration: 0.7 }}
                    className="text-3xl md:text-5xl font-bold text-gray-800 mb-5"
                >
                    Oops! Page Not Found
                </motion.h1>

                {/* Subtext */}
                <motion.p
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1.2, duration: 0.7 }}
                    className="text-gray-600 text-lg md:text-xl max-w-[600px] mb-8"
                >
                    The page you’re looking for might have been removed, had its name
                    changed, or is temporarily unavailable.
                </motion.p>

                {/* Button */}
                <motion.a
                    href="/"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-3 bg-[#5E38D1] text-white rounded-full font-medium shadow-md hover:bg-[#6B48E7] transition"
                >
                    Go Back Home
                </motion.a>
            </div>
        </section>
    );
};

export default NotFoundPage;
