"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/cart-context";
import Button from "@/components/ui/Button";

export default function CartPage() {
  const { cart, addToCart, removeFromCart, clearCart, totalPrice, totalItems } = useCart();

  if (totalItems === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex flex-col items-center justify-center p-8 text-center">
        <div className="w-24 h-24 bg-gray-50 dark:bg-neutral-900 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-10 h-10 text-gray-300" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Your cart is empty</h1>
        <p className="text-gray-500 mb-8 max-w-[240px]">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link href="/home" className="w-full">
          <Button className="w-full py-4 text-lg font-bold bg-primary hover:bg-primary-hover text-black shadow-xl shadow-primary/20 rounded-2xl">
            Explore Restaurants
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black pb-32">
      {/* Header */}
      <div className="bg-white dark:bg-neutral-900 px-4 py-6 flex items-center gap-4 sticky top-0 z-40 border-b border-gray-100 dark:border-neutral-800">
        <Link href="/home" className="p-1">
          <ArrowLeft className="w-6 h-6 text-gray-900 dark:text-white" />
        </Link>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Your Cart</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Cart Items */}
        <div className="bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-neutral-800">
          <div className="p-4 border-b border-gray-50 dark:border-neutral-800 flex justify-between items-center">
            <h2 className="font-bold text-gray-900 dark:text-white">Order Summary</h2>
            <button onClick={clearCart} className="text-xs font-bold text-red-500 uppercase tracking-wider">
              Clear All
            </button>
          </div>
          <div className="divide-y divide-gray-50 dark:divide-neutral-800">
            {cart.map((item) => (
              <div key={item.id} className="p-4 flex gap-4">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-0.5">
                  <div>
                    <h3 className="font-bold text-sm text-gray-900 dark:text-white">{item.name}</h3>
                    <p className="text-xs text-gray-500">₹{item.price}</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3 bg-gray-50 dark:bg-neutral-800 px-2 py-1 rounded-lg border border-gray-100 dark:border-neutral-700">
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="p-1 text-gray-500 hover:text-primary transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold text-gray-900 dark:text-white min-w-[12px] text-center">
                        {item.quantity}
                      </span>
                      <button 
                         onClick={() => addToCart(item)}
                         className="p-1 text-gray-500 hover:text-primary transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="font-bold text-sm text-gray-900 dark:text-white">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bill Details */}
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-neutral-800 space-y-3">
          <h2 className="font-bold text-gray-900 dark:text-white mb-1">Bill Details</h2>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Item Total</span>
            <span className="text-gray-900 dark:text-white">₹{totalPrice}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Delivery Fee</span>
            <span className="text-green-600 font-medium">FREE</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Platform Fee</span>
            <span className="text-gray-900 dark:text-white">₹5</span>
          </div>
          <div className="pt-3 border-t border-gray-50 dark:border-neutral-800 flex justify-between items-center">
            <span className="font-black text-gray-900 dark:text-white">Total Amount</span>
            <span className="font-black text-lg text-gray-900 dark:text-white">₹{totalPrice + 5}</span>
          </div>
        </div>

        {/* Note */}
        <div className="bg-orange-50 dark:bg-orange-900/10 rounded-2xl p-4 border border-orange-100 dark:border-orange-900/20">
          <p className="text-[10px] text-orange-800 dark:text-orange-300 font-medium leading-relaxed">
            Note: This is a demo application. Your order will be pre-booked and ready for pickup at the selected time. No actual payment is required.
          </p>
        </div>
      </div>

      {/* Checkout Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white dark:bg-neutral-900 border-t border-gray-100 dark:border-neutral-800 z-50 max-w-md mx-auto">
        <Button className="w-full py-4 text-lg font-bold bg-primary hover:bg-primary-hover text-black shadow-xl shadow-primary/20 rounded-2xl flex items-center justify-between px-6">
          <div className="flex flex-col items-start">
            <span className="text-[10px] opacity-80 uppercase tracking-widest leading-none mb-0.5">Total</span>
            <span className="text-lg leading-none font-black">₹{totalPrice + 5}</span>
          </div>
          <div className="flex items-center gap-2">
            Place Order <ArrowRight className="w-5 h-5" />
          </div>
        </Button>
      </div>
    </div>
  );
}
