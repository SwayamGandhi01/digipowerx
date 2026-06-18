"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Line =
    | { type: "command"; text: string }
    | { type: "success"; text: string }
    | { type: "info"; text: string }
    | { type: "label"; label: string; value: string; valueClass?: string };

const SCRIPT: Line[] = [
    { type: "command", text: "neocloudz init --gpu h100 --count 8" },
    { type: "info", text: "Authenticating with DigiPowerX Tier III..." },
    { type: "success", text: "Node allocated: us-east-dpx-3a" },
    { type: "info", text: "Provisioning 8x H100 SXM5 (80GB)..." },
    { type: "success", text: "NVLink fabric initialized" },
    { type: "success", text: "Network: 400Gbps InfiniBand" },
    { type: "command", text: "neocloudz status" },
    { type: "label", label: "Instance", value: "nc-9f2a8b14" },
    { type: "label", label: "Region", value: "US-East / DPX-3" },
    { type: "label", label: "GPUs", value: "8x H100 SXM5" },
    { type: "label", label: "Status", value: "● RUNNING", valueClass: "text-emerald-400" },
    { type: "label", label: "Uptime", value: "99.998%" },
];

const TYPE_SPEED = 18;
const LINE_DELAY = 220;
const RESTART_DELAY = 4500;

export default function NeoCloudzTerminal() {
    const [completed, setCompleted] = useState<Line[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [typed, setTyped] = useState("");

    useEffect(() => {
        if (currentIndex >= SCRIPT.length) {
            const t = setTimeout(() => {
                setCompleted([]);
                setCurrentIndex(0);
                setTyped("");
            }, RESTART_DELAY);
            return () => clearTimeout(t);
        }

        const line = SCRIPT[currentIndex];
        const fullText =
            line.type === "label" ? `${line.label}: ${line.value}` : line.text;

        if (typed.length < fullText.length) {
            const t = setTimeout(() => {
                setTyped(fullText.slice(0, typed.length + 1));
            }, TYPE_SPEED);
            return () => clearTimeout(t);
        }

        const t = setTimeout(() => {
            setCompleted((prev) => [...prev, line]);
            setCurrentIndex((i) => i + 1);
            setTyped("");
        }, LINE_DELAY);
        return () => clearTimeout(t);
    }, [typed, currentIndex]);

    const renderLine = (line: Line, key: string, partial?: string) => {
        if (line.type === "command") {
            return (
                <div key={key} className="flex">
                    <span className="text-gray-500 mr-2 select-none">$</span>
                    <span className="text-gray-100">{partial ?? line.text}</span>
                </div>
            );
        }
        if (line.type === "success") {
            return (
                <div key={key} className="text-emerald-400">
                    <span className="mr-2">✓</span>
                    <span>{partial ?? line.text}</span>
                </div>
            );
        }
        if (line.type === "info") {
            return (
                <div key={key} className="text-gray-400">
                    {partial ?? line.text}
                </div>
            );
        }
        // label
        const text = partial ?? `${line.label}: ${line.value}`;
        const sepIndex = text.indexOf(":");
        if (sepIndex === -1) {
            return (
                <div key={key} className="text-gray-300">
                    {text}
                </div>
            );
        }
        const labelPart = text.slice(0, sepIndex + 1);
        const valuePart = text.slice(sepIndex + 1);
        return (
            <div key={key} className="text-gray-300">
                <span>{labelPart}</span>
                <span className={line.valueClass ?? "text-gray-100"}>{valuePart}</span>
            </div>
        );
    };

    const currentLine = SCRIPT[currentIndex];

    return (
        <div className="relative">
            {/* Glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#245592]/30 to-[#01d3ff]/30 blur-2xl opacity-40 rounded-2xl" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative rounded-xl overflow-hidden border border-slate-700/60 bg-[#0b1220] shadow-2xl"
            >
                {/* Title bar */}
                <div className="flex items-center px-4 py-3 bg-[#0f172a] border-b border-slate-700/60">
                    <div className="flex space-x-2">
                        <span className="w-3 h-3 rounded-full bg-red-500" />
                        <span className="w-3 h-3 rounded-full bg-yellow-500" />
                        <span className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <div className="flex-1 text-center text-xs text-gray-400 font-mono">
                        neocloudz — gpu-instance
                    </div>
                </div>

                {/* Body */}
                <div className="p-5 font-mono text-[13px] md:text-sm leading-6 min-h-[360px] md:min-h-[420px]">
                    {completed.map((line, i) => renderLine(line, `done-${i}`))}
                    {currentLine && typed.length > 0 && renderLine(currentLine, "typing", typed)}
                    <div className="flex items-center mt-1">
                        <span className="text-gray-500 mr-2 select-none">$</span>
                        <motion.span
                            className="inline-block w-2 h-4 bg-[#01d3ff]"
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                        />
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
