"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Briefcase, MapPin, Clock, ArrowLeft, CheckCircle } from "lucide-react";
import { STRAPI_API } from "@/lib/strapi";

export default function JobDetailsPage() {
    const params = useParams();
    const { id } = params;

    const [job, setJob] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        if (!id) return;

        const fetchJobDetails = async () => {
            try {
                // Fetch specific job by documentId
                const res = await fetch(`${STRAPI_API.openPositions}/${id}`);

                if (!res.ok) {
                    throw new Error("Failed to fetch job");
                }

                const data = await res.json();
                console.log("Job data received:", data);
                // Handle Strapi response structure: data.data is the job object
                setJob(data.data);
            } catch (err) {
                console.error("Error fetching job details:", err);
                setError(true);
            }
            setLoading(false);
        };

        fetchJobDetails();
    }, [id]);

    if (loading) {
        return (
            <>
                <Navigation />
                <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-950">
                    <div className="text-center">
                        <div className="w-16 h-16 border-4 border-[#245592] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-600 dark:text-gray-400">Loading job details...</p>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    if (error) {
        return (
            <>
                <Navigation />
                <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-950">
                    <div className="text-center max-w-md px-6">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Job Not Found</h1>
                        <p className="text-gray-600 dark:text-gray-400 mb-8">
                            The position you are looking for might have been closed or removed.
                        </p>
                        <Link href="/career">
                            <Button
                                variant="outline"
                                className="rounded-full px-8 py-3"
                            >
                                Back to Careers
                            </Button>
                        </Link>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    if (!job) {
        return (
            <>
                <Navigation />
                <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-950">
                    <div className="text-center">
                        <div className="w-16 h-16 border-4 border-[#245592] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-600 dark:text-gray-400">Loading job details...</p>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navigation />

            <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pt-28 pb-20">

                {/* Back Button */}
                <div className="container mx-auto px-6 max-w-5xl mb-8">
                    <Link
                        href="/career"
                        className="flex items-center text-gray-600 dark:text-gray-400 hover:text-[#245592] dark:hover:text-[#01d3ff] transition-colors w-fit"
                    >
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        Back to Jobs
                    </Link>
                </div>

                <div className="container mx-auto px-6 max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Card className="rounded-3xl shadow-xl overflow-hidden bg-white dark:bg-slate-900 border-none">

                            {/* Header Section */}
                            <div className="bg-gradient-to-r from-[#245592] to-[#01d3ff] p-10 md:p-14 text-white">
                                <h1 className="text-3xl md:text-5xl font-bold mb-6">{job.title || job.attributes?.title}</h1>

                                <div className="flex flex-wrap gap-6 text-white/90">
                                    <div className="flex items-center bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                                        <MapPin className="w-5 h-5 mr-2" />
                                        <span>{job.location || job.attributes?.location || "Remote"}</span>
                                    </div>
                                    {(job.jobType || job.attributes?.jobType) && (
                                        <div className="flex items-center bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                                            <Briefcase className="w-5 h-5 mr-2" />
                                            <span>{job.jobType || job.attributes?.jobType}</span>
                                        </div>
                                    )}
                                    {(job.reportsTo || job.attributes?.reportsTo) && (
                                        <div className="flex items-center bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                                            <Briefcase className="w-5 h-5 mr-2" />
                                            <span>Reports to: {job.reportsTo || job.attributes?.reportsTo}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <CardContent className="p-8 md:p-14">
                                <div className="grid md:grid-cols-3 gap-12">

                                    {/* Main Content */}
                                    <div className="md:col-span-2 space-y-10">
                                        {(job.roleSummary || job.attributes?.roleSummary) && (
                                            <section>
                                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Role Summary</h2>
                                                <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                                                    {job.roleSummary || job.attributes?.roleSummary}
                                                </div>
                                            </section>
                                        )}

                                        {(job.description || job.attributes?.description) && (
                                            <section>
                                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">About the Role</h2>
                                                <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                                                    {job.description || job.attributes?.description}
                                                </div>
                                            </section>
                                        )}

                                        {/* Responsibilities */}
                                        {(job.responsibilities || job.attributes?.responsibilities) && (
                                            <section>
                                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Responsibilities</h2>
                                                {(() => {
                                                    const resp = job.responsibilities || job.attributes?.responsibilities;
                                                    if (Array.isArray(resp)) {
                                                        return (
                                                            <ul className="space-y-3">
                                                                {resp.map((item: any, i: number) => (
                                                                    <li key={i} className="flex items-start text-gray-600 dark:text-gray-300">
                                                                        <CheckCircle className="w-5 h-5 text-[#245592] mr-3 mt-1 flex-shrink-0" />
                                                                        <span>{typeof item === 'string' ? item : item.children?.[0]?.text}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        );
                                                    }
                                                    // Parse string with bullet points or newlines
                                                    const items = resp.split('\n').filter((line: string) => line.trim());
                                                    return (
                                                        <ul className="space-y-3">
                                                            {items.map((item: string, i: number) => (
                                                                <li key={i} className="flex items-start text-gray-600 dark:text-gray-300">
                                                                    <CheckCircle className="w-5 h-5 text-[#245592] mr-3 mt-1 flex-shrink-0" />
                                                                    <span>{item.replace(/^[-•*]\s*/, '')}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    );
                                                })()}
                                            </section>
                                        )}

                                        {/* Required Experience */}
                                        {(job.requiredExperience || job.attributes?.requiredExperience) && (
                                            <section>
                                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Required Experience</h2>
                                                {(() => {
                                                    const exp = job.requiredExperience || job.attributes?.requiredExperience;
                                                    if (Array.isArray(exp)) {
                                                        return (
                                                            <ul className="space-y-3">
                                                                {exp.map((item: any, i: number) => (
                                                                    <li key={i} className="flex items-start text-gray-600 dark:text-gray-300">
                                                                        <CheckCircle className="w-5 h-5 text-[#01d3ff] mr-3 mt-1 flex-shrink-0" />
                                                                        <span>{typeof item === 'string' ? item : item.children?.[0]?.text}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        );
                                                    }
                                                    const items = exp.split('\n').filter((line: string) => line.trim());
                                                    return (
                                                        <ul className="space-y-3">
                                                            {items.map((item: string, i: number) => (
                                                                <li key={i} className="flex items-start text-gray-600 dark:text-gray-300">
                                                                    <CheckCircle className="w-5 h-5 text-[#01d3ff] mr-3 mt-1 flex-shrink-0" />
                                                                    <span>{item.replace(/^[-•*]\s*/, '')}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    );
                                                })()}
                                            </section>
                                        )}

                                        {/* Preferred Experience */}
                                        {(job.preferredExperience || job.attributes?.preferredExperience) && (
                                            <section>
                                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Preferred Experience</h2>
                                                {(() => {
                                                    const exp = job.preferredExperience || job.attributes?.preferredExperience;
                                                    if (Array.isArray(exp)) {
                                                        return (
                                                            <ul className="space-y-3">
                                                                {exp.map((item: any, i: number) => (
                                                                    <li key={i} className="flex items-start text-gray-600 dark:text-gray-300">
                                                                        <CheckCircle className="w-5 h-5 text-[#245592] mr-3 mt-1 flex-shrink-0" />
                                                                        <span>{typeof item === 'string' ? item : item.children?.[0]?.text}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        );
                                                    }
                                                    const items = exp.split('\n').filter((line: string) => line.trim());
                                                    return (
                                                        <ul className="space-y-3">
                                                            {items.map((item: string, i: number) => (
                                                                <li key={i} className="flex items-start text-gray-600 dark:text-gray-300">
                                                                    <CheckCircle className="w-5 h-5 text-[#245592] mr-3 mt-1 flex-shrink-0" />
                                                                    <span>{item.replace(/^[-•*]\s*/, '')}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    );
                                                })()}
                                            </section>
                                        )}

                                        {/* Success Criteria */}
                                        {(job.successCriteria || job.attributes?.successCriteria) && (
                                            <section>
                                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Success Criteria</h2>
                                                {(() => {
                                                    const criteria = job.successCriteria || job.attributes?.successCriteria;
                                                    if (Array.isArray(criteria)) {
                                                        return (
                                                            <ul className="space-y-3">
                                                                {criteria.map((item: any, i: number) => (
                                                                    <li key={i} className="flex items-start text-gray-600 dark:text-gray-300">
                                                                        <CheckCircle className="w-5 h-5 text-[#01d3ff] mr-3 mt-1 flex-shrink-0" />
                                                                        <span>{typeof item === 'string' ? item : item.children?.[0]?.text}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        );
                                                    }
                                                    const items = criteria.split('\n').filter((line: string) => line.trim());
                                                    return (
                                                        <ul className="space-y-3">
                                                            {items.map((item: string, i: number) => (
                                                                <li key={i} className="flex items-start text-gray-600 dark:text-gray-300">
                                                                    <CheckCircle className="w-5 h-5 text-[#01d3ff] mr-3 mt-1 flex-shrink-0" />
                                                                    <span>{item.replace(/^[-•*]\s*/, '')}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    );
                                                })()}
                                            </section>
                                        )}

                                        {/* Problem Solutioning Questions */}
                                        {(job.problemSolutioningQuestions || job.attributes?.problemSolutioningQuestions) && (
                                            <section className="bg-blue-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-blue-200 dark:border-slate-700">
                                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Problem Solving Challenge</h2>
                                                <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                                                    {job.problemSolutioningQuestions || job.attributes?.problemSolutioningQuestions}
                                                </div>
                                            </section>
                                        )}

                                        {/* Evaluation Criteria */}
                                        {(job.evaluationCriteria || job.attributes?.evaluationCriteria) && (
                                            <section className="bg-amber-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-amber-200 dark:border-slate-700">
                                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Evaluation Criteria</h2>
                                                <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                                                    {job.evaluationCriteria || job.attributes?.evaluationCriteria}
                                                </div>
                                            </section>
                                        )}

                                        {/* Old fallback for requirements if no other fields exist */}
                                        {!job.requiredExperience && !job.attributes?.requiredExperience && (job.requirements || job.attributes?.requirements) && (
                                            <section>
                                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Requirements</h2>
                                                <ul className="space-y-3">
                                                    {Array.isArray(job.requirements || job.attributes?.requirements) ? (job.requirements || job.attributes?.requirements).map((item: any, i: number) => (
                                                        <li key={i} className="flex items-start text-gray-600 dark:text-gray-300">
                                                            <CheckCircle className="w-5 h-5 text-[#01d3ff] mr-3 mt-1 flex-shrink-0" />
                                                            <span>{typeof item === 'string' ? item : item.children?.[0]?.text}</span>
                                                        </li>
                                                    )) : (
                                                        <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                                                            {job.requirements || job.attributes?.requirements}
                                                        </div>
                                                    )}
                                                </ul>
                                            </section>
                                        )}
                                    </div>

                                    {/* Sidebar */}
                                    <div className="md:col-span-1">
                                        <div className="bg-gray-50 dark:bg-slate-950 p-8 rounded-2xl sticky top-28 border dark:border-slate-800 space-y-6">
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Ready to apply?</h3>
                                                <p className="text-gray-600 dark:text-gray-400 mb-8">
                                                    Join our team and help us build the future of sustainable infrastructure and AI.
                                                </p>

                                                <Link href={`/career/apply?jobId=${job.documentId || job.id}`} className="block w-full">
                                                    <Button
                                                        className="w-full py-6 text-lg font-semibold rounded-xl bg-gradient-to-r from-[#245592] to-[#01d3ff] shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
                                                    >
                                                        Apply for this Role
                                                    </Button>
                                                </Link>
                                            </div>

                                            {/* Evaluation Weightage */}
                                            {((job.resumeWeightage || job.attributes?.resumeWeightage) ||
                                              (job.problemSolutioningWeightage || job.attributes?.problemSolutioningWeightage)) && (
                                                <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
                                                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Evaluation Breakdown</h4>
                                                    <div className="space-y-3">
                                                        {(job.resumeWeightage || job.attributes?.resumeWeightage) && (
                                                            <div className="flex justify-between items-center">
                                                                <span className="text-sm text-gray-600 dark:text-gray-400">Resume</span>
                                                                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                                                                    {job.resumeWeightage || job.attributes?.resumeWeightage}%
                                                                </span>
                                                            </div>
                                                        )}
                                                        {(job.problemSolutioningWeightage || job.attributes?.problemSolutioningWeightage) && (
                                                            <div className="flex justify-between items-center">
                                                                <span className="text-sm text-gray-600 dark:text-gray-400">Problem Solving</span>
                                                                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                                                                    {job.problemSolutioningWeightage || job.attributes?.problemSolutioningWeightage}%
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            )}

                                            <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
                                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Share this opening</p>
                                                <div className="flex gap-4">
                                                    {['LinkedIn', 'Twitter', 'Email'].map((social) => (
                                                        <button
                                                            key={social}
                                                            className="text-gray-400 hover:text-[#245592] dark:hover:text-[#01d3ff] text-sm font-medium transition-colors"
                                                            onClick={() => {
                                                                if (typeof window !== 'undefined') {
                                                                    navigator.clipboard.writeText(window.location.href);
                                                                    alert('Link copied to clipboard!');
                                                                }
                                                            }}
                                                        >
                                                            {social}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </>
    );
}
