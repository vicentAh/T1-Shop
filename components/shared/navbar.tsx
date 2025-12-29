"use client"

import Link from 'next/link'
import Image from 'next/image'
import { ShoppingCart, User } from 'lucide-react'
import { useCartStore, useAuthStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button' // Assuming button exists or will exist. If not, standard HTML button.

export function Navbar() {
    const cartItems = useCartStore((state) => state.items)
    const { user, logout } = useAuthStore()
    const [mounted, setMounted] = useState(false)

    // Prevent hydration mismatch
    useEffect(() => {
        setMounted(true)
    }, [])

    const itemCount = mounted ? cartItems.reduce((acc, item) => acc + (Number(item.quantity) || 0), 0) : 0

    return (
        <nav className="bg-black/95 border-b border-white/10 text-white sticky top-0 z-50 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="relative h-12 w-32 transform hover:scale-105 transition-transform duration-200">
                    <Image
                        src="https://i.pinimg.com/1200x/45/6a/5a/456a5a8909432520a58a53b67e6dba44.jpg"
                        alt="T1 Shop"
                        fill
                        className="object-contain"
                        unoptimized
                    />
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {user?.role === 'admin' ? (
                        <Link href="/admin" className="text-sm font-bold uppercase tracking-widest hover:text-[#E4002B] transition-colors text-[#E4002B]">
                            Admin Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link href="/shop" className="text-sm font-bold uppercase tracking-widest hover:text-[#E4002B] transition-colors">
                                All Products
                            </Link>
                            <Link href="/shop?category=jersey" className="text-sm font-bold uppercase tracking-widest hover:text-[#E4002B] transition-colors">
                                Jerseys
                            </Link>
                            <Link href="/shop?category=accessories" className="text-sm font-bold uppercase tracking-widest hover:text-[#E4002B] transition-colors">
                                Gear
                            </Link>
                        </>
                    )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    {user?.role !== 'admin' && (
                        <Link href="/orders" className="hidden sm:flex items-center gap-2 text-sm font-medium hover:text-[#E4002B] transition-colors">
                            <span>Orders</span>
                        </Link>
                    )}

                    {user ? (
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 text-sm font-medium">
                                <User className="w-5 h-5 text-[#E4002B]" />
                                <span className="text-[#E4002B]">{user.name}</span>
                                {user.role === 'admin' && <span className="text-xs bg-[#E4002B]/20 text-[#E4002B] px-2 py-0.5 rounded uppercase font-bold">Admin</span>}
                            </div>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                    logout()
                                    // Optional: Redirect to home or refresh
                                }}
                                className="text-muted-foreground hover:text-white"
                            >
                                Sign Out
                            </Button>
                        </div>
                    ) : (
                        <Link href="/login" className="hidden sm:flex items-center gap-2 text-sm font-medium hover:text-[#E4002B] transition-colors">
                            <User className="w-5 h-5" />
                            <span>Sign In</span>
                        </Link>
                    )}

                    {user?.role !== 'admin' && (
                        <Link href="/cart" className="relative p-2 hover:bg-white/10 rounded-full transition-colors group">
                            <ShoppingCart className="w-5 h-5 group-hover:text-[#E4002B] transition-colors" />
                            {itemCount > 0 && (
                                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-[#E4002B] rounded-full">
                                    {itemCount}
                                </span>
                            )}
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    )
}
