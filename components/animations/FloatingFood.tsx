"use client";

import { motion } from "framer-motion";

const foodItems = [
    { icon: "🍔", x: "10%", y: "10%", delay: 0 },
    { icon: "🍕", x: "80%", y: "15%", delay: 2 },
    { icon: "🍜", x: "20%", y: "70%", delay: 1 },
    { icon: "🥗", x: "70%", y: "60%", delay: 3 },
    { icon: "🥤", x: "50%", y: "40%", delay: 0.5 },
    { icon: "🍟", x: "15%", y: "40%", delay: 1.5 },
];

export default function FloatingFood() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40">
            {foodItems.map((item, index) => (
                <motion.div
                    key={index}
                    className="absolute text-4xl sm:text-6xl drop-shadow-lg"
                    initial={{ x: item.x, y: item.y }}
                    animate={{
                        y: [item.y, `calc(${item.y} - 20px)`, item.y],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                        delay: item.delay,
                    }}
                    style={{ left: 0, top: 0 }} // Positioning handled by initial/animate or just inline styles for simplicity? 
                // Wait, initial x/y in `animate` might be tricky if we want relative movement.
                // Better to use style for position and animate transform.
                >
                    <div style={{ position: 'absolute', left: item.x, top: item.y }}>
                        {item.icon}
                    </div>
                </motion.div>
            ))}
        </div>
    );
}

// Simpler implementation to avoid positioning issues
export function FloatingFoodBackground() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {foodItems.map((item, index) => (
                <motion.div
                    key={index}
                    className="absolute text-5xl opacity-30 blur-[1px]"
                    style={{ left: item.x, top: item.y }}
                    animate={{
                        y: [-10, 10, -10],
                        rotate: [-5, 5, -5]
                    }}
                    transition={{
                        duration: 3 + index,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    {item.icon}
                </motion.div>
            ))}
        </div>
    )
}
