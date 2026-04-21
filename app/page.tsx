"use client";

import { motion } from "framer-motion";
import SteamingBowl from "@/components/animations/SteamingBowl";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { Phone, ArrowRight, X } from "lucide-react";
import Image from "next/image";

export default function WelcomePage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white dark:bg-black overflow-hidden">

      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-orange-50/50 to-transparent dark:from-orange-900/10 dark:to-transparent pointer-events-none" />

      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative z-10 w-full max-w-sm mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white mb-2">
            Eat<span className="text-primary">Sure</span>
          </h1>
          <p className="text-sm font-medium text-gray-500 tracking-wide uppercase">
            Live Food Tracking
          </p>
        </div>

        <SteamingBowl />

        <div className="mt-12 text-center space-y-2">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Hungry? We got you.
          </h2>
          <p className="text-gray-500 text-sm max-w-[260px] mx-auto">
            Pre-book your favorite dishes and have them hot & ready when you arrive.
          </p>
        </div>
      </div>

      {/* Bottom Sheet / Actions */}
      <div className="bg-white dark:bg-neutral-900 rounded-t-3xl shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] p-8 z-20 w-full animate-slide-up">
        <div className="w-12 h-1 bg-gray-200 dark:bg-neutral-800 rounded-full mx-auto mb-8" />

        <div className="space-y-4">
          <Link href="/login" className="block w-full">
            <Button className="w-full text-lg font-bold bg-primary hover:bg-primary-hover text-white shadow-xl shadow-primary/20 h-14 rounded-xl">
              Get Started
            </Button>
          </Link>

          <p className="text-center text-xs text-gray-400 font-medium tracking-wide">
            OR LOGIN WITH
          </p>

          <div className="flex gap-4 justify-center">
            <button className="w-12 h-12 rounded-full border border-gray-200 dark:border-neutral-800 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors">
              <Image src="https://www.svgrepo.com/show/475656/google-color.svg" width={20} height={20} alt="Google" />
            </button>
            <button className="w-12 h-12 rounded-full border border-gray-200 dark:border-neutral-800 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors">
              <span className="text-xl">🍎</span>
            </button>
            <button className="w-12 h-12 rounded-full border border-gray-200 dark:border-neutral-800 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors">
              <span className="text-xl">💬</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
