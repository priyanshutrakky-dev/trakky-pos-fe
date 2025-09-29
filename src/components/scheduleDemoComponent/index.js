"use client";
import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Swal from "sweetalert2";

// ✅ Indian phone regex (10 digit, start with 6-9)
const indianPhoneRegex = /^[6-9]\d{9}$/;

const ScheduleDemoComponent = () => {
    const formik = useFormik({
        initialValues: {
            firstName: "",
            lastName: "",
            businessName: "",
            businessEmail: "",
            ownerNumber: "",
            salonNumber: "",
            cityArea: "",
            phoneNumber: "",
            googleMapLink: "",
            requirements: "",
        },
        validationSchema: Yup.object({
            firstName: Yup.string()
                .matches(/^[A-Za-z\s]+$/, "Name cannot contain numbers")
                .required("First name is required"),
            lastName: Yup.string()
                .matches(/^[A-Za-z\s]+$/, "Name cannot contain numbers")
                .required("Last name is required"),
            businessName: Yup.string().required("Business name is required"),
            businessEmail: Yup.string()
                .email("Invalid email address")
                .required("Business email is required"),
            ownerNumber: Yup.string()
                .matches(indianPhoneRegex, "Enter valid Indian phone number")
                .required("Owner number is required"),
            salonNumber: Yup.string()
                .matches(indianPhoneRegex, "Enter valid Indian phone number")
                .required("Salon number is required"),
            cityArea: Yup.string().required("City / Area is required"),
            phoneNumber: Yup.string()
                .matches(/^\d*$/, "Phone number must be digits only")
                .nullable()
                .notRequired(),
            googleMapLink: Yup.string()
                .url("Enter a valid URL")
                .nullable()
                .notRequired(),
            requirements: Yup.string()
                .matches(/^[^\d]*$/, "Requirements cannot contain numbers")
                .nullable()
                .notRequired(),
        }),
        onSubmit: async (values, { resetForm, setSubmitting }) => {
            try {
                const res = await fetch("/api/send-schedule-email", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(values),
                });

                if (res.ok) {
                    Swal.fire("Success", "Demo request sent successfully!", "success");
                    resetForm();
                } else {
                    Swal.fire("Error", "Failed to send demo request. Try again.", "error");
                }
            } catch (error) {
                Swal.fire("Error", "There is something wrong. Try later.", "error");
            }
            setSubmitting(false);
        },
    });

    return (
        <section className="min-h-screen flex items-center pt-40 justify-center bg-gradient-to-br from-[#ffffff] via-[#afa4e1] to-[#f5f5f7] relative overflow-hidden py-8">
            <div className="absolute bottom-0 left-0 w-full h-12 bg-gray-50 rounded-t-[70px] xl:rounded-t-[120px] z-0"></div>

            <div className="max-w-[1200px] w-full flex flex-col xl:flex-row justify-center items-center relative z-1 px-8 xl:px-0 pb-20">
                {/* Left */}
                <div className="w-full xl:w-1/2 mb-12 xl:mb-0 xl:pr-8 text-center xl:text-left">
                    <h2 className="text-2xl lg:text-5xl leading-[2rem] lg:leading-[4rem] sm:text-4xl font-bold mb-5 text-black">
                        Schedule a Demo with Trakky
                    </h2>
                    <p className="mb-7 text-[#3b3b3b] text-lg max-w-xl mx-auto xl:mx-0">
                        The platform for forward-thinking, care-obsessed senior living operators.
                    </p>
                    <ul className="space-y-5 max-w-xl mx-auto xl:mx-0 text-left">
                        <li className="flex items-start gap-3">
                            <span className="pt-1 text-black">✔</span>
                            <span>
                                Improve resident care — shift from reactive tactics to proactive care strategies
                            </span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="pt-1 text-black">✔</span>
                            <span>
                                Increase staff happiness — 82% of staff are more satisfied because of August Health
                            </span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="pt-1 text-black">✔</span>
                            <span>
                                Streamline operations — digitize move-in paperwork, automate compliance, and rely on
                                intelligent workflows
                            </span>
                        </li>
                    </ul>
                </div>

                {/* Right Form */}
                <div className="w-full xl:w-1/2 flex justify-center">
                    <form
                        onSubmit={formik.handleSubmit}
                        className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-[500px] grid grid-cols-1 sm:grid-cols-2 gap-5"
                    >
                        {[
                            { label: "First name*", name: "firstName", type: "text" },
                            { label: "Last name*", name: "lastName", type: "text" },
                            { label: "Business name*", name: "businessName", type: "text" },
                            { label: "Business email*", name: "businessEmail", type: "email" },
                            { label: "Owner number*", name: "ownerNumber", type: "tel" },
                            { label: "Salon number*", name: "salonNumber", type: "tel" },
                            { label: "Phone number", name: "phoneNumber", type: "tel" },
                            { label: "City / Area*", name: "cityArea", type: "text" },
                            { label: "Google Map Link", name: "googleMapLink", type: "url" },
                        ].map(({ label, name, type }) => (
                            <div
                                key={name}
                                className={`${name === "googleMapLink" ? "sm:col-span-2" : "sm:col-span-1"}`}
                            >
                                <label className="block font-medium mb-1 text-gray-700">{label}</label>
                                <input
                                    type={type}
                                    name={name}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values[name]}
                                    disabled={formik.isSubmitting}
                                    className="w-full px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5E38D1]"
                                    placeholder={label}
                                />
                                {formik.touched[name] && formik.errors[name] && (
                                    <p className="text-red-500 text-sm mt-1">{formik.errors[name]}</p>
                                )}
                            </div>
                        ))}

                        {/* Requirements */}
                        <div className="sm:col-span-2">
                            <label className="block font-medium mb-1 text-gray-700">Requirements</label>
                            <textarea
                                rows={4}
                                name="requirements"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.requirements}
                                disabled={formik.isSubmitting}
                                className="w-full px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5E38D1]"
                                placeholder="Your requirements..."
                            />
                            {formik.touched.requirements && formik.errors.requirements && (
                                <p className="text-red-500 text-sm mt-1">{formik.errors.requirements}</p>
                            )}
                        </div>

                        {/* Submit */}
                        <div className="sm:col-span-2 flex justify-start">
                            <button
                                type="submit"
                                disabled={formik.isSubmitting}
                                className={`mt-2 px-7 py-2 rounded-full font-semibold shadow-sm transition ${formik.isSubmitting
                                    ? "bg-gray-400 cursor-not-allowed"
                                    : "bg-[#5E38D1] text-white hover:bg-[#6B48E7]"
                                    }`}
                            >
                                {formik.isSubmitting ? "Sending..." : "Submit"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ScheduleDemoComponent;
