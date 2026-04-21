"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star, Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useCart } from "@/lib/cart-context";

const restaurants = [
    {
        id: 1,
        name: "Truffles - Ice & Spice",
        rating: 4.8,
        time: "25-30 min",
        price: "₹600 for two",
        tags: ["Burgers", "American", "Cafe"],
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=80",
    },
    {
        id: 2,
        name: "Meghana Foods",
        rating: 4.5,
        time: "30-40 min",
        price: "₹900 for two",
        tags: ["Biryani", "Andhra", "Spicy"],
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&q=80",
    },
    {
        id: 3,
        name: "Green Theory",
        rating: 4.7,
        time: "40-50 min",
        price: "₹1200 for two",
        tags: ["Organic", "Healthy", "Vegan"],
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80",
    },
];

const menuItems = [
    { id: 1, name: "Chicken Biryani", price: 320, desc: "Classic Hyderabadi style with salan.", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80", veg: false },
    { id: 2, name: "Paneer Butter Masala", price: 280, desc: "Rich creamy gravy with soft paneer.", image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80", veg: true },
    { id: 3, name: "Tandoori Chicken", price: 350, desc: "Half bird, roasted to perfection.", image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=800&q=80", veg: false },
    { id: 4, name: "Garlic Naan", price: 60, desc: "Butter garlic naan.", image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=800&q=80", veg: true },
];

export default function RestaurantPage() {
    const params = useParams();
    const { addToCart, totalItems, totalPrice } = useCart();
    
    const restaurantId = parseInt(params.id as string);
    const restaurant = restaurants.find(r => r.id === restaurantId) || restaurants[0];

    return (
        <div className="bg-white dark:bg-black min-h-screen pb-24">
            {/* Header Image */}
            <div className="relative h-64 w-full">
                <Image
                    src={restaurant.image}
                    alt={restaurant.name}
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                <Link href="/home" className="absolute top-4 left-4 p-2 bg-white/20 backdrop-blur rounded-full text-white">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur rounded-full text-white">
                    <Heart className="w-5 h-5" />
                </div>

                <div className="absolute bottom-4 left-4 text-white">
                    <h1 className="text-2xl font-bold">{restaurant.name}</h1>
                    <p className="text-sm opacity-90">{restaurant.tags.join(" • ")}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs font-bold">
                        <span className="bg-green-600 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                            {restaurant.rating} <Star className="w-3 h-3 fill-current" />
                        </span>
                        <span>{restaurant.time}</span>
                        <span>{restaurant.price}</span>
                    </div>
                </div>
            </div>

            {/* Menu & Filters */}
            <div className="sticky top-0 bg-white dark:bg-black z-30 px-4 py-3 border-b border-gray-100 dark:border-neutral-800 shadow-sm flex items-center gap-2 overflow-x-auto no-scrollbar">
                <span className="bg-primary text-black px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap">Recommended</span>
                <span className="border border-gray-200 dark:border-neutral-800 px-3 py-1 rounded-full text-xs whitespace-nowrap">Bestsellers</span>
                <span className="border border-gray-200 dark:border-neutral-800 px-3 py-1 rounded-full text-xs whitespace-nowrap">Starters</span>
                <span className="border border-gray-200 dark:border-neutral-800 px-3 py-1 rounded-full text-xs whitespace-nowrap">Main Course</span>
            </div>

            <div className="p-4 space-y-6">
                {menuItems.map(item => (
                    <div key={item.id} className="flex justify-between gap-4">
                        <div className="flex-1">
                            <div className={`w-4 h-4 border flex items-center justify-center rounded-sm ${item.veg ? 'border-green-600' : 'border-red-600'}`}>
                                <div className={`w-2 h-2 rounded-full ${item.veg ? 'bg-green-600' : 'bg-red-600'}`} />
                            </div>
                            <h3 className="font-bold text-gray-900 dark:text-white mt-1">{item.name}</h3>
                            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">₹{item.price}</p>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.desc}</p>
                        </div>
                        <div className="relative w-28 h-24 rounded-xl overflow-hidden shrink-0">
                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                            <button
                                onClick={() => addToCart({ id: item.id + (restaurantId * 100), name: item.name, price: item.price, image: item.image })}
                                className="absolute bottom-1 left-1/2 -translate-x-1/2 bg-white text-green-600 font-bold text-xs px-4 py-1.5 rounded-lg shadow uppercase border border-gray-200 hover:bg-gray-50 transition-colors"
                            >
                                Add
                            </button>
                        </div>
                    </div>
                ))}
                <div className="h-20" />
            </div>

            {/* Floating Cart Bar */}
            {totalItems > 0 && (
                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="fixed bottom-4 left-4 right-4 max-w-md mx-auto z-50"
                >
                    <Link href="/cart">
                        <div className="bg-primary text-black p-4 rounded-xl shadow-2xl flex items-center justify-between font-bold cursor-pointer hover:bg-primary-hover transition-colors">
                            <div className="flex flex-col">
                                <span className="text-sm">{totalItems} ITEMS • ₹{totalPrice}</span>
                                <span className="text-[10px] opacity-80 uppercase tracking-wider">View Cart</span>
                            </div>
                            <div className="flex items-center gap-2 text-lg">
                                Next <ArrowRight className="w-5 h-5" />
                            </div>
                        </div>
                    </Link>
                </motion.div>
            )}
        </div>
    );
}
