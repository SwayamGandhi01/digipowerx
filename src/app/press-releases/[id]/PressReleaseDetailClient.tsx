"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowLeft, Download, Share2, X, Facebook, Twitter, Linkedin, Mail, Link as LinkIcon } from 'lucide-react';
import { FadeIn } from "@/components/animations/FadeIn";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface PressRelease {
    id: string;
    title: string;
    date: string;
    category: string;
    content: string;
    pdfUrl: string | null;
}

interface PressReleaseDetailClientProps {
    pressRelease: PressRelease;
}

export default function PressReleaseDetailClient({ pressRelease }: PressReleaseDetailClientProps) {
    const [showShareMenu, setShowShareMenu] = useState(false);
    const [copySuccess, setCopySuccess] = useState(false);

    // Share functionality - use window.location only on client
    const currentUrl = typeof window !== 'undefined' ? window.location.href : `https://www.digipowerx.com/press-releases/${pressRelease.id}`;
    const shareTitle = pressRelease.title;
    const pdfViewerSrc = pressRelease.pdfUrl ? `${pressRelease.pdfUrl}#toolbar=1&navpanes=0&scrollbar=1` : null;

    const shareLinks = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
        twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(shareTitle)}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`,
        email: `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(`Check out this press release: ${currentUrl}`)}`
    };

    const handleCopyLink = () => {
        navigator.clipboard.writeText(currentUrl);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
    };

    return (
        <>
            {/* Header Section */}
            <section className="relative mt-6 bg-gradient-to-br from-blue-50 via-white to-blue-100 px-4 py-8 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 sm:mt-10 sm:px-6 sm:py-12">
                <div className="max-w-7xl mx-auto">
                    <FadeIn delay={0.1}>
                        <Link href="/press-releases">
                            <Button variant="outline" className="mb-6 w-full sm:w-auto">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Back to Press Releases
                            </Button>
                        </Link>
                    </FadeIn>

                    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div className="flex-1">
                            <FadeIn delay={0.2}>
                                <div className="mb-4 flex flex-wrap items-center gap-2">
                                    <Calendar className="w-5 h-5 text-brand-cyan" />
                                    <span className="text-sm text-slate-700 dark:text-slate-300">
                                        {pressRelease.date}
                                    </span>
                                </div>
                            </FadeIn>

                            <FadeIn delay={0.3}>
                                <h1 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl lg:text-5xl">
                                    {pressRelease.title}
                                </h1>
                            </FadeIn>

                            <FadeIn delay={0.4}>
                                <span className="inline-block px-3 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full shadow-md">
                                    {pressRelease.category}
                                </span>
                            </FadeIn>
                        </div>

                        {/* Share and Download Buttons */}
                        <FadeIn delay={0.5}>
                            <div className="relative w-full md:w-auto">
                                <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-end">
                                    {/* Download Button */}
                                    {pressRelease.pdfUrl && (
                                        <motion.button
                                            onClick={() => window.open(pressRelease.pdfUrl!, "_blank")}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-lg transition-shadow hover:shadow-xl dark:border-slate-700 dark:bg-slate-800 sm:w-auto"
                                            title="Open PDF"
                                        >
                                            <Download className="w-5 h-5 text-brand-cyan" />
                                            <span className="text-sm font-medium text-slate-900 dark:text-white">Open PDF</span>
                                        </motion.button>
                                    )}

                                    {/* Share Button */}
                                    <motion.button
                                        onClick={() => setShowShareMenu(!showShareMenu)}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-navy to-brand-cyan px-4 py-3 text-white shadow-lg transition-shadow hover:shadow-xl sm:w-auto"
                                        title="Share"
                                    >
                                        <Share2 className="w-5 h-5" />
                                        <span className="text-sm font-medium">Share</span>
                                    </motion.button>
                                </div>

                                {/* Share Menu Dropdown */}
                                {showShareMenu && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9, y: -10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="absolute left-0 right-0 top-full z-50 mt-2 w-full rounded-xl border border-gray-200 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-800 sm:left-auto sm:right-0 sm:w-64"
                                    >
                                        <div className="mb-3 flex items-center justify-between">
                                            <h3 className="font-semibold text-slate-900 dark:text-white">Share this article</h3>
                                            <button
                                                onClick={() => setShowShareMenu(false)}
                                                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>

                                        <div className="space-y-2">
                                            {/* Facebook */}
                                            <a
                                                href={shareLinks.facebook}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-gray-100 dark:hover:bg-slate-700"
                                            >
                                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600">
                                                    <Facebook className="w-4 h-4 text-white" fill="currentColor" />
                                                </div>
                                                <span className="text-sm text-slate-700 dark:text-slate-300">Share on Facebook</span>
                                            </a>

                                            {/* Twitter */}
                                            <a
                                                href={shareLinks.twitter}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-gray-100 dark:hover:bg-slate-700"
                                            >
                                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500">
                                                    <Twitter className="w-4 h-4 text-white" fill="currentColor" />
                                                </div>
                                                <span className="text-sm text-slate-700 dark:text-slate-300">Share on Twitter</span>
                                            </a>

                                            {/* LinkedIn */}
                                            <a
                                                href={shareLinks.linkedin}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-gray-100 dark:hover:bg-slate-700"
                                            >
                                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-700">
                                                    <Linkedin className="w-4 h-4 text-white" fill="currentColor" />
                                                </div>
                                                <span className="text-sm text-slate-700 dark:text-slate-300">Share on LinkedIn</span>
                                            </a>

                                            {/* Email */}
                                            <a
                                                href={shareLinks.email}
                                                className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-gray-100 dark:hover:bg-slate-700"
                                            >
                                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-600">
                                                    <Mail className="w-4 h-4 text-white" />
                                                </div>
                                                <span className="text-sm text-slate-700 dark:text-slate-300">Share via Email</span>
                                            </a>

                                            {/* Copy Link */}
                                            <button
                                                onClick={handleCopyLink}
                                                className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-gray-100 dark:hover:bg-slate-700"
                                            >
                                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-600">
                                                    <LinkIcon className="w-4 h-4 text-white" />
                                                </div>
                                                <span className="text-sm text-slate-700 dark:text-slate-300">
                                                    {copySuccess ? 'Link Copied!' : 'Copy Link'}
                                                </span>
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* PDF Viewer Section */}
            <section className="px-4 py-8 sm:px-6 sm:py-12">
                <div className="max-w-7xl mx-auto">
                    <FadeIn delay={0.6}>
                        {pressRelease.pdfUrl ? (
                            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:rounded-2xl">
                                <div className="border-b border-gray-200 bg-gray-50 p-4 dark:border-slate-700 dark:bg-slate-800 sm:p-5 md:hidden">
                                    <h2 className="text-base font-semibold text-slate-900 dark:text-white">Open PDF</h2>
                                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                                        Mobile browsers do not reliably render embedded PDFs. Open the file directly for the best reading experience.
                                    </p>
                                    <div className="mt-4 flex flex-col gap-3">
                                        <a
                                            href={pressRelease.pdfUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-brand-navy to-brand-cyan px-4 py-3 text-sm font-medium text-white shadow-md transition-opacity hover:opacity-90"
                                        >
                                            <Download className="w-4 h-4" />
                                            Open PDF
                                        </a>
                                        <a
                                            href={pressRelease.pdfUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 transition-colors hover:bg-gray-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
                                        >
                                            Read in browser
                                        </a>
                                    </div>
                                </div>

                                <div className="hidden border-b border-gray-200 bg-gray-50 p-4 dark:border-slate-700 dark:bg-slate-800 sm:p-5 md:block">
                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                        <div>
                                            <h2 className="text-base font-semibold text-slate-900 dark:text-white sm:text-lg">PDF Viewer</h2>
                                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                                                Desktop and tablet view use the embedded PDF viewer. If it feels cramped, open it directly in a new tab.
                                            </p>
                                        </div>
                                        <a
                                            href={pressRelease.pdfUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-brand-navy to-brand-cyan px-4 py-2.5 text-sm font-medium text-white shadow-md transition-opacity hover:opacity-90"
                                        >
                                            <Download className="w-4 h-4" />
                                            Open PDF
                                        </a>
                                    </div>
                                </div>
                                <div className="hidden md:block">
                                    <iframe
                                        src={pdfViewerSrc || undefined}
                                        className="h-[75vh] min-h-[42rem] w-full lg:h-[1000px]"
                                        title={pressRelease.title}
                                        style={{ border: 'none' }}
                                        loading="lazy"
                                    />
                                </div>

                                {/* Fallback link if iframe doesn't work */}
                                <div className="border-t border-gray-200 bg-gray-50 p-4 text-center dark:border-slate-700 dark:bg-slate-800 sm:p-5 hidden md:block">
                                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                                        Having trouble viewing the PDF?
                                    </p>
                                    <a
                                        href={pressRelease.pdfUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-brand-cyan hover:underline font-medium"
                                    >
                                        Open PDF in new tab
                                    </a>
                                </div>
                            </div>
                        ) : (
                            <div className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:rounded-2xl sm:p-12">
                                <p className="text-lg text-slate-700 dark:text-slate-300 mb-6">
                                    {pressRelease.content || "PDF not available for this press release."}
                                </p>
                            </div>
                        )}
                    </FadeIn>
                </div>
            </section>
        </>
    );
}
