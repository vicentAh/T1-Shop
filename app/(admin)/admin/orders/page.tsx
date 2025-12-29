import { getOrders } from "@/lib/actions"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, Calendar, User, DollarSign } from "lucide-react"
import { OrderStatusSelector } from "@/components/admin/order-status-selector"

export const dynamic = "force-dynamic"

export default async function AdminOrdersPage() {
    const orders = await getOrders()

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white">Orders</h1>
                    <p className="text-zinc-500 font-medium">Manage and track customer orders.</p>
                </div>
                <Badge variant="outline" className="border-[#E4002B] text-[#E4002B] uppercase tracking-widest px-4 py-2 font-bold bg-[#E4002B]/10">
                    Live Feed
                </Badge>
            </div>

            <Card className="bg-[#111] border-white/10">
                <CardHeader>
                    <CardTitle className="uppercase tracking-wider text-sm font-bold text-zinc-400">Recent Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                    {orders.length === 0 ? (
                        <div className="text-center py-20 text-zinc-500">
                            <Package className="w-16 h-16 mx-auto mb-4 opacity-20" />
                            <p>No orders found yet.</p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader className="hover:bg-transparent">
                                <TableRow className="border-white/10 hover:bg-transparent">
                                    <TableHead className="text-zinc-500 uppercase text-xs font-bold tracking-widest">Order ID</TableHead>
                                    <TableHead className="text-zinc-500 uppercase text-xs font-bold tracking-widest">Customer</TableHead>
                                    <TableHead className="text-zinc-500 uppercase text-xs font-bold tracking-widest">Status</TableHead>
                                    <TableHead className="text-zinc-500 uppercase text-xs font-bold tracking-widest">Date</TableHead>
                                    <TableHead className="text-right text-zinc-500 uppercase text-xs font-bold tracking-widest">Total</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {orders.map((order: any) => (
                                    <TableRow key={order.id} className="border-white/10 hover:bg-white/5 data-[state=selected]:bg-white/5">
                                        <TableCell className="font-mono text-zinc-300 font-bold">{order.id}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-zinc-800 to-zinc-950 flex items-center justify-center border border-white/10">
                                                    <User className="w-4 h-4 text-[#E4002B]" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-white text-sm">
                                                        {order.customer?.name || "Guest"}
                                                    </span>
                                                    <span className="text-xs text-zinc-500">{order.customer?.email}</span>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <OrderStatusSelector orderId={order.id} currentStatus={order.status} />
                                        </TableCell>
                                        <TableCell className="text-zinc-400 font-medium text-sm">
                                            {new Date(order.date).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell className="text-right font-black text-[#E4002B] text-lg">
                                            ${order.totalAmount.toFixed(2)}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
