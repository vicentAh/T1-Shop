"use client"

import { useState } from "react"
import { useAuthStore } from "@/lib/store"
import { useRouter, useSearchParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import Link from "next/link"
import Image from "next/image"

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const login = useAuthStore((state) => state.login)
    const router = useRouter()
    const searchParams = useSearchParams()
    const redirect = searchParams.get("redirect") || "/"

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()

        if (email === "admin@t1.gg" && password === "123456") {
            login({
                name: "T1 Admin",
                email: "admin@t1.gg",
                role: "admin"
            })
            toast.success("Welcome back, Admin")
            router.push("/admin")
        } else if (email === "user@t1.gg" && password === "123456") {
            login({
                name: "T1 Fan",
                email: "user@t1.gg",
                role: "user"
            })
            toast.success("Welcome, Fan")
            router.push(redirect)
        } else {
            toast.error("Invalid credentials. Try admin@t1.gg / 123456")
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-black p-4">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://i.pinimg.com/1200x/35/0f/02/350f02458ebc0e43023ae5217bdc2a7d.jpg"
                    alt="Login Background"
                    fill
                    className="object-cover opacity-50"
                    unoptimized
                />
            </div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#E4002B]/10 via-black/60 to-black z-0 pointer-events-none" />

            <Card className="w-full max-w-md bg-[#111] border-white/10 relative z-10">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-black uppercase italic tracking-tighter text-white">
                        T1 Member Access
                    </CardTitle>
                    <CardDescription className="text-zinc-500">
                        Enter your credentials to access your account.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-zinc-300">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="bg-black/40 border-white/10 text-white focus:border-[#E4002B]"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password" className="text-zinc-300">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="bg-black/40 border-white/10 text-white focus:border-[#E4002B]"
                            />
                        </div>
                        <Button type="submit" className="w-full bg-[#E4002B] hover:bg-red-700 font-bold uppercase tracking-widest text-white">
                            Sign In
                        </Button>


                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
