"use client"

import { Suspense, useState, useMemo, useEffect } from "react"
import { getProducts } from "@/lib/actions"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ArrowRight, Twitter, Youtube, Instagram, Trophy, Star, ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react'
import Image from "next/image"
import { useCartStore, useAuthStore } from "@/lib/store"
import { toast } from "sonner"

function ProductCard({ product }: { product: any }) {
    const { addItem } = useCartStore()
    const { user } = useAuthStore()
    const isAdmin = user?.role === 'admin'

    // Image fallback state
    const [imgSrc, setImgSrc] = useState(
        product.image && product.image.trim() !== ""
            ? product.image
            : 'https://placehold.co/600x400?text=No+Image'
    )

    // Reset image if product changes
    useEffect(() => {
        setImgSrc(product.image && product.image.trim() !== ""
            ? product.image
            : 'https://placehold.co/600x400?text=No+Image')
    }, [product.image])

    const handleAddToCart = () => {
        addItem(product)
        toast.success(`Added ${product.name} to cart`)
    }

    return (
        <Card className="group overflow-hidden border-white/10 bg-black/40 hover:bg-black/80 transition-all duration-300 hover:shadow-[0_0_20px_rgba(228,0,43,0.5)] hover:border-[#E4002B] flex flex-col h-full relative">
            <div className="aspect-square bg-gradient-to-br from-white/5 to-black/50 relative flex items-center justify-center p-6 text-muted-foreground group-hover:text-white transition-colors overflow-hidden">
                <div className="absolute inset-0 bg-black/40 z-0 group-hover:bg-black/20 transition-colors duration-500" />
                <Image
                    src={imgSrc}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110 z-10 opacity-90 group-hover:opacity-100"
                    unoptimized
                    onError={() => setImgSrc('https://placehold.co/600x400?text=Image+Not+Found')}
                />
                <Badge variant="secondary" className="absolute top-3 right-3 z-20 bg-[#E4002B] text-white border-none text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-900/50">
                    {product.category}
                </Badge>
            </div>

            <CardHeader className="p-4 flex-grow space-y-2 relative z-10">
                <div className="flex flex-col gap-4 h-full justify-between">
                    <div className="space-y-2">
                        <div className="flex items-center gap-1 text-[10px] text-zinc-400 uppercase tracking-wider font-bold mb-1">
                            <Star className="w-3 h-3 text-[#E4002B] fill-[#E4002B]" />
                            <span>Official Gear</span>
                        </div>
                        <h3 className="font-black text-lg uppercase tracking-wide text-white group-hover:text-[#E4002B] transition-colors leading-tight line-clamp-2 min-h-[3.5rem]" title={product.name}>
                            {product.name}
                        </h3>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-white glow-text drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">
                            ${product.price ? product.price.toFixed(0) : '0'}
                        </span>
                        <span className="text-xs text-[#E4002B] font-bold uppercase tracking-wider">USD</span>
                    </div>
                </div>
            </CardHeader>

            <CardFooter className="p-4 pt-0 mt-auto relative z-10 grid grid-cols-2 gap-2">
                <Button asChild className="w-full bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all font-bold uppercase tracking-widest text-xs h-10">
                    <Link href={`/shop/${product.id}`} className="flex items-center justify-center gap-2">
                        Details
                    </Link>
                </Button>
                {isAdmin ? (
                    <Button disabled className="w-full bg-zinc-800 text-zinc-500 border border-white/5 font-bold uppercase tracking-widest text-xs h-10 opacity-50 cursor-not-allowed">
                        Admin
                    </Button>
                ) : (
                    <Button onClick={handleAddToCart} className="w-full bg-[#E4002B] hover:bg-red-700 text-white border border-[#E4002B] transition-all font-bold uppercase tracking-widest text-xs h-10">
                        Add <ShoppingCart className="w-3 h-3 ml-1" />
                    </Button>
                )}
            </CardFooter>
        </Card>
    )
}

const ShopHero = () => (
    <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden mb-16 border border-white/10 shadow-[0_0_50px_rgba(228,0,43,0.1)] group">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-0"></div>
        <div className="absolute inset-0 bg-[url('https://i.pinimg.com/1200x/4c/df/f8/4cdff86ad3882d31d151bf9d00ba93bb.jpg')] bg-cover bg-center opacity-60 z-0 grayscale group-hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-105"></div>

        <div className="relative z-20 py-20 px-8 md:py-32 md:px-16 flex flex-col justify-center h-full">
            <div className="border-l-4 border-[#E4002B] pl-6 mb-6 animate-fade-in-left">
                <h2 className="text-[#E4002B] font-black uppercase tracking-[0.2em] text-sm md:text-base mb-2">
                    Official Store
                </h2>
                <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter text-white leading-[0.9]">
                    LEGACIES <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E4002B] to-red-600 drop-shadow-[0_0_10px_rgba(228,0,43,0.5)]">ARE WORN</span>
                </h1>
            </div>

            <p className="text-zinc-400 text-lg md:text-xl max-w-xl mb-8 font-light tracking-wide">
                Join the dynasty. The 2025 Collection represents the pinnacle of esports performance and style.
            </p>

            <div className="flex gap-4">
                <Button size="lg" className="bg-[#E4002B] text-white hover:bg-red-700 font-black uppercase tracking-widest text-sm h-14 px-8 rounded-none skew-x-[-10deg] hover:skew-x-0 transition-all duration-300">
                    <span className="skew-x-[10deg] group-hover:skew-x-0 inline-block">Shop Now</span>
                </Button>
            </div>
        </div>

    </div>
)

const NewsSection = () => {
    // Replicating news items to have more content (9 items)
    const newsItems = [
        {
            id: 1,
            title: "ROSTER UNVEILED",
            desc: "The King and his Generals return. Meet the 2025 starting lineup.",
            img: "https://shop-t1-na.gg/cdn/shop/files/LoL_-2025-T1-Uniform-Jacket_Front_1000x.jpg?v=1738018530",
            tag: "ROSTER"
        },
        {
            id: 2,
            title: "HALL OF LEGENDS",
            desc: "Immortalizing Faker. Inside the exclusive collection launch event.",
            img: "https://cdn.sanity.io/images/dsfx7636/consumer_products/0640a7a4e0898e453ebd3aaf05445df26d40747e-2560x2560.jpg",
            tag: "EVENT"
        },
        {
            id: 3,
            title: "SPRING SPLIT OPENS",
            desc: "The road to the next trophy begins. Check the match schedule.",
            img: "https://shop-t1-na.gg/cdn/shop/files/LoL_-2025-T1-Uniform-JJersey_Front_1000x.jpg?v=1738090892",
            tag: "SCHEDULE"
        },
        // Cloned items for more content
        {
            id: 4,
            title: "T1 ACADEMY UPDATE",
            desc: "The future stars of T1 are rising through the ranks.",
            img: "https://shop-t1-na.gg/cdn/shop/files/front___-T1_98fb2e9f-0d3d-40a7-beb9-43023940c335.jpg?v=1697649948",
            tag: "ACADEMY"
        },
        {
            id: 5,
            title: "WORLD CHAMPS DOCUMENTARY",
            desc: "Behind the scenes of the historic 5th title run.",
            img: "https://shop-t1-na.gg/cdn/shop/files/2024-T1-Uniform-Jersey-Keychain-Faker.jpg?v=1712613622",
            tag: "MEDIA"
        },
        {
            id: 6,
            title: "FAN MEET & GREET",
            desc: "Join us in Seoul for an exclusive fan appreciation day.",
            img: "https://shop-t1-na.gg/cdn/shop/files/Faker-Brand-Mousepad_Front.jpg?v=1718747487",
            tag: "COMMUNITY"
        }
    ]

    return (
        <div className="mt-24 border-t border-white/10 pt-16">
            <div className="flex items-center justify-between mb-12">
                <div>
                    <h2 className="text-4xl font-black uppercase tracking-tighter text-white mb-2">The <span className="text-[#E4002B]">Feed</span></h2>
                    <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold">Latest Updates from Headquarters</p>
                </div>
                <Button variant="outline" className="border-white/10 hover:bg-[#E4002B] hover:text-white hover:border-[#E4002B] transition-colors rounded-full font-bold uppercase tracking-widest text-xs">View All News</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {newsItems.map((news) => (
                    <a href="#" key={news.id} className="group block h-full">
                        <div className="relative h-full bg-zinc-950 border border-white/5 hover:border-[#E4002B]/50 hover:bg-zinc-900 transition-all duration-300 flex flex-col">
                            <div className="aspect-[16/9] relative overflow-hidden">
                                <div className="absolute inset-0 bg-[#E4002B] mix-blend-color opacity-0 group-hover:opacity-20 transition-opacity z-10 duration-300" />
                                <Image
                                    src={news.img}
                                    alt={news.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                />
                                <Badge className="absolute top-4 left-4 bg-[#E4002B] text-white border-none font-black text-[10px] tracking-widest uppercase z-20">
                                    {news.tag}
                                </Badge>
                            </div>
                            <div className="p-6 flex-grow flex flex-col justify-between">
                                <div>
                                    <h3 className="text-2xl font-black text-white mb-3 uppercase italic leading-none group-hover:text-[#E4002B] transition-colors">
                                        {news.title}
                                    </h3>
                                    <p className="text-sm text-zinc-400 line-clamp-3 font-medium">
                                        {news.desc}
                                    </p>
                                </div>
                                <div className="mt-6 flex items-center text-[#E4002B] text-xs font-bold uppercase tracking-widest gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                                    Read More <ArrowRight className="w-4 h-4" />
                                </div>
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    )
}

const ShopContent = () => {
    const searchParams = useSearchParams()
    const category = searchParams.get("category")
    const [fetchedProducts, setFetchedProducts] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [currentPage, setCurrentPage] = useState(1)
    const ITEMS_PER_PAGE = 8

    useEffect(() => {
        getProducts().then((data) => {
            setFetchedProducts(data)
            setLoading(false)
        })
    }, [])

    const filteredProducts = useMemo(() => {
        return category
            ? fetchedProducts.filter((p) => p.category === category)
            : fetchedProducts
    }, [category, fetchedProducts])

    // Reset pagination when category changes
    useMemo(() => {
        setCurrentPage(1)
    }, [category])

    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    const paginatedProducts = filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE)

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage)
            // Scroll to top of grid
            window.scrollTo({ top: 500, behavior: 'smooth' })
        }
    }

    return (
        <div className="container mx-auto px-4 py-8 relative">
            <ShopHero />

            <div className="sticky top-16 z-40 bg-black/80 backdrop-blur-xl border-y border-white/10 py-4 -mx-4 px-4 mb-12 shadow-2xl">
                <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                    <span className="text-xs text-[#E4002B] font-black uppercase tracking-widest flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#E4002B] rounded-full animate-pulse" />
                        Showing {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, filteredProducts.length)} of {filteredProducts.length} Items
                    </span>

                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide w-full md:w-auto justify-start md:justify-end">
                        {['All', 'Jersey', 'Apparel', 'Accessories'].map((cat) => {
                            const isActive = cat === 'All' ? !category : category === cat.toLowerCase()
                            const href = cat === 'All' ? '/shop' : `/shop?category=${cat.toLowerCase()}`

                            return (
                                <Link key={cat} href={href} className={`
                                    relative px-6 py-2 rounded-none text-xs font-bold uppercase tracking-widest transition-all duration-300 border
                                    ${isActive
                                        ? "bg-[#E4002B] text-white border-[#E4002B] shadow-[0_0_15px_rgba(228,0,43,0.5)]"
                                        : "bg-black text-zinc-500 border-zinc-800 hover:border-white hover:text-white hover:bg-white/5"}
                                `}>
                                    {cat}
                                </Link>
                            )
                        })}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 gap-y-12 min-h-[500px]">
                {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-16">
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="rounded-full w-12 h-12 border-white/10 hover:border-[#E4002B] hover:bg-[#E4002B] hover:text-white transition-all disabled:opacity-30 disabled:hover:bg-transparent"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </Button>

                    <span className="text-white font-black text-lg tracking-widest">
                        PAGE <span className="text-[#E4002B]">{currentPage}</span> / {totalPages}
                    </span>

                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="rounded-full w-12 h-12 border-white/10 hover:border-[#E4002B] hover:bg-[#E4002B] hover:text-white transition-all disabled:opacity-30 disabled:hover:bg-transparent"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </Button>
                </div>
            )}

            {filteredProducts.length === 0 && (
                <div className="flex flex-col items-center justify-center py-32 border border-dashed border-zinc-800 rounded-2xl bg-zinc-950/50">
                    <p className="text-xl text-zinc-500 font-light mb-4">No gear found in this sector.</p>
                    <Button variant="outline" asChild className="border-[#E4002B] text-[#E4002B] hover:bg-[#E4002B] hover:text-white uppercase tracking-widest font-bold">
                        <Link href="/shop">Reset Filters</Link>
                    </Button>
                </div>
            )}

            <NewsSection />
        </div>
    )
}

export default function ShopPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center"><div className="w-16 h-16 border-4 border-[#E4002B] border-t-transparent rounded-full animate-spin" /></div>}>
            <ShopContent />
        </Suspense>
    )
}
