"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "../../icon";
import { SalonFAQData } from "@/mock/data";

const rotateVariants = {
    open: { rotate: 45, transition: { duration: 0.3, ease: "easeInOut" } },
    closed: { rotate: 0, transition: { duration: 0.3, ease: "easeInOut" } },
};

// ------------------------------------------

const SalonFAQSection = () => {

    const [activeId, setActiveId] = useState(null);
    const [faqData] = useState(SalonFAQData)

    const toggleFAQ = (id) => {
        setActiveId(activeId === id ? null : id);
    };

    return (
        <>
            <section className="bg-white py-10 lg:py-24">
                <div className="max-w-[1200px] px-8 xl:px-0 mx-auto">
                    <h2 className="text-4xl !leading-[3rem] md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 mb-12 text-center">
                        Frequently Asked Questions
                    </h2>

                    <div className="space-y-6">
                        {faqData.map((faq) => (
                            <div
                                key={faq.id}
                                className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
                            >
                                <button
                                    onClick={() => toggleFAQ(faq.id)}
                                    className="w-full flex justify-between items-center px-6 py-5 bg-[#5E38D1]/10 hover:bg-[#5E38D1]/20 transition-colors duration-300 font-semibold text-[#5E38D1] text-lg rounded-2xl"
                                    aria-expanded={activeId === faq.id}
                                    aria-controls={`faq-answer-${faq.id}`}
                                    id={`faq-question-${faq.id}`}
                                >
                                    <span>{faq.question}</span>
                                    <motion.span
                                        variants={rotateVariants}
                                        animate={activeId === faq.id ? "open" : "closed"}
                                        className="text-2xl font-bold transform origin-center"
                                    >
                                        <Icon icon="ic:baseline-add" />
                                    </motion.span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {activeId === faq.id && (
                                        <motion.div
                                            key="content"
                                            id={`faq-answer-${faq.id}`}
                                            role="region"
                                            aria-labelledby={`faq-question-${faq.id}`}
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{
                                                duration: 0.5,
                                                ease: [0.4, 0, 0.2, 1],
                                            }}
                                            className="px-6 py-6 bg-[#5E38D1]/5 text-gray-700 rounded-b-2xl select-text"
                                        >
                                            {faq.answer}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default SalonFAQSection;
