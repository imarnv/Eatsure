"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function SteamingBowl() {
    // Steam particles configuration
    const steamParticles = Array.from({ length: 3 });

    return (
        <div className="relative w-64 h-64 mx-auto flex items-center justify-center">
            {/* Bowl Image / Illustration */}
            <motion.div
                className="relative z-10 w-48 h-48 drop-shadow-2xl"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <Image
                    src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80"
                    alt="Delicious Bowl"
                    fill
                    className="object-cover rounded-full border-4 border-white shadow-xl"
                />
            </motion.div>

            {/* Steam Effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 z-0 w-full flex justify-center gap-4">
                {steamParticles.map((_, i) => (
                    <motion.div
                        key={i}
                        className="w-4 h-12 bg-gray-200 dark:bg-gray-600 rounded-full blur-xl opacity-0"
                        animate={{
                            y: [-10, -60],
                            scale: [1, 2],
                            opacity: [0, 0.4, 0],
                        }}
                        transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            delay: i * 0.8,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
