"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowLeft, Upload, CheckCircle } from "lucide-react";
import { STRAPI_API } from "@/lib/strapi";

function ApplyPageContent() {
    const searchParams = useSearchParams();
    const jobId = searchParams.get("jobId");

    const [job, setJob] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    // Form states
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [interstedRole, setInterstedRole] = useState("");
    const [portfolio_Link, setPortfolio_Link] = useState("");
    const [resume, setResume] = useState<File | null>(null);
    const [problemSolutionAttachment, setProblemSolutionAttachment] = useState<File | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        if (!jobId) return;

        const fetchJobDetails = async () => {
            try {
                const res = await fetch(`${STRAPI_API.openPositions}/${jobId}`);
                if (res.ok) {
                    const data = await res.json();
                    setJob(data.data);
                    // Pre-populate the interested role with the job title
                    if (data.data?.title) {
                        setInterstedRole(data.data.title);
                    }
                }
            } catch (err) {
                console.error("Error fetching job details:", err);
            }
            setLoading(false);
        };

        fetchJobDetails();
    }, [jobId]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!fullName || !email || !phone || !resume) {
            alert("Please fill all required fields including your resume.");
            return;
        }

        setSubmitting(true);

        try {
            // Step 1: Upload files first and get their IDs
            const uploadedFiles: { resumeId?: number; problemSolutionId?: number } = {};

            if (resume) {
                const resumeFormData = new FormData();
                resumeFormData.append('files', resume);

                const uploadRes = await fetch(STRAPI_API.upload, {
                    method: 'POST',
                    body: resumeFormData,
                });

                if (uploadRes.ok) {
                    const uploadResult = await uploadRes.json();
                    uploadedFiles.resumeId = uploadResult[0]?.id;
                    console.log('Resume uploaded:', uploadResult);
                }
            }

            if (problemSolutionAttachment) {
                const problemFormData = new FormData();
                problemFormData.append('files', problemSolutionAttachment);

                const uploadRes = await fetch(STRAPI_API.upload, {
                    method: 'POST',
                    body: problemFormData,
                });

                if (uploadRes.ok) {
                    const uploadResult = await uploadRes.json();
                    uploadedFiles.problemSolutionId = uploadResult[0]?.id;
                    console.log('Problem solution uploaded:', uploadResult);
                }
            }

            // Step 2: Create the career entry with file references
            const payload = {
                data: {
                    fullName,
                    email,
                    phone,
                    interstedRole: interstedRole || job?.title || "",
                    portfolio_Link: portfolio_Link || "",
                    resume: uploadedFiles.resumeId,
                    problemSolutionAttachment: uploadedFiles.problemSolutionId,
                },
            };

            console.log('Submitting application to:', STRAPI_API.careers);
            console.log('Payload:', payload);

            // Submit to Strapi
            const res = await fetch(STRAPI_API.careers, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            const result = await res.json();
            console.log("Submission result:", result);

            if (res.ok && result?.data) {
                setSubmitted(true);
                // Clear form
                setFullName("");
                setEmail("");
                setPhone("");
                setInterstedRole("");
                setPortfolio_Link("");
                setResume(null);
                setProblemSolutionAttachment(null);
            } else {
                console.error("Submission failed:", result);
                alert(`Submission failed: ${result?.error?.message || "Please try again later."}`);
            }
        } catch (err) {
            console.error("Error submitting application:", err);
            alert("Something went wrong. Please try again later.");
        }

        setSubmitting(false);
    };

    if (submitted) {
        return (
            <>
                <Navigation />
                <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pt-28 pb-20">
                    <div className="container mx-auto px-6 max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-center"
                        >
                            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
                            </div>
                            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                                Application Submitted!
                            </h1>
                            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                                Thank you for applying. We'll review your application and get back to you soon.
                            </p>
                            <div className="flex gap-4 justify-center">
                                <Link href="/career">
                                    <Button className="px-8 py-3 rounded-full bg-gradient-to-r from-[#245592] to-[#01d3ff]">
                                        View More Jobs
                                    </Button>
                                </Link>
                                <Link href="/">
                                    <Button variant="outline" className="px-8 py-3 rounded-full">
                                        Back to Home
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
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
                <div className="container mx-auto px-6 max-w-4xl mb-8">
                    <Link
                        href={job?.documentId ? `/career/${job.documentId}` : (jobId ? `/career/${jobId}` : "/career")}
                        className="flex items-center text-gray-600 dark:text-gray-400 hover:text-[#245592] dark:hover:text-[#01d3ff] transition-colors w-fit"
                    >
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        Back to Job Details
                    </Link>
                </div>

                <div className="container mx-auto px-6 max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Card className="rounded-3xl shadow-xl bg-white dark:bg-slate-900 border-none">
                            {/* Header */}
                            <div className="bg-gradient-to-r from-[#245592] to-[#01d3ff] p-10 md:p-14 text-white rounded-t-3xl">
                                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                                    Apply for {loading ? "Position" : job?.title || "Position"}
                                </h1>
                                <p className="text-white/90 text-lg">
                                    Fill out the form below to submit your application
                                </p>
                            </div>

                            <CardContent className="p-8 md:p-14">
                                <form onSubmit={handleSubmit} className="space-y-8">
                                    {/* Personal Information */}
                                    <div>
                                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                            Personal Information
                                        </h2>
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                                    Full Name <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    value={fullName}
                                                    onChange={(e) => setFullName(e.target.value)}
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#245592] focus:border-transparent outline-none"
                                                    placeholder="John Doe"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                                    Email <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="email"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#245592] focus:border-transparent outline-none"
                                                    placeholder="john@example.com"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6 mt-6">
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                                    Phone Number <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="tel"
                                                    value={phone}
                                                    onChange={(e) => setPhone(e.target.value)}
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#245592] focus:border-transparent outline-none"
                                                    placeholder="+1 (555) 123-4567"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                                    Interested Role
                                                </label>
                                                <input
                                                    type="text"
                                                    value={interstedRole || job?.title || ""}
                                                    onChange={(e) => setInterstedRole(e.target.value)}
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#245592] focus:border-transparent outline-none"
                                                    placeholder="e.g., Network Architect"
                                                />
                                            </div>
                                        </div>

                                        <div className="mt-6">
                                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                                Portfolio Link
                                            </label>
                                            <input
                                                type="url"
                                                value={portfolio_Link}
                                                onChange={(e) => setPortfolio_Link(e.target.value)}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#245592] focus:border-transparent outline-none"
                                                placeholder="https://yourportfolio.com or LinkedIn profile"
                                            />
                                        </div>
                                    </div>

                                    {/* Resume Upload */}
                                    <div>
                                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                            Resume <span className="text-red-500">*</span>
                                        </h2>
                                        <div className="border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-xl p-8 text-center">
                                            <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                                            <label className="cursor-pointer">
                                                <span className="text-[#245592] dark:text-[#01d3ff] font-semibold hover:underline">
                                                    Click to upload
                                                </span>
                                                <span className="text-gray-600 dark:text-gray-400"> or drag and drop</span>
                                                <input
                                                    type="file"
                                                    accept=".pdf,.doc,.docx"
                                                    onChange={(e) => setResume(e.target.files?.[0] || null)}
                                                    className="hidden"
                                                    required
                                                />
                                            </label>
                                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                                                PDF, DOC, DOCX (Max 10MB)
                                            </p>
                                            {resume && (
                                                <p className="text-sm text-green-600 dark:text-green-400 mt-4 font-semibold">
                                                    ✓ {resume.name}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Problem Solution Upload (if applicable) */}
                                    {job?.problemSolutioningQuestions && (
                                        <div>
                                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                                Problem Solution Document
                                            </h2>
                                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                                {job.evaluationCriteria || "Please attach your solution to the problem-solving challenge mentioned in the job description."}
                                            </p>
                                            <div className="border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-xl p-8 text-center">
                                                <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                                                <label className="cursor-pointer">
                                                    <span className="text-[#245592] dark:text-[#01d3ff] font-semibold hover:underline">
                                                        Click to upload
                                                    </span>
                                                    <span className="text-gray-600 dark:text-gray-400"> or drag and drop</span>
                                                    <input
                                                        type="file"
                                                        accept=".pdf,.doc,.docx"
                                                        onChange={(e) => setProblemSolutionAttachment(e.target.files?.[0] || null)}
                                                        className="hidden"
                                                    />
                                                </label>
                                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                                                    PDF, DOC, DOCX (Max 10MB)
                                                </p>
                                                {problemSolutionAttachment && (
                                                    <p className="text-sm text-green-600 dark:text-green-400 mt-4 font-semibold">
                                                        ✓ {problemSolutionAttachment.name}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Submit Button */}
                                    <div className="flex gap-4 pt-6">
                                        <Button
                                            type="submit"
                                            disabled={submitting}
                                            className="flex-1 py-6 text-lg font-semibold rounded-xl bg-gradient-to-r from-[#245592] to-[#01d3ff] shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {submitting ? "Submitting..." : "Submit Application"}
                                        </Button>
                                        <Link href={job?.documentId ? `/career/${job.documentId}` : (jobId ? `/career/${jobId}` : "/career")} className="flex-shrink-0">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                className="py-6 px-8 text-lg font-semibold rounded-xl"
                                            >
                                                Cancel
                                            </Button>
                                        </Link>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default function ApplyPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pt-28 pb-20 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-[#245592] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 dark:text-gray-400">Loading application form...</p>
                </div>
            </div>
        }>
            <ApplyPageContent />
        </Suspense>
    );
}
