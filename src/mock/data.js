import {
    CompLogo1,
    CompLogo10,
    CompLogo2,
    CompLogo3,
    CompLogo4,
    CompLogo5,
    CompLogo6,
    CompLogo7,
    CompLogo8,
    CompLogo9,
    FeatureClientManagement,
    FeatureDashboard,
    FeatureExpenseManagement,
    FeatureInventoryManagement,
    FeatureInvoice,
    FeatureMiniWebsite,
    FeatureNotification,
    FeatureOnlineAppointment,
    FeatureStaffManagement
} from "@/assets";

export const NavbarData = [
    {
        title: "Salon",
        url: "/salon"
    },
    {
        title: "Pricing",
        url: "/pricing"
    },
    {
        title: "Blog",
        url: "https://blogs.trakky.in/"
    }
]


export const FeaturesData = [
    {
        id: 1,
        title: "Dashboard",
        desc: "Get a complete overview of your business in one place with powerful analytics and insights.",
        img: FeatureDashboard,
        badges: ["Analytics", "Insights", "Real-time"],
        dashBoardImg: "https://images.unsplash.com/photo-1758830596893-7aa7c7caf245?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
        id: 2,
        title: "Easy Invoice",
        desc: "Generate professional invoices instantly and share with clients seamlessly.",
        img: FeatureInvoice,
        badges: ["Quick", "Professional", "PDF"],
        dashBoardImg: "https://images.unsplash.com/photo-1758830596893-7aa7c7caf245?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 3,
        title: "Notifications",
        desc: "Stay updated with real-time alerts, reminders, and activity logs.",
        img: FeatureNotification,
        badges: ["Alerts", "Reminders", "Logs"],
        dashBoardImg: "https://images.unsplash.com/photo-1758830596893-7aa7c7caf245?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 4,
        title: "Online Appointment",
        desc: "Allow customers to book appointments online anytime, anywhere with ease.",
        img: FeatureOnlineAppointment,
        badges: ["24/7", "Easy", "Convenient"],
        dashBoardImg: "https://images.unsplash.com/photo-1758830596893-7aa7c7caf245?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 5,
        title: "Inventory Management",
        desc: "Track and manage stock in real-time to prevent shortages and overstock.",
        img: FeatureInventoryManagement,
        badges: ["Stock", "Tracking", "Reports"],
        dashBoardImg: "https://images.unsplash.com/photo-1758830596893-7aa7c7caf245?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 6,
        title: "Client Management",
        desc: "Maintain client profiles, history, and preferences for personalized service.",
        img: FeatureClientManagement,
        badges: ["Profiles", "History", "Preferences"],
        dashBoardImg: "https://images.unsplash.com/photo-1758830596893-7aa7c7caf245?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 7,
        title: "Staff Management",
        desc: "Assign roles, manage schedules, and track staff performance effortlessly.",
        img: FeatureStaffManagement,
        badges: ["Roles", "Schedules", "Performance"],
        dashBoardImg: "https://images.unsplash.com/photo-1758830596893-7aa7c7caf245?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 8,
        title: "Expense Management",
        desc: "Monitor and control business expenses with detailed reports.",
        img: FeatureExpenseManagement,
        badges: ["Reports", "Budgeting", "Tracking"],
        dashBoardImg: "https://images.unsplash.com/photo-1758830596893-7aa7c7caf245?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 9,
        title: "Mini Website",
        desc: "Get a personalized mini-website to showcase your business online.",
        img: FeatureMiniWebsite,
        badges: ["Online", "Custom", "Brand"],
        dashBoardImg: "https://images.unsplash.com/photo-1758830596893-7aa7c7caf245?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
]

export const HowItWorksStepsData = [
    {
        title: "Sign Up",
        desc: "Create your account quickly and securely to start managing your business.",
        icon: "mdi:account-plus-outline",
    },
    {
        title: "Setup Business",
        desc: "Configure your business details, staff, and products/services easily.",
        icon: "mdi:office-building-marker",
    },
    {
        title: "Manage Daily Ops",
        desc: "Track appointments, invoices, inventory, and staff performance effortlessly.",
        icon: "mdi:clipboard-text-outline",
    },
    {
        title: "Grow Faster",
        desc: "Analyze reports, run promotions, and scale your business efficiently.",
        icon: "mdi:trending-up",
    },
];

export const OurPartnerLogoData = [
    CompLogo1,
    CompLogo2,
    CompLogo3,
    CompLogo4,
    CompLogo5,
    CompLogo6,
    CompLogo7,
    CompLogo8,
    CompLogo9,
    CompLogo10
]

export const TestimonialData = [
    {
        name: "Sophia Williams",
        role: "Salon Owner",
        img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
        quote:
            "Trakky POS completely transformed the way I manage my bookings and staff schedules. It’s smooth, reliable, and my customers love it!",
    },
    {
        name: "James Carter",
        role: "Spa Manager",
        img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1974&auto=format&fit=crop",
        quote:
            "Managing client records and payments is now so easy. Trakky POS is a game-changer for our business growth.",
    },
    {
        name: "Ava Johnson",
        role: "Beauty Expert",
        img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1974&auto=format&fit=crop",
        quote:
            "The system is very intuitive and helps me focus on clients instead of admin work. Highly recommend Trakky!",
    },
    {
        name: "Michael Lee",
        role: "Wellness Coach",
        img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
        quote:
            "Customer support is fantastic and the platform has everything we need to run smoothly. Trakky is worth every penny.",
    },
];

export const PricingPlansData = [
    {
        id: 1,
        name: "Starter",
        desc: "Ideal for small businesses just getting started",
        price: "$29/mo",
        features: [
            "Basic POS features to handle sales",
            "Inventory tracking made easy",
            "1 Staff account with access permissions",
            "Reliable email support for queries",
        ],
        extra: ["Extra terminal: $10/mo", "Priority support: $15/mo"],
    },
    {
        id: 2,
        name: "Professional",
        desc: "For growing businesses needing enhanced capabilities",
        price: "$59/mo",
        features: [
            "All Starter features plus advanced tools",
            "In-depth analytics for smarter decisions",
            "5 Staff accounts with role management",
            "Seamless integrations with third-party apps",
        ],
        extra: ["Extra staff: $8/mo", "White-label receipts: $12/mo"],
    },
    {
        id: 3,
        name: "Enterprise",
        desc: "Custom solutions for large enterprises & chains",
        price: "Custom pricing",
        features: [
            "All Professional features included",
            "Unlimited staff accounts and users",
            "Dedicated account manager for support",
            "Tailored custom integrations",
        ],
        extra: ["On-premise setup available", "Custom SLA agreements", "Full API access"],
    },
];

export const SalonFeaturesData = [
    {
        title: "Smart Appointments",
        desc: "Automated booking & reminders keep your salon busy and clients happy.",
        icon: "mdi:calendar-clock",
        img: "https://images.unsplash.com/photo-1758800601206-11fe50fb1da8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4fHx8ZW58MHx8fHx8",
        details: [
            "Online + Walk-in booking",
            "Auto reminders on WhatsApp/SMS",
            "No-shows reduced by 40%",
        ],
    },
    {
        title: "Staff Scheduling",
        desc: "Easily assign shifts, manage availability & track staff performance.",
        icon: "mdi:account-group",
        img: "https://images.unsplash.com/photo-1758800601206-11fe50fb1da8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4fHx8ZW58MHx8fHx8",
        details: [
            "Shift planning & leave tracking",
            "Performance insights",
            "Boost productivity by 25%",
        ],
    },
    {
        title: "Loyalty & Memberships",
        desc: "Reward clients with offers, packages, and memberships.",
        icon: "mdi:card-account-details-star",
        img: "https://images.unsplash.com/photo-1758800601206-11fe50fb1da8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4fHx8ZW58MHx8fHx8",
        details: [
            "Custom membership packages",
            "Discounts & seasonal offers",
            "Retention-focused programs",
        ],
    },
    {
        title: "Mini Website",
        desc: "Give your salon a branded online booking site in minutes.",
        icon: "mdi:web",
        img: "https://images.unsplash.com/photo-1758800601206-11fe50fb1da8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4fHx8ZW58MHx8fHx8",
        details: [
            "Mobile-friendly design",
            "Salon branding included",
            "24/7 online bookings",
        ],
    },
];

export const BenefitsSalonPage = [
    {
        title: "Save Time & Boost Productivity",
        desc: "Automate appointments, invoices, and staff schedules so you focus more on clients and less on paperwork.",
        icon: "mdi:clock-check-outline",
        img: FeatureDashboard,
    },
    {
        title: "Grow Customer Loyalty",
        desc: "Engage with your clients using memberships, packages, offers, and personalized notifications that keep them coming back.",
        icon: "mdi:heart-outline",
        img: FeatureDashboard,
    },
    {
        title: "Simplify Staff & Inventory",
        desc: "Track inventory, manage staff performance, and control expenses—all from a single, easy-to-use dashboard.",
        icon: "mdi:account-cog-outline",
        img: FeatureDashboard,
    },
];

export const UseCasesSalonPageData = [
    {
        id: 1,
        title: "Hair Salons",
        desc: "Manage appointments, track staff performance, and grow repeat clients effortlessly.",
        icon: "streamline-freehand:copy-paste-cut-scissors",
        img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
    },
    {
        id: 2,
        title: "Spa & Wellness",
        desc: "Simplify memberships, packages, and customer loyalty programs with ease.",
        icon: "iconoir:yoga",
        img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
    },
    {
        id: 3,
        title: "Nail Studios",
        desc: "Handle quick on-the-spot bookings, payments, and digital invoices smoothly.",
        icon: "icon-park-outline:nail-polish",
        img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80",
    },
    {
        id: 4,
        title: "Beauty Clinics",
        desc: "Manage treatments, track expenses, and offer personalized experiences.",
        icon: "fluent:sparkle-16-regular",
        img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
    },
];

// export const TestimonialsSalonPageData = [
//     {
//         id: 1,
//         name: "Priya Sharma",
//         position: "Salon Owner, Mumbai",
//         text: "Trakky transformed how we manage our salon! Appointments are seamless, and our clients love the automated reminders. Revenue increased by 35% in just 3 months! 🚀",
//         avatar: "https://i.pravatar.cc/150?img=47",
//         color: "from-purple-500 to-purple-600",
//         position_style: "left"
//     },
//     {
//         id: 2,
//         name: "Rahul Mehta",
//         position: "Spa Manager, Delhi",
//         text: "The loyalty program feature is a game-changer! Our repeat customers doubled, and the mini website brought us online effortlessly. Highly recommend! ✨",
//         avatar: "https://i.pravatar.cc/150?img=12",
//         color: "from-blue-500 to-blue-600",
//         position_style: "right"
//     },
//     {
//         id: 3,
//         name: "Anjali Verma",
//         position: "Beauty Clinic, Bangalore",
//         text: "Staff scheduling became so easy with Trakky. No more confusion about shifts, and performance tracking helps us reward our best team members! 💪",
//         avatar: "https://i.pravatar.cc/150?img=32",
//         color: "from-pink-500 to-pink-600",
//         position_style: "left"
//     },
//     {
//         id: 4,
//         name: "Vikram Singh",
//         position: "Nail Studio Owner, Pune",
//         text: "Best decision for my business! Quick bookings, instant invoices, and the dashboard gives me complete control. Customer satisfaction is at an all-time high! 🎯",
//         avatar: "https://i.pravatar.cc/150?img=15",
//         color: "from-green-500 to-green-600",
//         position_style: "right"
//     },
//     {
//         id: 5,
//         name: "Sneha Patel",
//         position: "Hair Salon, Ahmedabad",
//         text: "Trakky made managing my salon stress-free. The analytics help me make better decisions, and clients appreciate the professional booking experience! 💯",
//         avatar: "https://i.pravatar.cc/150?img=45",
//         color: "from-indigo-500 to-indigo-600",
//         position_style: "left"
//     },
// ]

export const SalonFAQData = [
    {
        id: 1,
        question: "How does Trakky help manage appointments?",
        answer:
            "Trakky allows you to schedule, track, and manage all your appointments effortlessly with reminders and automated notifications.",
    },
    {
        id: 2,
        question: "Can I track my salon's performance?",
        answer:
            "Yes! Trakky provides detailed analytics and reports to track your business performance and staff efficiency.",
    },
    {
        id: 3,
        question: "Is Trakky suitable for all types of salons?",
        answer:
            "Absolutely. Trakky adapts perfectly to salons, spas, and wellness businesses of all sizes.",
    },
    {
        id: 4,
        question: "Do you offer customer support?",
        answer:
            "Yes! Our dedicated support team is available 24/7 to help you with any queries or issues.",
    },
    {
        id: 5,
        question: "Is there a free trial available?",
        answer:
            "Yes, you can start a 14-day free trial to explore all the features of Trakky without any commitment.",
    },
];

export const FooterSocialIcons = [
    { icon: "mdi:google", url: "https://g.co/kgs/spvB6L" },
    { icon: "mdi:instagram", url: "https://www.instagram.com/trakky_india/" },
    { icon: "mdi:twitter", url: "https://x.com/trakky5" },
    { icon: "mdi:whatsapp", url: "https://api.whatsapp.com/send?phone=916355167304&text=Hi%2C%0AI%27m%20looking%20for%20salon%20services.%20Can%20you%20please%20suggest%20me%20salons%20in%20the%20area%2C%20along%20with%20their%20contact%20information.%0AI%27m%20also%20interested%20to%20get%20offers%20details!%0A%0AI%20am%20waiting%20for%20response.%0A%0AThanks." },
];