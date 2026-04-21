"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Clock, Info } from "lucide-react";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

const hours = Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0'));
const minutes = Array.from({ length: 12 }, (_, i) => (i * 5).toString().padStart(2, '0'));
const periods = ["AM", "PM"];

function ScrollPicker({ items, selected, onSelect, label }: { items: string[], selected: string, onSelect: (v: string) => void, label: string }) {
    return (
        <div className="h-40 w-20 relative overflow-hidden">
            <div className="absolute top-1/2 -translate-y-1/2 w-full h-10 border-y-2 border-primary/50 bg-primary/5 z-10 pointer-events-none" />
            <div className="h-full overflow-y-auto snap-y snap-mandatory no-scrollbar text-center py-[60px]"
                onScroll={(e) => {
                    // Simple snapping logic placeholder
                }}>
                {items.map(item => (
                    <div
                        key={item}
                        onClick={() => onSelect(item)}
                        className={cn(
                            "h-10 flex items-center justify-center snap-center cursor-pointer transition-all",
                            selected === item ? "text-2xl font-bold text-gray-900 dark:text-white scale-110" : "text-lg text-gray-400"
                        )}
                    >
                        {item}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default function TimeSelectionPage() {
    const [hour, setHour] = useState("01");
    const [minute, setMinute] = useState("30");
    const [period, setPeriod] = useState("PM");
    const [isSuccess, setIsSuccess] = useState(false);

    const handleConfirm = () => {
        setIsSuccess(true);
    };

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-green-500 flex flex-col items-center justify-center text-white p-8 absolute inset-0 z-50">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-8"
                >
                    <div className="text-4xl">🎉</div>
                </motion.div>
                <h1 className="text-3xl font-bold mb-2 text-center">Booking Confirmed!</h1>
                <p className="text-white/90 text-center mb-8">Your food will be hot & ready at {hour}:{minute} {period} on arrival.</p>
                <Link href="/home" className="w-full">
                    <Button className="bg-white text-green-600 hover:bg-gray-100 shadow-xl">Go to Home</Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black flex flex-col">
            <header className="p-4 flex items-center gap-4 bg-white dark:bg-neutral-900 shadow-sm z-20">
                <Link href="/restaurant/1">
                    <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </Link>
                <h1 className="text-lg font-bold">Select Arrival Time</h1>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center p-8">
                <div className="text-center mb-8">
                    <p className="text-sm text-gray-500 mb-1">Estimated Prep Time: 25 mins</p>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">When will you serve?</h2>
                </div>

                {/* Time Picker Wheel (Simulated) */}
                <div className="flex gap-4 items-center justify-center bg-white dark:bg-neutral-900 px-8 py-4 rounded-3xl shadow-xl border border-gray-100 dark:border-neutral-800 mb-12">
                    <ScrollPicker items={hours} selected={hour} onSelect={setHour} label="Hour" />
                    <span className="text-2xl font-bold text-gray-300">:</span>
                    <ScrollPicker items={minutes} selected={minute} onSelect={setMinute} label="Min" />
                    <div className="flex flex-col ml-4 gap-2">
                        {periods.map(p => (
                            <button
                                key={p}
                                onClick={() => setPeriod(p)}
                                className={cn(
                                    "px-3 py-1 rounded-lg text-xs font-bold transition-all",
                                    period === p ? "bg-primary text-black shadow-lg" : "bg-gray-100 text-gray-400"
                                )}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="w-full max-w-xs bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl flex gap-3 items-start border border-blue-100 dark:border-blue-900/50 mb-auto">
                    <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-700 dark:text-blue-300">
                        We recommend arriving by {hour}:{minute} {period} to enjoy your meal piping hot. We'll start prep 30 mins prior.
                    </p>
                </div>
            </main>

            <div className="p-4 bg-white dark:bg-neutral-900 border-t border-gray-100 dark:border-neutral-800">
                <Button onClick={handleConfirm} className="w-full text-lg font-bold shadow-2xl shadow-primary/30">
                    Confirm & Pre-Pay
                </Button>
            </div>
        </div>
    );
}
