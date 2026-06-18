"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ComponentType, SVGProps, useState } from "react";
import Image from "next/image";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import GradientText from "@/components/GradientText";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { Users, X } from "lucide-react";
// // import { Helmet } from "react-helmet-async";



interface Leader {
    name: string;
    role: string;
    img: string;
    description: string;
    linkedIn?: string;
    email?: string;
}




interface BoardMember {
    name: string;
    title: string;
    img: string;
    bio: string;
    linkedIn?: string;
    email?: string;
    committees: { name: string; role: string }[]; // e.g. { name: "Audit Committee", role: "Chair" }
}

export default function Page() {
    const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);

    const leaders: Leader[] = [
        {
            name: "Michel Amar",
            role: "Chief Executive Officer",
            img: "/michal.jpeg",
            description: "Michel Amar is a French-American businessman and entrepreneur known for his success in innovative technology, such as blockchain and electronics, as well as developing branded fashion. With a Bachelor's degree in accounting and business management, Michel has worked and consulted with some of the most famous international brands, playing a vital role in their profitability and continued relevance. In 2019, Michel partnered with Brookstone, a novelty retailer, in developing exclusive, technologically advanced products for their consumer electronics market.",
            linkedIn: "#",
            email: "michel@digipowerx.com",
        },
        {
            name: "Alec Amar",
            role: "President",
            img: "/alec.jpeg",
            description: "Mr. Amar is an entrepreneur and infrastructure executive with deep experience in energy, high-density data-center development, and advanced digital infrastructure. Under Mr. Amar's leadership, DigiPowerX has expanded into multiple U.S. markets with a growing portfolio of high-power data-center properties, including the development of a Tier III campus in Columbiana, Alabama; the modernization and repurposing of critical-power infrastructure in New York; and a national pipeline tied to power-station redevelopment, modular AI-ready facilities, and long-term energy-backed compute sites.\n\nMr. Amar guided the creation of DigiPowerX's proprietary ARMS 200 modular Tier III data-center system, engineered specifically for ultra-dense GPU clusters such as Nvidia B200/B300 deployments. His work bridges the gap between power system design, mission-critical facility engineering, and the rapidly accelerating demands of AI and high-performance computing.",
            linkedIn: "#",
        },
        {
            name: "Jagan Jeyapal",
            role: "Chief Technology Officer",
            img: "/cto.jpeg",
            description: "Jag is a seasoned engineering leader with deep experience in Silicon Valley at Oracle, Equinix and VeriSign. Throughout his career, he has modernized and operated large-scale cloud and data-center platforms, automated 200+ data centers, built machine learning-driven observability systems, led global engineering teams and developed secure interconnection and API ecosystems supporting hyperscalers and mission-critical enterprise workloads. At VeriSign, he worked on foundational PKI, SSL and cryptographic infrastructure.\n\nAs CTO, Jag will lead Digi Power X's full technology roadmap, overseeing the ARMS 200 Tier-3 modular data-center platform, scaling AI infrastructure deployments and managing the NeoCloudz GPU-as-a-Service platform. He will also direct the development of customer integration software, ensuring seamless onboarding, API enablement and enterprise-grade performance as Digi Power X prepares to begin AI data processing in 2026.",
            linkedIn: "#",
        },
        {
            name: "Paul Ciullo",
            role: "Chief Financial Officer",
            img: "/Paul.jpeg",
            description: "Paul Ciullo serves as Chief Financial Officer at DigiPowerX, bringing extensive experience in financial management and corporate strategy to the executive team.",
            linkedIn: "#",
        },
        {
            name: "Daniel Rotunno",
            role: "VP of Operations",
            img: "/danial.jpeg",
            description: "Daniel Rotunno serves as VP of Operations at DigiPowerX, overseeing the company's operational excellence and ensuring efficient execution of strategic initiatives across all business units.",
            linkedIn: "#",
        },
        {
            name: "Luke Marchiori",
            role: "Chief Renewable Energy Officer",
            img: "/luke.jpeg",
            description: "Luke Marchiori serves as Chief Renewable Energy Officer at DigiPowerX, leading the company's sustainable energy initiatives and driving the integration of renewable power solutions into data center operations.",
            linkedIn: "#",
        },
        {
            name: "Jim McCabe",
            role: "Advisor",
            img: "https://www.lasolascapital.com/wp-content/uploads/2021/01/jim.jpg",
            description: "Jim McCabe is a seasoned entrepreneur, investor, and operator with extensive experience scaling businesses. Jim was an early investor in U.S. Bitcoin Corp which completed a merger with Hut 8 Corp (Ticker: Hut) in November of 2023 which was the largest M&A deal within the bitcoin mining industry at that time.\n\nJim also has extensive private equity experience and has successfully closed or participated in multiple private and public market mergers, acquisitions, and sales transactions. He founded Las Olas Capital, LLC - a multi-strategy private investment firm located in South Florida. Prior to creating Las Olas Capital, Jim was the founder and CEO of Liberty Settlement Funding, LLC and Liberty Legal Funding, LLC where he was responsible for financing over $1 billion dollars in investment-grade receivables and alternative assets. After selling those businesses, Jim launched Las Olas Capital, LLC to focus on providing venture capital to early stage, high growth companies with innovative technology.\n\nHe has a B.A. in Economics from the University of Florida.",
            linkedIn: "#",
        },
        {
            name: "Eddie Cloud",
            role: "Infrastructure and Development Lead",
            img: "/eddie.jpeg",
            description: "Eddie Cloud serves as an Infrastructure and Development Lead for DigiPowerX, overseeing large-scale site development, power-delivery coordination, and the deployment of high-density AI compute facilities. With 23 years of experience in electrical construction, power systems, and industrial infrastructure, Eddie manages end-to-end execution across utility negotiations, modular facility design, construction oversight, and Tier-3 secure-lot infrastructure.\n\nHe is recognized for his hands-on leadership style, ability to move projects from concept to operational readiness quickly, and deep experience with multi-MW power systems, cooling architectures, and UL/NRTL compliance. Eddie works directly with engineering teams, utilities, and municipal partners to ensure DigiPowerX delivers reliable, scalable AI infrastructure for enterprise clients.",
            linkedIn: "#",
        },
        {
            name: "Venkat Rangasamy",
            role: "VP of AI Infrastructure",
            img: "/venkat.jpeg",
            description: "Venkat Rangasamy is a seasoned software engineering leader, architect, and technologist with deep expertise in enterprise AI, systems architecture, and software development. With a strong track record at industry-leading organizations, he specializes in the strategic implementation of artificial intelligence within business environments. His expertise spans Enterprise Generative AI, advanced AI methodologies such as Retrieval-Augmented Generation (RAG), and the orchestration of autonomous AI agents.\n\nAt DigiPowerX, Venkat leads the AI infrastructure strategy, focusing on building scalable, reliable, and high-performance computing environments. He oversees the development of AI platforms, ensuring seamless integration, governance, and optimization for mission-critical enterprise workloads. He is also a recognized thought leader and frequent writer on topics related to AI and software engineering, continually driving innovation in the fast-evolving AI landscape.",
            linkedIn: "https://www.linkedin.com/in/venkatrangasamy",
        },
        {
            name: "Hans Vestberg",
            role: "Senior Advisor",
            img: "/hans.jpeg",
            description: "Hans Vestberg, former Chairman and Chief Executive Officer of Verizon Communications, brings more than three decades of global leadership in mission-critical infrastructure, telecommunications networks, and large-scale capital deployment. He is widely recognized for leading Verizon's first commercial 5G deployment in 2018 and for advancing nationwide fiber, mobile edge computing, and next-generation network architectures.\n\nPrior to Verizon, Mr. Vestberg spent nearly three decades at Ericsson, including almost seven years as its Chief Executive Officer, where he helped build and operate global infrastructure facilitating approximately 35% of worldwide mobile traffic. During his tenure at Ericsson (2010-2016), he led more than 115,000 employees worldwide and positioned the company at the forefront of next-generation wireless technologies.\n\nAt Verizon (2018-2025), he reshaped the organization around a network-first strategy, oversaw major investments in spectrum and fiber, and advanced distributed edge-compute capabilities to enable data-intensive and latency-sensitive applications. Mr. Vestberg insightfully noted at Davos 2024 that \"one of the most important infrastructures of this century is digital infrastructure,\" and that AI workloads will increasingly migrate from centralized hyperscale facilities toward distributed locations supporting real-time inference and enterprise demand.\n\nIn his advisory role at DigiPowerX, Mr. Vestberg works closely with the executive team on AI infrastructure deployment strategy, distributed and edge-compute architectures, strategic partnerships with hyperscalers and enterprises, power optimization and energy-efficient data center design, Tier-3 redundancy and mission-critical reliability standards, and international expansion strategy. Mr. Vestberg currently serves as a board member of BlackRock and Verizon.",
            linkedIn: "#",
        },
    ];

    // NEW: Board of Directors array (one-per-row layout)
    const boardMembers: BoardMember[] = [
        {
            name: "Michel Amar",
            title: "Chairman",
            img: "/michal.jpeg",
            bio:
                "Michel Amar is a French-American businessman and entrepreneur known for his success in innovative technology, such as blockchain and electronics, as well as developing branded fashion. With a Bachelor's degree in accounting and business management, Michel has worked and consulted with some of the most famous international brands, playing a vital role in their profitability and continued relevance. In 2019, Michel partnered with Brookstone, a novelty retailer, in developing exclusive, technologically advanced products for their consumer electronics market.",
            committees: [
                { name: "Disclosure Committee", role: "Chair" },
            ],

        },

        {
            name: "Alec Amar",
            title: "Director",
            img: "/alec.jpeg",
            bio:
                "Mr. Amar is an entrepreneur and infrastructure executive with deep experience in energy, high-density data-center development, and advanced digital infrastructure. Under Mr. Amar's leadership, DigiPowerX has expanded into multiple U.S. markets with a growing portfolio of high-power data-center properties, including the development of a Tier III campus in Columbiana, Alabama; the modernization and repurposing of critical-power infrastructure in New York; and a national pipeline tied to power-station redevelopment, modular AI-ready facilities, and long-term energy-backed compute sites.\n\nMr. Amar guided the creation of DigiPowerX's proprietary ARMS 200 modular Tier III data-center system, engineered specifically for ultra-dense GPU clusters such as Nvidia B200/B300 deployments. His work bridges the gap between power system design, mission-critical facility engineering, and the rapidly accelerating demands of AI and high-performance computing.\n\nAn experienced operator with roots in entrepreneurship, Mr. Amar previously built and scaled multiple ventures across wholesale distribution, logistics, manufacturing, and retail channels. His background gives DigiPowerX a unique blend of strategic vision and hands-on execution—allowing the company to move infrastructure projects from conception to deployment with uncommon speed and efficiency.\n\nAt DigiPowerX, Mr. Amar focuses on power acquisition, large-scale project execution, capital strategy, and forging the partnerships required to build a national footprint in AI-driven digital infrastructure. His vision centers on the convergence of clean power, high-density compute, and sustainable next-generation data centers, positioning DigiPowerX to lead the transformation of AI infrastructure in the United States.",
            committees: [
                { name: "Governance and Nomination Committee", role: "Member" },
            ],
        },
        {
            name: "Gerard Rotonda",
            title: "Director",
            img: "/gerard.jpeg",
            bio:
                "Mr. Rotonda was the Chief Financial Officer and Executive Committee Member for Deutsche Bank Wealth Management Americas from 2011 through 2018. He has over 30 years of experience in business development, financial analysis, and real estate investment as Co-Founder and Partner at MMR Development. He has also served in leadership roles at MasterCard, Credit Suisse, and Citigroup. Mr. Rotonda holds a BSBA in Accounting and an MBA from Boston University.",
            committees: [
                { name: "Audit Committee", role: "Chair" },
                { name: "Compensation Committee", role: "Member" },
                { name: "Disclosure Committee", role: "Member" },
            ],
        },

        {
            name: "Adam S. Rossman",
            title: "Director",
            img: "/adam.jpeg",
            bio:
                "Mr. Rossman is a business and real estate attorney.  He has been a member of the California Bar since 1995.  Mr. Rossman has handled transactions throughout the United States relating to commercial real estate and trademark licensing.  Mr. Rossman maintains offices in Beverly Hills, CA.  Mr. Rossman received his JD from Loyola Law School, Los Angeles in 1994, a MA in Rhetoric in 1990 and a BA in Rhetoric in 1988 both from University of California at Berkeley",
            committees: [
                { name: "Compensation Committee", role: "Chair" },
                { name: "Governance and Nomination Committee", role: "Chair" },
                { name: "Audit Committee", role: "Member" },
                { name: "Disclosure Committee", role: "Member" },
            ],

        },

        {
            name: "Ajay Gupta",
            title: "Director",
            img: "/Ajay.jpeg",
            bio:
                "Mr. Gupta is a seasoned wealth management executive, investor, and family office principal known for his leadership in building, scaling, and advising some of the most respected financial organizations in the United States. He currently serves as Principal of Robbins Gupta Holdings, the exclusive family office for Tony Robbins and the Gupta family.\n\nAfter founding and scaling Gupta Wealth Management into one of the industry's premier firms, Mr. Gupta merged with Creative Planning, a $390 billion registered investment advisor, where he served as Chief Investment Strategist before retiring in 2020 following the sale of his equity stake to private equity investors.\n\nHis expertise led to a featured role in Tony Robbins' #1 New York Times bestseller Money: Master the Game, where he and Robbins interviewed 50 of the world's top financial minds, including Ray Dalio, Warren Buffett, Carl Icahn, and Charles Schwab — a collective 150 hours of insight Mr. Gupta calls among the most transformative experiences of his 25-year career.\n\nIn addition to his new role with DigiPowerX, Mr. Gupta serves on the boards of CAZ Investments, a $10 billion alternative investment firm; the Tony Robbins Foundation; the Baptist Health Foundation; and The Chopra Foundation, where he previously served as President and continues to collaborate closely with his longtime friend and founder, Dr. Deepak Chopra.\n\nMr. Gupta holds a Bachelor of Commerce in Finance from Concordia University and has completed advanced executive programs through the Wharton School of Business, the University of Chicago Booth School of Business, and Harvard Business School.\n\nMr. Gupta's exceptional track record in wealth management, family office strategy, and alternative investments makes him an outstanding addition to the Board. His strategic insight and global relationships are invaluable as DigiPowerX accelerates its mission to lead the intersection of clean power, AI, and digital infrastructure.\n\nDigiPowerX is uniquely positioned at the convergence of two powerful trends — AI compute growth and the global shift toward energy efficiency. Mr. Gupta is honored to join the Board and support the company's vision of building transformative, sustainable technology infrastructure.\n\nThrough the Ajay Gupta Family Foundation, Mr. Gupta and his family actively support global philanthropic initiatives focused on education, health, and empowerment.",
            committees: [
                { name: "Governance and Nomination Committee", role: "Member" },
                { name: "Audit Committee", role: "Member" },
            ]
        },

    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-slate-950 dark:to-slate-900 scroll-smooth transition-colors duration-300">
            <Navigation />

            {/* Hero Section */}
            <section className="relative py-32 px-6 bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 overflow-hidden transition-colors duration-300">
                {/* Animated background elements */}
                <motion.div
                    className="absolute top-20 left-20 w-72 h-72 bg-brand-cyan/10 rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
                <motion.div
                    className="absolute bottom-20 right-20 w-72 h-72 bg-brand-navy/10 rounded-full blur-3xl"
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.5, 0.3, 0.5],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <FadeIn delay={0.2}>
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="inline-block p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-lg mb-6 transition-colors duration-300"
                        >
                            <Users className="w-12 h-12 text-brand-cyan" />
                        </motion.div>
                    </FadeIn>

                    <FadeIn delay={0.3}>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6">
                            <GradientText>Leadership & Committees</GradientText>
                        </h1>
                    </FadeIn>

                    <FadeIn delay={0.4}>
                        <div className="w-40 h-1.5 bg-gradient-to-r from-brand-navy to-brand-cyan rounded-full mx-auto mb-8" />
                    </FadeIn>

                    <FadeIn delay={0.5}>
                        <p className="text-xl text-slate-600 dark:text-gray-300 max-w-3xl mx-auto mb-10 transition-colors duration-300">
                            Meet the experienced executives driving DigiPowerX's vision of revolutionizing AI infrastructure and data center operations
                        </p>
                    </FadeIn>

                    <FadeIn delay={0.6}>
                        <div className="flex flex-wrap justify-center gap-4">
                            {[
                                { label: "Executive Leaders", target: "executive-team" },
                                { label: "Board of Directors", target: "board-of-directors" },
                                { label: "Audit Committee", target: "audit-committee" },
                                { label: "Compensation Committee", target: "compensation-committee" },
                                { label: "Governance & Nomination", target: "governance-committee" },
                                { label: "Disclosure Committee", target: "disclosure-committee" }
                            ].map(({ label, target }) => (
                                <motion.button
                                    key={target}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" })}
                                    className="px-6 py-3 bg-white dark:bg-slate-800 rounded-full shadow-lg border border-brand-cyan/20 hover:border-brand-cyan/60 hover:shadow-brand-cyan/10 hover:shadow-xl transition-all duration-300 cursor-pointer"
                                >
                                    <span className="text-slate-600 dark:text-gray-300 font-semibold hover:text-brand-cyan transition-colors duration-300">
                                        {label}
                                    </span>
                                </motion.button>
                            ))}
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Leadership Team Section */}
            <section id="executive-team" className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white dark:from-slate-900 dark:to-slate-950 transition-colors duration-300 scroll-mt-20">
                <div className="max-w-7xl mx-auto">
                    <FadeIn>
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold mb-4">
                                <GradientText>Executive Team</GradientText>
                            </h2>
                            <p className="text-lg text-slate-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
                                Seasoned leaders with deep expertise in technology, operations, and business strategy.
                            </p>
                        </div>
                    </FadeIn>

                    <StaggerContainer className="flex flex-wrap justify-center gap-10">
                        {leaders.map((leader, index) => (
                            <StaggerItem key={index} className="w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.75rem)]">
                                <motion.div
                                    whileHover={{ y: -8, scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => setSelectedLeader(leader)}
                                    className="group h-full bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-500 p-8 relative overflow-hidden cursor-pointer"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/0 to-brand-navy/0 group-hover:from-brand-cyan/10 group-hover:to-brand-navy/10 transition-all duration-500" />
                                    <div className="relative z-10">
                                        <div className="relative w-32 h-32 mx-auto mb-6">
                                            <motion.div
                                                className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-navy to-brand-cyan blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"
                                                animate={{ scale: [1, 1.1, 1] }}
                                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                            />
                                            <motion.div
                                                className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white dark:border-slate-700 shadow-xl mx-auto"
                                                whileHover={{ scale: 1.05 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <Image
                                                    src={leader.img}
                                                    alt={leader.name}
                                                    fill
                                                    sizes="128px"
                                                    className="object-cover object-top"
                                                    unoptimized={leader.img.startsWith('http')}
                                                />
                                            </motion.div>
                                        </div>
                                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-1 group-hover:text-brand-navy dark:group-hover:text-brand-cyan transition-colors duration-300">
                                            {leader.name}
                                        </h3>
                                        <p className="text-brand-cyan font-semibold text-center mb-3">
                                            {leader.role}
                                        </p>
                                        <p className="text-slate-400 dark:text-gray-500 text-xs text-center mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            Click to view bio
                                        </p>
                                    </div>
                                </motion.div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>

                    <AnimatePresence>
                        {selectedLeader && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setSelectedLeader(null)}
                                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                            >
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                    onClick={(e) => e.stopPropagation()}
                                    className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] lg:h-[540px] overflow-y-auto relative"
                                >
                                    <button
                                        onClick={() => setSelectedLeader(null)}
                                        className="sticky top-4 float-right mr-4 mt-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors z-10"
                                    >
                                        <X className="w-5 h-5 text-slate-600 dark:text-gray-300" />
                                    </button>
                                    <div className="p-8 pt-2">
                                        <div className="relative w-32 h-32 mx-auto mb-6">
                                            <motion.div
                                                className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-navy to-brand-cyan blur-2xl opacity-40"
                                            />
                                            <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white dark:border-slate-700 shadow-xl mx-auto">
                                                <Image
                                                    src={selectedLeader.img}
                                                    alt={selectedLeader.name}
                                                    fill
                                                    sizes="128px"
                                                    className="object-cover object-top"
                                                    unoptimized={selectedLeader.img.startsWith('http')}
                                                />
                                            </div>
                                        </div>
                                        <h3 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-2">
                                            {selectedLeader.name}
                                        </h3>
                                        <p className="text-brand-cyan font-semibold text-center text-lg mb-6">
                                            {selectedLeader.role}
                                        </p>
                                        <div className="h-[1px] bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-600 to-transparent mb-6" />
                                        <p className="text-slate-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                                            {selectedLeader.description}
                                        </p>
                                    </div>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

            <section id="board-of-directors" className="py-24 px-6 bg-white dark:bg-slate-950 transition-colors duration-300 scroll-mt-20">
                <div className="max-w-7xl mx-auto">
                    <FadeIn>
                        <div className="text-center mb-20">
                            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
                                <GradientText>Board of Directors</GradientText>
                            </h2>
                            <p className="text-lg md:text-xl text-slate-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                                A distinguished board providing strategic guidance, corporate governance, and long-term stewardship.
                            </p>
                        </div>
                    </FadeIn>

                    <div className="space-y-12">
                        {boardMembers
                            .sort((a, b) => (a.title === "Chairman" ? -1 : b.title === "Chairman" ? 1 : 0))
                            .map((member, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -4, scale: 1.01 }}
                                className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_6px_25px_-4px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_32px_-4px_rgba(0,0,0,0.14)] transition-all duration-500 p-10"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/0 to-brand-navy/0 group-hover:from-brand-cyan/10 group-hover:to-brand-navy/10 transition-all duration-500" />
                                <div className="relative z-10 flex flex-col gap-6">
                                    <div className="border-l-4 border-brand-cyan pl-4">
                                        <h3 className="text-3xl font-bold text-slate-900 dark:text-white leading-snug">
                                            {member.name}
                                        </h3>
                                        <div className="mt-2">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${member.title.toLowerCase().includes("chair") ? "bg-brand-cyan text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-gray-300 border border-slate-200 dark:border-slate-700"}`}>
                                                {member.title}
                                            </span>
                                        </div>
                                    </div>
                                    <div
                                        className="opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-[1600px] transition-all duration-700 ease-in-out"
                                    >
                                        <p className="text-slate-600 dark:text-gray-300 leading-relaxed text-[16.5px] tracking-[0.2px] whitespace-pre-line">
                                            {member.bio}
                                        </p>
                                        <div className="h-[1px] bg-gradient-to-r from-transparent via-slate-300/40 dark:via-slate-600/40 to-transparent my-4" />
                                        {member.committees && member.committees.length > 0 && (
                                            <div className="flex flex-wrap gap-3 items-center">
                                                {member.committees.map((c, i) => (
                                                    <span
                                                        key={i}
                                                        className="px-4 py-1.5 rounded-full text-sm font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-gray-300 shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all"
                                                    >
                                                        <span className="text-brand-cyan font-semibold">{c.role}</span>
                                                        {" • "}
                                                        {c.name}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Committees Section */}
            <section id="committees-section" className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white dark:from-slate-900 dark:to-slate-950 transition-colors duration-300 scroll-mt-20">
                <div className="max-w-7xl mx-auto">
                    {[
                        {
                            id: "audit-committee",
                            name: "Audit Committee",
                            description: "Responsible for overseeing the company's financial reporting process, internal controls, and compliance with legal and regulatory requirements.",
                        },
                        {
                            id: "compensation-committee",
                            name: "Compensation Committee",
                            description: "Responsible for overseeing executive compensation and ensuring alignment with long-term shareholder value.",
                        },
                        {
                            id: "governance-committee",
                            name: "Governance and Nomination Committee",
                            description: "Responsible for overseeing the company's corporate governance practices and identifying qualified individuals to become board members.",
                        },
                        {
                            id: "disclosure-committee",
                            name: "Disclosure Committee",
                            description: "Responsible for ensuring that the company's public disclosures are accurate, complete, and timely.",
                        },
                    ].map((committee) => (
                        <div key={committee.id} id={committee.id} className="mb-24 last:mb-0 scroll-mt-24">
                            <FadeIn>
                                <div className="text-center mb-16">
                                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
                                        <GradientText>{committee.name}</GradientText>
                                    </h2>
                                    <p className="text-lg md:text-xl text-slate-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                                        {committee.description}
                                    </p>
                                </div>
                            </FadeIn>

                            <div className="space-y-12">
                                {boardMembers
                                    .filter(member => member.committees.some(c => c.name === committee.name))
                                    .sort((a, b) => {
                                        const aRole = a.committees.find(c => c.name === committee.name)?.role;
                                        const bRole = b.committees.find(c => c.name === committee.name)?.role;
                                        if (aRole === "Chair" && bRole !== "Chair") return -1;
                                        if (aRole !== "Chair" && bRole === "Chair") return 1;
                                        return 0;
                                    })
                                    .map((member, idx) => (
                                        <motion.div
                                            key={idx}
                                            whileHover={{ y: -4, scale: 1.01 }}
                                            className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_6px_25px_-4px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_32px_-4px_rgba(0,0,0,0.14)] transition-all duration-500 p-10"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/0 to-brand-navy/0 group-hover:from-brand-cyan/10 group-hover:to-brand-navy/10 transition-all duration-500" />
                                            <div className="relative z-10 flex flex-col gap-6">
                                                <div className="border-l-4 border-brand-cyan pl-4">
                                                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white leading-snug">
                                                        {member.name}
                                                    </h3>
                                                    <div className="mt-2">
                                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${member.committees.find(c => c.name === committee.name)?.role === "Chair" ? "bg-brand-cyan text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-slate-700"}`}>
                                                            {member.committees.find(c => c.name === committee.name)?.role || "Member"}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div
                                                    className="opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-[1600px] transition-all duration-700 ease-in-out"
                                                >
                                                    <p className="text-slate-600 dark:text-gray-300 leading-relaxed text-[16.5px] tracking-[0.2px] whitespace-pre-line">
                                                        {member.bio}
                                                    </p>
                                                    <div className="h-[1px] bg-gradient-to-r from-transparent via-slate-300/40 dark:via-slate-600/40 to-transparent my-4" />
                                                    {member.committees && member.committees.length > 0 && (
                                                        <div className="flex flex-wrap gap-3 items-center">
                                                            {member.committees.map((c, i) => (
                                                                <span
                                                                    key={i}
                                                                    className="px-4 py-1.5 rounded-full text-sm font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-gray-300 shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all"
                                                                >
                                                                    <span className="text-brand-cyan font-semibold">{c.role}</span>
                                                                    {" • "}
                                                                    {c.name}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>


            <section className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white dark:from-slate-900 dark:to-slate-950 transition-colors duration-300">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4">
                            <GradientText>Connect With Us</GradientText>
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-gray-300 max-w-3xl mx-auto">
                            Whether you're an investor, partner, or community member, we're here to support you.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
                        <motion.div
                            whileHover={{ y: -6, scale: 1.01 }}
                            className="group rounded-2xl border border-gray-200 dark:border-slate-700 shadow-md hover:shadow-2xl transition-all duration-500 p-10 relative overflow-hidden bg-gradient-to-br from-[#0A1A2F] via-[#102C45] to-[#1A4B6E]"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/0 to-brand-navy/0 group-hover:from-brand-cyan/10 group-hover:to-brand-navy/10 transition-all duration-500" />
                            <div className="relative z-10 flex flex-col space-y-4">
                                <h3 className="text-2xl font-bold text-white">
                                    Contact Us
                                </h3>
                                <p className="text-gray-300 leading-relaxed">
                                    We value your engagement and are committed to fostering strong relationships with our stakeholders.
                                </p>
                                <motion.a
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    href="/contact-us"
                                    className="inline-block px-6 py-3 rounded-full font-semibold bg-gradient-to-r from-brand-navy to-brand-cyan text-white shadow-md hover:shadow-xl transition-all duration-300 w-fit"
                                >
                                    Get in touch
                                </motion.a>
                            </div>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -6, scale: 1.01 }}
                            className="group rounded-2xl border border-gray-200 dark:border-slate-700 shadow-md hover:shadow-2xl transition-all duration-500 p-10 relative overflow-hidden bg-gradient-to-br from-[#0A1A2F] via-[#102C45] to-[#1A4B6E]"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/0 to-brand-navy/0 group-hover:from-brand-cyan/10 group-hover:to-brand-navy/10 transition-all duration-500" />
                            <div className="relative z-10 flex flex-col space-y-4">
                                <h3 className="text-2xl font-bold text-white">
                                    Sign up for Email Alerts
                                </h3>
                                <p className="text-gray-300 leading-relaxed">
                                    Receive updates in real-time about company activities and stay up to date with business developments.
                                </p>
                                <motion.a
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    href="/email-alerts"
                                    className="inline-block px-6 py-3 rounded-full font-semibold bg-gradient-to-r from-brand-cyan to-brand-navy text-white shadow-md hover:shadow-xl transition-all duration-300 w-fit"
                                >
                                    Sign Up
                                </motion.a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
