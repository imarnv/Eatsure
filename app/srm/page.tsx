"use client";

import { motion } from "framer-motion";
import BuildingRise from "@/components/animations/BuildingRise";
import { ArrowLeft, Clock, MapPin } from "lucide-react";
import Link from "next/link";
import Card from "@/components/ui/Card";

const canteens = [
    { id: 1, name: "Java Green", location: "Tech Park, 1st Floor", status: "Open", time: "closes 10 PM", color: "bg-green-100 text-green-700" },
    { id: 2, name: "Fusion 49", location: "University Building", status: "Busy", time: "15 min wait", color: "bg-orange-100 text-orange-700" },
    { id: 3, name: "Sannghi", location: "Bio Tech Block", status: "Closed", time: "opens 8 AM", color: "bg-red-100 text-red-700" },
    { id: 4, name: "Management Canteen", location: "MBA Block", status: "Open", time: "closes 6 PM", color: "bg-green-100 text-green-700" },
];

export default function SRMPage() {
    return (
        <div className="min-h-screen bg-yellow-50 dark:bg-yellow-950/20">
            <header className="fixed top-0 left-0 right-0 z-50 p-4 flex items-center gap-4 bg-yellow-50/90 dark:bg-black/90 backdrop-blur-md max-w-md mx-auto">
                <Link href="/home" className="p-2 -ml-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors">
                    <ArrowLeft className="w-5 h-5 text-yellow-800 dark:text-yellow-200" />
                </Link>
                <span className="font-bold text-yellow-900 dark:text-yellow-100">SRM Campus Eats</span>
            </header>

            <div className="pt-20 px-8 pb-8">
                <BuildingRise />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.5 }}
                    className="text-center mt-2 mb-8"
                >
                    <h1 className="text-2xl font-black text-yellow-900 dark:text-yellow-50">Campus Canteens</h1>
                    <p className="text-yellow-700 dark:text-yellow-200/70 text-sm">Real-time status & pre-booking</p>
                </motion.div>

                <div className="space-y-4">
                    {canteens.map((canteen, i) => (
                        <motion.div
                            key={canteen.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 2.8 + (i * 0.1) }}
                        >
                            <Link href={`/restaurant/${canteen.id}`}>
                                <Card className="p-4 border-l-4 border-l-yellow-400 hover:bg-yellow-100/50 dark:hover:bg-yellow-900/30 transition-colors">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-gray-900 dark:text-white">{canteen.name}</h3>
                                            <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                                                <MapPin className="w-3 h-3" /> {canteen.location}
                                            </div>
                                        </div>
                                        <div className={`px-2 py-1 rounded-md text-xs font-bold ${canteen.color}`}>
                                            {canteen.status}
                                        </div>
                                    </div>
                                    <div className="mt-3 flex items-center gap-2 text-xs font-medium text-gray-400">
                                        <Clock className="w-3 h-3" /> {canteen.time}
                                    </div>
                                </Card>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
