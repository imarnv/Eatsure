"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface CardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    className?: string;
    glass?: boolean;
}

export default function Card({ children, className, glass = false, ...props }: CardProps) {
    return (
        <motion.div
            className={cn(
                "rounded-2xl overflow-hidden",
                glass ? "glass-card" : "bg-white dark:bg-neutral-900 shadow-sm border border-gray-100 dark:border-neutral-800",
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    );
}
