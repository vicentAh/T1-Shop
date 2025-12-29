import { products } from "@/lib/data"
import { notFound } from "next/navigation"
import { AddToCartButton } from "@/components/features/shop/add-to-cart-button"
import Link from "next/link"
import { ArrowLeft, Zap, Shield, Trophy } from "lucide-react"
import { AnimatedProductImage } from "@/components/features/shop/animated-product-image"

// Correctly typing params for Next.js 14 App Router Dynamic Routes
interface ProductDetailPageProps {
    params: Promise<{ productId: string }>
}

export function generateStaticParams() {
    return products.map((product) => ({
        productId: product.id,
    }))
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
    const resolvedParams = await params
    const product = products.find((p) => p.id === resolvedParams.productId)

    if (!product) {
        return notFound()
    }

    return (
        <div className="relative min-h-screen bg-black text-white overflow-hidden selection:bg-[#E4002B] selection:text-white">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                {/* Giant Text Background */}
                <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] md:text-[25vw] font-black text-white/5 whitespace-nowrap leading-none select-none italic tracking-tighter">
                    T1 WIN
                </h1>

                {/* Neon Blobs */}
                <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-[#E4002B] rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-pulse-slow" />
                <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-red-600 rounded-full mix-blend-screen filter blur-[120px] opacity-10" />

                {/* Grid Texture */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
            </div>

            <main className="relative z-10 container mx-auto px-4 pt-24 pb-12 min-h-screen flex flex-col justify-center">
                <div className="mb-12">
                    <Link href="/shop" className="group inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">
                        <div className="p-2 rounded-full border border-white/10 group-hover:border-[#E4002B] group-hover:bg-[#E4002B] transition-all">
                            <ArrowLeft className="w-4 h-4" />
                        </div>
                        <span className="group-hover:translate-x-1 transition-transform">Back to Shop</span>
                    </Link>
                </div>

                <div className="grid lg:grid-cols-12 gap-12 items-center">
                    {/* Visual Column */}
                    <div className="lg:col-span-7 relative">
                        <AnimatedProductImage
                            src={product.image || "https://placehold.co/600x600"}
                            alt={product.name}
                            category={product.category}
                        />
                    </div>

                    {/* Details Column */}
                    <div className="lg:col-span-5 space-y-8 backdrop-blur-sm bg-black/20 p-8 rounded-3xl border border-white/5 shadow-2xl">
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 text-[#E4002B] font-black uppercase tracking-widest text-xs">
                                <span className="flex items-center gap-1"><Trophy className="w-3 h-3" /> Official Gear</span>
                                <span className="w-1 h-1 rounded-full bg-white/20" />
                                <span>Season 2025</span>
                            </div>

                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase italic tracking-tighter leading-[0.9]">
                                {product.name.split(' ').map((word, i) => (
                                    <span key={i} className="block">{word}</span>
                                ))}
                            </h2>

                            <p className="text-zinc-400 text-lg leading-relaxed border-l-2 border-[#E4002B] pl-4">
                                {product.description}
                            </p>
                        </div>

                        <div className="flex items-end gap-4">
                            <div className="text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400">
                                ${product.price.toFixed(0)}
                            </div>
                            <div className="text-[#E4002B] font-bold text-xl mb-3 uppercase tracking-widest">
                                USD
                            </div>
                        </div>

                        <div className="pt-8 border-t border-white/10 space-y-8">
                            <AddToCartButton product={product} />

                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5">
                                    <Shield className="w-5 h-5 text-[#E4002B]" />
                                    <div>
                                        <p className="font-bold text-xs uppercase text-white">Authentic</p>
                                        <p className="text-[10px] text-zinc-500">Verified by T1</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5">
                                    <Zap className="w-5 h-5 text-[#E4002B]" />
                                    <div>
                                        <p className="font-bold text-xs uppercase text-white">Fast Ship</p>
                                        <p className="text-[10px] text-zinc-500">Global Available</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
