import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EatSure - Pre-book. Eat hot.",
  description: "Pre-book your meals and eat hot on arrival.",
};

import { CartProvider } from "@/lib/cart-context";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} font-sans antialiased bg-gray-50 dark:bg-neutral-900 text-gray-900 dark:text-gray-100 selection:bg-yellow-400 selection:text-black`}
      >
        <main className="min-h-screen w-full max-w-md mx-auto relative bg-white dark:bg-neutral-950 shadow-2xl overflow-hidden border-x border-gray-100 dark:border-neutral-800">
          <CartProvider>
            {children}
          </CartProvider>
        </main>
      </body>
    </html>
  );
}
