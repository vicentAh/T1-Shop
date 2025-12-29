import { getProducts, deleteProduct } from "@/lib/actions"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Trash2, Edit } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"

export const dynamic = "force-dynamic"

export default async function AdminProductsPage() {
    const products = await getProducts()

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white">Products</h1>
                    <p className="text-zinc-500 font-medium">Manage your store inventory.</p>
                </div>
                <Button asChild className="bg-[#E4002B] hover:bg-red-700 font-bold uppercase tracking-widest text-xs">
                    <Link href="/admin/products/new">
                        <Plus className="w-4 h-4 mr-2" /> Add Product
                    </Link>
                </Button>
            </div>

            <Card className="bg-[#111] border-white/10">
                <CardContent className="p-0">
                    <Table>
                        <TableHeader className="hover:bg-transparent">
                            <TableRow className="border-white/10 hover:bg-transparent">
                                <TableHead className="text-zinc-500 uppercase text-xs font-bold tracking-widest pl-6">Product</TableHead>
                                <TableHead className="text-zinc-500 uppercase text-xs font-bold tracking-widest">Category</TableHead>
                                <TableHead className="text-zinc-500 uppercase text-xs font-bold tracking-widest text-right">Price</TableHead>
                                <TableHead className="text-zinc-500 uppercase text-xs font-bold tracking-widest text-right pr-6">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.map((product: any) => (
                                <TableRow key={product.id} className="border-white/10 hover:bg-white/5 data-[state=selected]:bg-white/5">
                                    <TableCell className="pl-6">
                                        <div className="flex items-center gap-4">
                                            <div className="relative w-12 h-12 bg-white/5 rounded-md overflow-hidden border border-white/10 shrink-0">
                                                <Image
                                                    src={product.image || "https://placehold.co/100x100"}
                                                    alt={product.name}
                                                    fill
                                                    className="object-cover"
                                                    unoptimized
                                                />
                                            </div>
                                            <span className="font-bold text-white text-sm">{product.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="border-white/20 text-zinc-400 capitalize">
                                            {product.category}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right font-mono text-[#E4002B] font-bold">
                                        ${product.price.toFixed(2)}
                                    </TableCell>
                                    <TableCell className="text-right pr-6">
                                        <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-white hover:bg-white/10">
                                            <Edit className="w-4 h-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
