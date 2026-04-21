"use client";

import { motion } from "framer-motion";
import { Search, MapPin, Star, Clock, Filter, Leaf } from "lucide-react";
import BottomNav from "@/components/layout/BottomNav";
import Card from "@/components/ui/Card";
import Link from "next/link";
import Image from "next/image";

const categories = [
    { name: "Offers", icon: "🎟️" },
    { name: "Pure Veg", icon: "🥦" },
    { name: "Non-Veg", icon: "🍗" },
    { name: "Asian", icon: "🍜" },
    { name: "Pizza", icon: "🍕" },
    { name: "Burger", icon: "🍔" },
];

const restaurants = [
    {
        id: 1,
        name: "Truffles - Ice & Spice",
        rating: 4.8,
        time: "25-30 min",
        price: "₹600 for two",
        tags: ["Burgers", "American", "Cafe"],
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=80",
        promoted: true,
    },
    {
        id: 2,
        name: "Meghana Foods",
        rating: 4.5,
        time: "30-40 min",
        price: "₹900 for two",
        tags: ["Biryani", "Andhra", "Spicy"],
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&q=80",
        veg: false,
    },
    {
        id: 3,
        name: "Green Theory",
        rating: 4.7,
        time: "40-50 min",
        price: "₹1200 for two",
        tags: ["Organic", "Healthy", "Vegan"],
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80",
        veg: true,
    },
];

export default function HomePage() {
    return (
        <div className="pb-24 min-h-screen bg-gray-50 dark:bg-black">
            {/* Header */}
            <header className="sticky top-0 z-40 bg-white/80 dark:bg-black/80 backdrop-blur-md px-4 py-4 border-b border-gray-100 dark:border-neutral-800">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-primary" />
                        <div>
                            <h2 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-1">
                                Home <span className="text-gray-400 font-normal">▼</span>
                            </h2>
                            <p className="text-xs text-gray-500 truncate max-w-[200px]">
                                24, St Marks Road, Bangalore
                            </p>
                        </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden border border-gray-300">
                        {/* Profile placeholder */}
                        <div className="w-full h-full bg-gradient-to-tr from-primary to-secondary" />
                    </div>
                </div>

                {/* Search Bar */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search for 'Biryani'..."
                        className="w-full pl-10 pr-4 py-3 bg-gray-100 dark:bg-neutral-900 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-gray-500"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 h-5 border-l border-gray-300 mx-2" />
                    <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                </div>
            </header>

            {/* Tagline */}
            <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[10px] text-center text-gray-400 mt-2 hover:text-primary transition-colors cursor-default tracking-widest font-semibold"
            >
                DELICIOUS FOOD, READY WHEN YOU ARE.
            </motion.p>

            {/* Categories */}
            <div className="mt-4 px-4 overflow-x-auto no-scrollbar scroll-smooth">
                <div className="flex gap-4 w-max padding-r-4">
                    {categories.map((cat, i) => (
                        <motion.div
                            key={cat.name}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex flex-col items-center gap-2"
                        >
                            <div className="w-16 h-16 rounded-full bg-white dark:bg-neutral-900 shadow-sm flex items-center justify-center text-2xl border border-gray-100 dark:border-neutral-800">
                                {cat.icon}
                            </div>
                            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                                {cat.name}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Featured Listing */}
            <section className="mt-8 px-4">
                {/* SRM Entry Point */}
                <Link href="/srm">
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="mb-8 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-2xl p-4 shadow-lg shadow-yellow-500/20 relative overflow-hidden group cursor-pointer"
                    >
                        <div className="relative z-10">
                            <h3 className="text-xl font-black text-white mb-1">SRM Student?</h3>
                            <p className="text-white/90 text-xs font-medium max-w-[200px]">
                                Access campus canteens, live status & student discounts.
                            </p>
                            <div className="mt-3 bg-white/20 backdrop-blur-sm inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-white text-xs font-bold border border-white/20 group-hover:bg-white/30 transition-colors">
                                Enter Campus Mode
                            </div>
                        </div>

                        {/* Abstract decorative circles */}
                        <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all" />
                        <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-300/20 rounded-full blur-xl" />
                    </motion.div>
                </Link>

                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Pre-book & <span className="text-primary">Eat Hot</span>
                </h3>

                <div className="grid gap-6">
                    {restaurants.map((restaurant, i) => (
                        <Link key={restaurant.id} href={`/restaurant/${restaurant.id}`}>
                            <Card className="group cursor-pointer hover:shadow-lg transition-all active:scale-[0.98]">
                                <div className="relative h-48 w-full overflow-hidden">
                                    <Image
                                        src={restaurant.image}
                                        alt={restaurant.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    {restaurant.promoted && (
                                        <div className="absolute top-3 left-3 bg-primary text-xs font-bold px-2 py-1 rounded text-black shadow-sm">
                                            PROMOTED
                                        </div>
                                    )}
                                    <div className="absolute bottom-3 right-3 bg-white/90 dark:bg-black/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow">
                                        <Clock className="w-3 h-3 text-green-600" />
                                        {restaurant.time}
                                    </div>
                                </div>
                                <div className="p-4">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="font-bold text-lg text-gray-900 dark:text-white">
                                                {restaurant.name}
                                            </h4>
                                            <p className="text-sm text-gray-500 mt-1">
                                                {restaurant.tags.join(" • ")}
                                            </p>
                                        </div>
                                        <div className="bg-green-700 text-white text-xs font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                            {restaurant.rating} <Star className="w-3 h-3 fill-current" />
                                        </div>
                                    </div>
                                    <hr className="my-3 border-dashed border-gray-200 dark:border-neutral-800" />
                                    <div className="flex justify-between items-center text-xs font-medium text-gray-500">
                                        <span className="uppercase">{restaurant.price}</span>
                                        {restaurant.veg && (
                                            <span className="flex items-center gap-1 text-green-600">
                                                <Leaf className="w-3 h-3" /> Pure Veg
                                            </span>
                                        )}
                                        <span className="flex items-center gap-1 text-primary-hover">
                                            <MapPin className="w-3 h-3" /> 1.2 km
                                        </span>
                                    </div>
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>
            </section>

            <BottomNav />
        </div>
    );
}
