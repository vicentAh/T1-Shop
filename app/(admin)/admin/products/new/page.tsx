"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { addProduct } from "@/lib/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AddProductPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true)

        const formData = new FormData(e.currentTarget)

        const productData = {
            name: formData.get("name"),
            description: formData.get("description"),
            price: parseFloat(formData.get("price") as string),
            category: formData.get("category"),
            image: formData.get("image") as string
        }

        try {
            await addProduct(productData)
            toast.success("Product added successfully!")
            router.push("/admin/products")
        } catch (error) {
            toast.error("Failed to add product")
            setLoading(false)
        }
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <Link href="/admin/products">
                    <Button variant="outline" size="icon" className="rounded-full border-white/10 hover:bg-white/10 text-white">
                        <ArrowLeft className="w-4 h-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white">Add Product</h1>
                    <p className="text-zinc-500 font-medium">Create a new item for your store.</p>
                </div>
            </div>

            <Card className="bg-[#111] border-white/10">
                <CardContent className="pt-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label className="text-zinc-300">Product Name</Label>
                            <Input name="name" required className="bg-black/40 border-white/10 text-white" />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-zinc-300">Description</Label>
                            <Textarea name="description" required className="bg-black/40 border-white/10 text-white min-h-[100px]" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-zinc-300">Price (USD)</Label>
                                <Input name="price" type="number" step="0.01" required className="bg-black/40 border-white/10 text-white" />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-zinc-300">Category</Label>
                                <Select name="category" required>
                                    <SelectTrigger className="bg-black/40 border-white/10 text-white">
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="apparel">Apparel</SelectItem>
                                        <SelectItem value="jersey">Jersey</SelectItem>
                                        <SelectItem value="accessories">Accessories</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-zinc-300">Image URL</Label>
                            <Input name="image" placeholder="https://..." required className="bg-black/40 border-white/10 text-white" />
                        </div>

                        <Button type="submit" disabled={loading} className="w-full bg-[#E4002B] hover:bg-red-700 font-bold uppercase tracking-widest text-white">
                            {loading ? "Creating..." : "Create Product"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
