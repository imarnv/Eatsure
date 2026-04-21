"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Mail, Lock, Github } from "lucide-react";
import Button from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo login: just redirect to home
    router.push("/home");
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black p-8 flex flex-col">
      <Link href="/" className="p-2 w-fit -ml-2 mb-8">
        <ArrowLeft className="w-6 h-6 text-gray-900 dark:text-white" />
      </Link>

      <div className="flex-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2">
            Welcome Back!
          </h1>
          <p className="text-gray-500">
            Sign in to continue your food journey with EatSure.
          </p>
        </motion.div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-neutral-900 rounded-2xl border-none outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                required
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-neutral-900 rounded-2xl border-none outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                required
              />
            </div>
          </div>

          <div className="text-right">
            <button type="button" className="text-sm font-bold text-primary">
              Forgot Password?
            </button>
          </div>

          <Button type="submit" className="w-full py-4 text-lg font-bold bg-primary hover:bg-primary-hover text-black shadow-xl shadow-primary/20 rounded-2xl">
            Login
          </Button>
        </form>

        <div className="relative my-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-100 dark:border-neutral-800"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white dark:bg-black px-4 text-gray-400 font-bold tracking-widest">
              Or continue with
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 py-4 rounded-2xl border border-gray-100 dark:border-neutral-800 hover:bg-gray-50 dark:hover:bg-neutral-900 transition-colors">
            <Image src="https://www.svgrepo.com/show/475656/google-color.svg" width={24} height={24} alt="Google" />
            <span className="font-bold text-sm">Google</span>
          </button>
          <button className="flex items-center justify-center gap-2 py-4 rounded-2xl border border-gray-100 dark:border-neutral-800 hover:bg-gray-50 dark:hover:bg-neutral-900 transition-colors">
            <Github className="w-6 h-6" />
            <span className="font-bold text-sm">GitHub</span>
          </button>
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-gray-500 text-sm">
          Don't have an account?{" "}
          <Link href="/signup" className="text-primary font-bold">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
