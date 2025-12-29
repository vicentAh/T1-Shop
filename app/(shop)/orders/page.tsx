"use client"

import { useEffect, useState } from "react"
import { useAuthStore } from "@/lib/store"
import { getUserOrders } from "@/lib/actions"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, ChevronRight, Clock } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function UserOrdersPage() {
    const { user } = useAuthStore()
    const [orders, setOrders] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (user?.email) {
            const fetchOrders = () => {
                getUserOrders(user.email).then((data) => {
                    setOrders(data.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()))
                    setLoading(false)
                })
            }

            fetchOrders() // Initial fetch
            const interval = setInterval(fetchOrders, 5000) // Poll every 5s

            return () => clearInterval(interval)
        }
    }, [user])

    if (!user) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <p className="text-zinc-500 mb-4">Please log in to view orders.</p>
                <Button asChild className="bg-[#E4002B]">
                    <Link href="/login">Log In</Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-black uppercase tracking-tighter text-white mb-8">My Orders</h1>

            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="w-8 h-8 border-4 border-[#E4002B] border-t-transparent rounded-full animate-spin" />
                </div>
            ) : orders.length === 0 ? (
                <div className="text-center py-20 border border-white/10 rounded-xl bg-white/5">
                    <Package className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
                    <p className="text-zinc-500 text-lg mb-6">No orders found.</p>
                    <Button asChild variant="outline" className="border-[#E4002B] text-[#E4002B] hover:bg-[#E4002B] hover:text-white uppercase font-bold tracking-widest">
                        <Link href="/shop">Start Shopping</Link>
                    </Button>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <Card key={order.id} className="border-white/10 bg-[#111] hover:border-[#E4002B]/50 transition-colors group">
                            <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center gap-6">
                                <div className="p-4 bg-white/5 rounded-full border border-white/10 shrink-0">
                                    <Package className="w-6 h-6 text-[#E4002B]" />
                                </div>
                                <div className="flex-1 min-w-0 grid md:grid-cols-4 gap-6 w-full">
                                    <div>
                                        <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Order ID</p>
                                        <p className="text-white font-mono font-bold text-lg">{order.id}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Date</p>
                                        <div className="flex items-center gap-2 text-zinc-300">
                                            <Clock className="w-3 h-3" />
                                            <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Total</p>
                                        <p className="text-[#E4002B] font-black text-lg">${order.totalAmount.toFixed(2)}</p>
                                    </div>
                                    <div className="flex items-center">
                                        <Badge className={`uppercase tracking-widest font-bold text-[10px] border-none px-3 py-1 ${order.status === 'processing' ? 'bg-yellow-500/20 text-yellow-500' :
                                            order.status === 'shipped' ? 'bg-blue-500/20 text-blue-500' :
                                                order.status === 'delivered' ? 'bg-green-500/20 text-green-500' :
                                                    'bg-red-500/20 text-red-500'
                                            }`}>
                                            {order.status}
                                        </Badge>
                                    </div>
                                </div>
                                <Button asChild variant="ghost" className="shrink-0 text-zinc-500 hover:text-white group-hover:translate-x-1 transition-transform">
                                    <Link href={`/orders/${order.id}`}>
                                        View Details <ChevronRight className="w-4 h-4 ml-1" />
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
