"use client";

import { motion } from "framer-motion";

export default function BuildingRise() {
    const pathVariants: any = {
        hidden: { pathLength: 0, opacity: 0 },
        visible: {
            pathLength: 1,
            opacity: 1,
            transition: {
                duration: 2,
                ease: "easeInOut"
            }
        }
    };

    const fillVariants: any = {
        hidden: { fillOpacity: 0 },
        visible: {
            fillOpacity: 1,
            transition: {
                delay: 2,
                duration: 1
            }
        }
    };

    return (
        <div className="flex justify-center items-end h-64 w-full overflow-hidden">
            <motion.svg
                width="300"
                height="250"
                viewBox="0 0 300 250"
                className="stroke-gray-800 dark:stroke-white stroke-2"
                initial="hidden"
                animate="visible"
            >
                {/* Main Building Body */}
                <motion.path
                    d="M50 250 L50 100 L150 50 L250 100 L250 250 Z"
                    fill="currentColor"
                    className="text-yellow-100 dark:text-yellow-900/30"
                    variants={{ ...pathVariants, ...fillVariants }}
                />

                {/* Roof Outline */}
                <motion.path
                    d="M50 100 L150 50 L250 100"
                    fill="none"
                    variants={pathVariants}
                />

                {/* Windows */}
                {/* Left Windows */}
                <motion.rect x="70" y="120" width="40" height="30" rx="4" fill="none" variants={pathVariants} />
                <motion.rect x="70" y="170" width="40" height="30" rx="4" fill="none" variants={pathVariants} />

                {/* Right Windows */}
                <motion.rect x="190" y="120" width="40" height="30" rx="4" fill="none" variants={pathVariants} />
                <motion.rect x="190" y="170" width="40" height="30" rx="4" fill="none" variants={pathVariants} />

                {/* Door - Animated opening potentially? For now, simple outline */}
                <motion.path
                    d="M130 250 L130 180 Q150 170 170 180 L170 250"
                    fill="none"
                    variants={pathVariants}
                />

                {/* SRM Text Hint */}
                <motion.text
                    x="150" y="140"
                    textAnchor="middle"
                    className="text-xs font-bold fill-current text-gray-400 opacity-50"
                    stroke="none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    transition={{ delay: 2.5 }}
                >
                    SRM
                </motion.text>

            </motion.svg>
        </div>
    );
}
