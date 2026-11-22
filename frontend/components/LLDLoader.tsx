
"use client";

import { useEffect, useState } from "react";
import { BrainCircuit } from "lucide-react";

const facts = [
    "Encapsulation protects an object's internal state.",
    "Abstraction hides implementation details.",
    "Polymorphism enables flexible object behavior.",
    "Composition often favors flexibility over inheritance.",
    "SOLID principles improve maintainability.",
    "Factory Pattern centralizes object creation.",
    "Observer Pattern enables event-driven communication.",
    "Singleton Pattern restricts class instantiation.",
    "Strategy Pattern makes algorithms interchangeable.",
    "Dependency Injection reduces tight coupling.",
    "Interfaces define contracts between components.",
    "Low coupling improves system flexibility.",
    "High cohesion keeps related responsibilities together.",
    "Design patterns solve recurring software design problems.",
    "Open-Closed Principle favors extension over modification.",
];

interface LLDLoaderProps {
    className?: string;
}

export default function LLDLoader({ className = "" }: LLDLoaderProps) {
    const [factIndex, setFactIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setFactIndex((current) => (current + 1) % facts.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div
            className={`flex flex-1 w-full flex-col items-center justify-center bg-slate-50 px-5 ${className}`}
        >
            <div className="flex flex-col items-center text-center">
                <div className="relative mb-7 flex h-16 w-16 items-center justify-center">
                    <div className="absolute inset-0 rounded-2xl border-2 border-slate-200 border-t-slate-900 animate-spin" />
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900">
                        <BrainCircuit className="h-6 w-6 animate-pulse text-white" />
                    </div>
                </div>

                <p className="text-xs font-semibold tracking-[0.2em] text-slate-400">
                    LLD PRACTICE PLATFORM
                </p>

                <h2 className="mt-3 text-lg font-semibold text-slate-800">
                    Preparing your workspace
                </h2>

                <div
                    className="mt-5 flex min-h-12 max-w-md items-center justify-center"
                    aria-live="polite"
                >
                    <p
                        key={factIndex}
                        className="animate-pulse text-sm leading-6 text-slate-500"
                    >
                        ✦ {facts[factIndex]}
                    </p>
                </div>

                <div className="mt-5 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-500 [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-600" />
                </div>
            </div>
        </div>
    );
}
