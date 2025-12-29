"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"
import { useOrderStore } from "@/lib/store"
import { useEffect, useState } from "react"
import Image from "next/image"
import { useSearchParams } from "next/navigation"

export default function OrderConfirmationPage() {
    const { orders } = useOrderStore()
    const [mounted, setMounted] = useState(false)
    const searchParams = useSearchParams()
    const orderId = searchParams.get("orderId")

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    const latestOrder = orders.find(o => o.id === orderId) || orders[0]

    return (
        <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
            <div className="bg-[#E4002B]/10 p-6 rounded-full mb-6">
                <CheckCircle className="w-16 h-16 text-[#E4002B]" />
            </div>
            <h1 className="text-4xl font-black uppercase tracking-tighter text-white mb-4">Order Confirmed!</h1>
            <p className="text-muted-foreground text-lg max-w-md mb-8">
                Thank you for your purchase. Your T1 gear is on its way. You will receive an email confirmation shortly.
            </p>

            {latestOrder && (
                <div className="w-full max-w-md bg-white/5 rounded-xl border border-white/10 p-6 mb-8 text-left">
                    <h3 className="text-white font-bold uppercase tracking-wider mb-4 border-b border-white/10 pb-2">Order Summary</h3>
                    <div className="space-y-4 mb-4">
                        {latestOrder.items.map((item) => (
                            <div key={item.id} className="flex gap-4 items-center">
                                <div className="relative w-16 h-16 bg-black/40 rounded-md overflow-hidden shrink-0 border border-white/10">
                                    <Image
                                        src={item.image || "https://placehold.co/100x100"}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                        unoptimized
                                    />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-bold text-white truncate">{item.name}</p>
                                    <p className="text-xs text-zinc-400">Qty: {item.quantity}</p>
                                </div>
                                <div className="text-sm font-bold text-[#E4002B]">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between items-center text-white font-black border-t border-white/10 pt-4">
                        <span>TOTAL</span>
                        <span>${latestOrder.totalAmount.toFixed(2)}</span>
                    </div>
                </div>
            )}

            <div className="flex gap-4 flex-wrap justify-center">
                {orderId && (
                    <Button asChild className="bg-[#E4002B] hover:bg-red-700 font-bold uppercase tracking-widest text-[#E4002B] hover:text-white bg-white hover:bg-[#E4002B] border border-[#E4002B]">
                        <Link href={`/orders/${orderId}`}>Track Order</Link>
                    </Button>
                )}
                <Button asChild className="bg-[#E4002B] hover:bg-red-700 font-bold uppercase tracking-widest">
                    <Link href="/shop">Continue Shopping</Link>
                </Button>
            </div>
        </div>
    )
}
