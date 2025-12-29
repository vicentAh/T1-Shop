"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { LayoutDashboard, ShoppingBag, Settings, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/lib/store"
import { useEffect } from "react"

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()
    const { user, isAuthenticated } = useAuthStore()
    const router = useRouter()

    useEffect(() => {
        if (!isAuthenticated || user?.role !== 'admin') {
            router.push("/login")
        }
    }, [isAuthenticated, user, router])

    if (!isAuthenticated || user?.role !== 'admin') {
        return null // Or a loading spinner
    }

    const navItems = [
        { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
        { name: "Orders", href: "/admin/orders", icon: ShoppingBag },
        { name: "Settings", href: "/admin/settings", icon: Settings },
    ]

    return (
        <div className="min-h-screen bg-black text-white flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-[#E4002B]/20 bg-[#111] hidden md:flex flex-col">
                <div className="p-6 border-b border-[#E4002B]/20">
                    <h1 className="text-2xl font-black italic tracking-tighter text-[#E4002B]">
                        T1 ADMIN
                    </h1>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link key={item.href} href={item.href}>
                                <div className={`flex items-center gap-3 px-4 py-3 rounded-md transition-all font-bold uppercase tracking-wider text-sm ${isActive ? "bg-[#E4002B] text-white shadow-[0_0_15px_rgba(228,0,43,0.5)]" : "text-zinc-400 hover:text-white hover:bg-white/5"}`}>
                                    <item.icon className="w-5 h-5" />
                                    {item.name}
                                </div>
                            </Link>
                        )
                    })}
                </nav>
                <div className="p-4 border-t border-[#E4002B]/20">
                    <Button variant="ghost" className="w-full justify-start gap-3 text-zinc-500 hover:text-[#E4002B] hover:bg-transparent font-bold uppercase tracking-wider">
                        <LogOut className="w-5 h-5" />
                        Log Out
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#E4002B]/10 via-black to-black">
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    )
}
