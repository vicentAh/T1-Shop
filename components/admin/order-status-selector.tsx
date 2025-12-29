"use client"

import { updateOrderStatus } from "@/lib/actions"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"

interface OrderStatusSelectorProps {
    orderId: string
    currentStatus: string
}

export function OrderStatusSelector({ orderId, currentStatus }: OrderStatusSelectorProps) {
    const [status, setStatus] = useState(currentStatus)
    const [loading, setLoading] = useState(false)

    async function handleValueChange(value: string) {
        setLoading(true)
        setStatus(value) // Optimistic update
        try {
            await updateOrderStatus(orderId, value)
            toast.success("Order status updated")
        } catch (error) {
            toast.error("Failed to update status")
            setStatus(currentStatus) // Revert
        } finally {
            setLoading(false)
        }
    }

    const getStatusColor = (s: string) => {
        switch (s) {
            case 'processing': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20'
            case 'shipped': return 'text-blue-500 bg-blue-500/10 border-blue-500/20'
            case 'delivered': return 'text-green-500 bg-green-500/10 border-green-500/20'
            case 'cancelled': return 'text-red-500 bg-red-500/10 border-red-500/20'
            default: return 'text-zinc-500 bg-zinc-500/10'
        }
    }

    return (
        <Select value={status} onValueChange={handleValueChange} disabled={loading}>
            <SelectTrigger className={`w-[140px] h-8 text-xs font-bold uppercase tracking-widest border ${getStatusColor(status)}`}>
                <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="shipped">Shipped</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
        </Select>
    )
}
