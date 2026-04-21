"use client";

import { Home, Search, ShoppingBag, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";

export default function BottomNav() {
    const pathname = usePathname();
    const { totalItems } = useCart();

    const items = [
        { icon: Home, label: "Home", href: "/home" },
        { icon: Search, label: "Search", href: "/search" },
        { icon: ShoppingBag, label: "Cart", href: "/cart", badge: totalItems },
        { icon: User, label: "Account", href: "/account" },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border-t border-gray-100 dark:border-neutral-800 pb-safe">
            <div className="flex items-center justify-around h-16 max-w-md mx-auto">
                {items.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors relative",
                                isActive ? "text-primary" : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                            )}
                        >
                            <div className="relative">
                                <item.icon className={cn("w-6 h-6", isActive && "fill-current")} strokeWidth={isActive ? 2.5 : 2} />
                                {item.badge !== undefined && item.badge > 0 && (
                                    <span className="absolute -top-1.5 -right-1.5 bg-primary text-black text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-white dark:border-neutral-900">
                                        {item.badge}
                                    </span>
                                )}
                            </div>
                            <span className="text-[10px] font-medium">{item.label}</span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
