"use client"

import { useCartStore, useAuthStore } from "@/lib/store"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

export default function CartPage() {
    const { items, removeItem, updateQuantity, totalPrice } = useCartStore()
    const [mounted, setMounted] = useState(false)
    const router = useRouter()

    useEffect(() => {
        setMounted(true)
        if (useAuthStore.getState().user?.role === 'admin') {
            toast.error("Admins cannot shop.")
            router.push("/admin")
        }
    }, [router])

    if (!mounted) return null

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h1 className="text-4xl font-black uppercase tracking-tighter mb-4 text-white">Your Cart is Empty</h1>
                <p className="text-muted-foreground mb-8 text-lg">Looks like you haven't added any gear yet.</p>
                <Button asChild size="lg" className="bg-[#E4002B] hover:bg-red-700 font-bold uppercase tracking-widest px-8">
                    <Link href="/shop">Start Shopping</Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-black uppercase tracking-tighter text-white mb-8">Your Cart ({items.length})</h1>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    {items.map((item) => {
                        const quantity = Number(item.quantity) || 1
                        const price = Number(item.price) || 0

                        return (
                            <Card key={item.id} className="border-white/10 bg-card/40 backdrop-blur-sm">
                                <CardContent className="p-6 flex gap-4 items-center">
                                    <div className="w-20 h-20 bg-white/5 rounded flex items-center justify-center flex-shrink-0 relative overflow-hidden border border-white/10">
                                        <Image
                                            src={item.image || "https://placehold.co/100x100"}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                            unoptimized
                                        />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-bold text-lg uppercase tracking-tight text-white truncate" title={item.name}>{item.name}</h3>
                                        <p className="text-[#E4002B] font-bold">${price.toFixed(2)}</p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center gap-1 bg-black/50 rounded-md p-1 border border-white/5">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 hover:text-[#E4002B]"
                                                onClick={() => updateQuantity(item.id, quantity - 1)}
                                                disabled={quantity <= 1}
                                            >
                                                <Minus className="h-4 w-4" />
                                            </Button>
                                            <span className="w-8 text-center font-bold text-sm">{quantity}</span>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 hover:text-[#E4002B]"
                                                onClick={() => updateQuantity(item.id, quantity + 1)}
                                            >
                                                <Plus className="h-4 w-4" />
                                            </Button>
                                        </div>

                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-muted-foreground hover:text-red-500 hover:bg-red-500/10"
                                            onClick={() => removeItem(item.id)}
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>

                {/* Summary */}
                <div className="lg:col-span-1">
                    <Card className="border-white/10 bg-card/40 sticky top-24">
                        <CardContent className="p-6 space-y-4">
                            <h2 className="text-xl font-bold uppercase tracking-tight text-white pb-4 border-b border-white/10">Order Summary</h2>

                            <div className="flex justify-between text-muted-foreground">
                                <span>Subtotal</span>
                                <span>${totalPrice().toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-muted-foreground">
                                <span>Shipping</span>
                                <span>Calculated at checkout</span>
                            </div>

                            <div className="flex justify-between text-xl font-bold text-white pt-4 border-t border-white/10">
                                <span>Total</span>
                                <span>${totalPrice().toFixed(2)}</span>
                            </div>

                            <Button asChild size="lg" className="w-full bg-[#E4002B] hover:bg-red-700 font-bold uppercase tracking-widest mt-6">
                                <Link href="/checkout" className="flex items-center justify-center gap-2">
                                    Checkout <ArrowRight className="w-4 h-4 ml-1" />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
