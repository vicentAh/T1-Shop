import { getOrderById } from "@/lib/actions"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { CheckCircle2, ChevronLeft, Package, Truck, Clock } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface OrderDetailPageProps {
    params: Promise<{ id: string }>
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
    const { id } = await params
    const order = await getOrderById(id)

    if (!order) return notFound()

    const steps = [
        { status: 'processing', label: 'Order Placed', icon: Clock },
        { status: 'shipped', label: 'Shipped', icon: Truck },
        { status: 'delivered', label: 'Delivered', icon: CheckCircle2 },
    ]

    const currentStepIndex = steps.findIndex(s => s.status === order.status)
    const activeStepIndex = currentStepIndex === -1 ? (order.status === 'completed' ? 2 : 0) : currentStepIndex

    // Adjust for cancelled
    const isCancelled = order.status === 'cancelled'

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <div className="mb-8">
                <Link href="/orders" className="text-zinc-500 hover:text-white flex items-center gap-2 text-sm font-bold uppercase tracking-widest transition-colors mb-4">
                    <ChevronLeft className="w-4 h-4" /> Back to Orders
                </Link>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <h1 className="text-3xl font-black uppercase tracking-tighter text-white">
                        Order <span className="text-[#E4002B]">#{order.id}</span>
                    </h1>
                    {isCancelled && <Badge variant="destructive" className="uppercase tracking-widest">Cancelled</Badge>}
                </div>
                <p className="text-zinc-500 text-sm mt-1">
                    Placed on {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}
                </p>
            </div>

            {/* Tracking Bar */}
            {!isCancelled && (
                <div className="mb-12 relative">
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 rounded-full z-0" />
                    <div
                        className="absolute top-1/2 left-0 h-1 bg-[#E4002B] -translate-y-1/2 rounded-full z-0 transition-all duration-1000"
                        style={{ width: `${((activeStepIndex) / (steps.length - 1)) * 100}%` }}
                    />

                    <div className="relative z-10 flex justify-between">
                        {steps.map((step, index) => {
                            const isActive = index <= activeStepIndex
                            const isCurrent = index === activeStepIndex
                            const Icon = step.icon

                            return (
                                <div key={step.status} className="flex flex-col items-center gap-3">
                                    <div className={`
                                        w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500
                                        ${isActive ? 'bg-[#E10600] border-[#E10600] text-white shadow-[0_0_15px_#E10600]' : 'bg-[#111] border-white/20 text-zinc-600'}
                                    `}>
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <span className={`text-xs font-bold uppercase tracking-widest transition-colors ${isActive ? 'text-white' : 'text-zinc-600'}`}>
                                        {step.label}
                                    </span>
                                </div>
                            )
                        })}
                    </div>
                </div>
            )}

            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                    <Card className="bg-[#111] border-white/10">
                        <CardHeader className="border-b border-white/10 pb-4">
                            <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-400">Items</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-6">
                            {order.items.map((item: any, i: number) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-20 h-20 bg-white/5 rounded border border-white/10 relative shrink-0">
                                        <Image src={item.image || "https://placehold.co/100x100"} alt={item.name} fill className="object-cover" unoptimized />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-white uppercase tracking-tight">{item.name}</h4>
                                        <p className="text-zinc-500 text-sm">Qty: {item.quantity}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-white">${item.price.toFixed(2)}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="bg-[#111] border-white/10">
                        <CardHeader className="border-b border-white/10 pb-4">
                            <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-400">Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-3">
                            <div className="flex justify-between text-zinc-400">
                                <span>Subtotal</span>
                                <span>${order.totalAmount.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-zinc-400">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="pt-4 mt-4 border-t border-white/10 flex justify-between items-center">
                                <span className="font-bold text-white uppercase tracking-widest">Total</span>
                                <span className="text-2xl font-black text-[#E4002B]">${order.totalAmount.toFixed(2)}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-[#111] border-white/10">
                        <CardHeader className="border-b border-white/10 pb-4">
                            <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-400">Customer Info</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-4">
                            <div>
                                <p className="text-xs text-zinc-500 uppercase font-bold">Name</p>
                                <p className="text-white">{order.customer.name}</p>
                            </div>
                            <div>
                                <p className="text-xs text-zinc-500 uppercase font-bold">Email</p>
                                <p className="text-white">{order.customer.email}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
