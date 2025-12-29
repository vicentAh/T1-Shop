import { getOrders } from "@/lib/actions"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, ShoppingBag, Users, TrendingUp } from "lucide-react"
import { RevenueChart } from "@/components/admin/revenue-chart"

export const dynamic = "force-dynamic"

export default async function AdminDashboardPage() {
    const orders = await getOrders()

    // Calculate stats
    const totalRevenue = orders.reduce((acc: number, order: any) => acc + order.totalAmount, 0)
    const totalOrders = orders.length
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0

    // Process data for graph (Revenue by Date)
    const graphDataMap = new Map<string, number>()

    // Sort orders chronologically to build the graph correctly
    const sortedOrders = [...orders].sort((a: any, b: any) => {
        const dateA = new Date(a.createdAt || a.date).getTime()
        const dateB = new Date(b.createdAt || b.date).getTime()
        return dateA - dateB
    })

    sortedOrders.forEach((order: any) => {
        const date = new Date(order.createdAt || order.date).toLocaleDateString("en-US", { month: 'short', day: 'numeric' })
        const current = graphDataMap.get(date) || 0
        graphDataMap.set(date, current + order.totalAmount)
    })

    const finalGraphData: { date: string, revenue: number }[] = []
    graphDataMap.forEach((val, key) => finalGraphData.push({ date: key, revenue: val }))

    const stats = [
        {
            title: "Total Revenue",
            value: `$${totalRevenue.toFixed(2)}`,
            icon: DollarSign,
            change: "+20.1% from last month"
        },
        {
            title: "Orders",
            value: totalOrders,
            icon: ShoppingBag,
            change: "+180.1% from last month"
        },
        {
            title: "Active Now",
            value: "+573",
            icon: Users,
            change: "+201 since last hour"
        },
        {
            title: "Avg. Order Value",
            value: `$${averageOrderValue.toFixed(2)}`,
            icon: TrendingUp,
            change: "+19% from last month"
        }
    ]

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white">Dashboard</h1>
                <p className="text-zinc-500 font-medium">Overview of your store's performance.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title} className="bg-[#111] border-white/10 text-white">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-zinc-400 uppercase tracking-widest">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className="h-4 w-4 text-[#E4002B]" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-black tracking-tight">{stat.value}</div>
                            <p className="text-xs text-zinc-500 mt-1">{stat.change}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 bg-[#111] border-white/10 text-white min-h-[400px]">
                    <CardHeader>
                        <CardTitle className="uppercase tracking-widest text-sm text-zinc-400">Revenue Over Time</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-0 h-[350px]">
                        <RevenueChart data={finalGraphData} />
                    </CardContent>
                </Card>
                <Card className="col-span-3 bg-[#111] border-white/10 text-white">
                    <CardHeader>
                        <CardTitle className="uppercase tracking-widest text-sm text-zinc-400">Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-8">
                            {orders.slice(0, 5).map((order: any) => (
                                <div key={order.id} className="flex items-center">
                                    <div className="ml-4 space-y-1">
                                        <p className="text-sm font-bold leading-none">{order.customer?.name}</p>
                                        <p className="text-xs text-zinc-500">{order.customer?.email}</p>
                                    </div>
                                    <div className="ml-auto font-medium text-sm text-[#E4002B]">
                                        +${order.totalAmount.toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
