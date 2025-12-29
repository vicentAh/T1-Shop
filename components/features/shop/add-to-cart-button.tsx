"use client"

import { Button } from "@/components/ui/button"
import { useCartStore, useAuthStore } from "@/lib/store"
import { products } from "@/lib/data"
import { toast } from "sonner" // Need to install sonner? or use window.alert/console for now until toaster is added?
// Shadcn usually uses sonner or toast. I'll assuming standard alert for minimal dependencies or implement a simple toast later.
// For now, I'll just console log or basic alert.

interface AddToCartButtonProps {
    product: typeof products[0]
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
    const addItem = useCartStore((state) => state.addItem)
    const { user } = useAuthStore() // No need for store in props, using store directly

    // Admin cannot buy
    if (user?.role === 'admin') {
        return (
            <div className="bg-white/5 border border-white/10 p-4 text-center rounded text-zinc-400 text-sm font-medium uppercase tracking-wider">
                Admin View Only
            </div>
        )
    }

    const handleAddToCart = () => {
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image,
            category: product.category
        })
        // Simple feedback
        toast.success(`Added ${product.name} to cart`, {
            description: "Check your cart to checkout.",
            action: {
                label: "Undo",
                onClick: () => console.log("Undo"),
            },
        })
    }

    return (
        <Button
            onClick={handleAddToCart}
            size="lg"
            className="bg-[#E4002B] hover:bg-red-700 text-white font-bold uppercase tracking-wider w-full md:w-auto px-8"
        >
            Add to Cart
        </Button>
    )
}
