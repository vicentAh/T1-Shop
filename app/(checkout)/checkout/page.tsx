"use client"

import { useAuthStore, useCartStore, useOrderStore } from "@/lib/store"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CheckoutSchema, type CheckoutFormValues } from "@/lib/validators"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import Image from "next/image"
import { createOrder } from "@/lib/actions"
import { toast } from "sonner"

export default function CheckoutPage() {
    const { items, totalPrice, clearCart } = useCartStore()
    const { addOrder } = useOrderStore()
    const { isAuthenticated, user } = useAuthStore() // Get user from hook
    const [mounted, setMounted] = useState(false)
    const router = useRouter()


    const form = useForm<CheckoutFormValues>({
        resolver: zodResolver(CheckoutSchema),
        defaultValues: {
            firstName: "", lastName: "", email: "", phone: "",
            address: "", city: "", zipCode: "",
            cardNumber: "", expiry: "", cvc: ""
        }
    })

    useEffect(() => {
        setMounted(true)
        // Simple Auth Guard
        if (!isAuthenticated) {
            router.push("/login?redirect=/checkout")
        } else if (useAuthStore.getState().user?.role === 'admin') {
            // Admin cannot checkout
            toast.error("Admins cannot place orders.")
            router.push("/admin")
        }
    }, [isAuthenticated, router])

    if (!mounted) return null
    // If not authenticated, we return null while redirecting (or could show a spinner)
    if (!isAuthenticated) return null

    if (items.length === 0) {
        router.push("/cart")
        return null
    }

    async function onSubmit(data: CheckoutFormValues) {
        console.log("Submitting order...", data)
        try {
            // Ensure we use the logged-in user's email if available,
            // to guarantee the order appears in their history.
            const orderEmail = user?.email || data.email
            const orderName = user?.name || `${data.firstName} ${data.lastName}`

            // Create order object
            const newOrder = {
                id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
                date: new Date().toISOString(),
                items: items.map(item => ({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                    image: item.image,
                    category: item.category // Assuming category is part of cart item
                })),
                totalAmount: totalPrice(),
                status: 'processing' as const,
                customer: {
                    name: orderName,
                    email: orderEmail, // Use the aligned email
                    address: {
                        street: data.address,
                        city: data.city,
                        zipCode: data.zipCode,
                        // country: data.country // Assuming country is not part of CheckoutSchema based on original code
                    }
                }
            }

            // Save to server (Admin View)
            const result = await createOrder(newOrder)

            if (result.success) {
                // Save to local store (Client View)
                addOrder(newOrder)
                clearCart() // Clear global cart
                toast.dismiss() // Dismiss any loading toasts
                toast.success("Order placed successfully!")

                router.push(`/orders/${newOrder.id}`)
            } else {
                toast.error("Failed to place order. Please try again.")
            }
        } catch (error) {
            console.error("Failed to place order:", error)
            toast.error("Something went wrong. Please try again.")
        }
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-black uppercase tracking-tighter text-white mb-8">Checkout</h1>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Form */}
                <div className="lg:col-span-2">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            {/* Shipping */}
                            <Card className="border-white/10 bg-card/40 backdrop-blur-sm">
                                <CardHeader><CardTitle className="text-[#E4002B] uppercase tracking-wide">Shipping Information</CardTitle></CardHeader>
                                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField control={form.control} name="firstName" render={({ field }) => (
                                        <FormItem><FormLabel>First Name</FormLabel><FormControl><Input {...field} className="bg-black/20" /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={form.control} name="lastName" render={({ field }) => (
                                        <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input {...field} className="bg-black/20" /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={form.control} name="email" render={({ field }) => (
                                        <FormItem className="md:col-span-2"><FormLabel>Email</FormLabel><FormControl><Input {...field} className="bg-black/20" /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={form.control} name="phone" render={({ field }) => (
                                        <FormItem className="md:col-span-2"><FormLabel>Phone</FormLabel><FormControl><Input {...field} className="bg-black/20" /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={form.control} name="address" render={({ field }) => (
                                        <FormItem className="md:col-span-2"><FormLabel>Address</FormLabel><FormControl><Input {...field} className="bg-black/20" /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={form.control} name="city" render={({ field }) => (
                                        <FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} className="bg-black/20" /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={form.control} name="zipCode" render={({ field }) => (
                                        <FormItem><FormLabel>Zip Code</FormLabel><FormControl><Input {...field} className="bg-black/20" /></FormControl><FormMessage /></FormItem>
                                    )} />
                                </CardContent>
                            </Card>

                            {/* Payment */}
                            <Card className="border-white/10 bg-card/40 backdrop-blur-sm">
                                <CardHeader><CardTitle className="text-[#E4002B] uppercase tracking-wide">Payment Details</CardTitle></CardHeader>
                                <CardContent className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="cardNumber" render={({ field }) => (
                                        <FormItem className="col-span-2"><FormLabel>Card Number</FormLabel><FormControl><Input placeholder="0000 0000 0000 0000" {...field} className="bg-black/20" /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={form.control} name="expiry" render={({ field }) => (
                                        <FormItem><FormLabel>Expiry (MM/YY)</FormLabel><FormControl><Input placeholder="MM/YY" {...field} className="bg-black/20" /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={form.control} name="cvc" render={({ field }) => (
                                        <FormItem><FormLabel>CVC</FormLabel><FormControl><Input placeholder="123" {...field} className="bg-black/20" /></FormControl><FormMessage /></FormItem>
                                    )} />
                                </CardContent>
                            </Card>
                        </form>
                    </Form>
                </div>

                {/* Summary */}
                <div className="lg:col-span-1">
                    <Card className="border-white/10 bg-card/40 backdrop-blur-sm sticky top-24">
                        <CardHeader><CardTitle className="uppercase tracking-wide">Order Summary</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            {items.map(item => (
                                <div key={item.id} className="flex gap-4 text-sm items-start">
                                    <div className="relative w-16 h-16 bg-white/5 rounded-md overflow-hidden shrink-0 border border-white/10">
                                        <Image
                                            src={item.image || "https://placehold.co/100x100"}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                            unoptimized
                                        />
                                    </div>
                                    <div className="flex-grow min-w-0">
                                        <p className="font-bold text-white truncate">{item.name}</p>
                                        <p className="text-zinc-400 text-xs mb-1">Qty: {item.quantity}</p>
                                        <p className="font-medium text-[#E4002B]">${(item.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                </div>
                            ))}
                            <div className="border-t border-white/10 pt-4 flex justify-between font-bold text-lg text-white">
                                <span>Total</span>
                                <span>${totalPrice().toFixed(2)}</span>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button
                                onClick={form.handleSubmit(onSubmit, (errors) => {
                                    console.error("Form Validation Errors:", errors)
                                    toast.error("Please check the form for errors.")
                                })}
                                className="w-full bg-[#E4002B] hover:bg-red-700 font-bold uppercase tracking-widest h-12 text-lg disabled:opacity-50"
                                disabled={form.formState.isSubmitting}
                            >
                                {form.formState.isSubmitting ? "Processing..." : "Place Order"}
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    )
}
