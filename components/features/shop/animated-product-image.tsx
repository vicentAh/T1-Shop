"use client"

import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import Image from "next/image"
import { useRef } from "react"
import { Badge } from "@/components/ui/badge"

interface AnimatedProductImageProps {
    src: string
    alt: string
    category: string
}

export function AnimatedProductImage({ src, alt, category }: AnimatedProductImageProps) {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    })

    const y = useTransform(scrollYProgress, [0, 1], [-50, 50])
    const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5])

    // Mouse move effect for 3D tilt can be added here if needed, 
    // but a simple float is cleaner for now.

    return (
        <div ref={ref} className="relative w-full aspect-square flex items-center justify-center perspective-[1000px]">
            {/* Background glow behind image */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute inset-0 bg-radial-gradient from-[#E4002B]/40 to-transparent blur-[60px] z-0"
            />

            <motion.div
                style={{ y, rotate }}
                animate={{
                    y: [-10, 10, -10],
                }}
                transition={{
                    y: {
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }
                }}
                className="relative z-10 w-[80%] h-[80%] drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
                <Image
                    src={src}
                    alt={alt}
                    fill
                    className="object-contain"
                    unoptimized
                    priority
                />
            </motion.div>

            {/* Floating Badge */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute top-[10%] left-[0%] z-20"
            >
                <Badge className="bg-[#E4002B] text-white hover:bg-red-700 border-none px-6 py-2 text-sm font-black uppercase tracking-widest shadow-[0_0_20px_rgba(228,0,43,0.6)] -rotate-6">
                    {category}
                </Badge>
            </motion.div>
        </div>
    )
}
