"use server"

import fs from "fs/promises"
import path from "path"
import { revalidatePath } from "next/cache"
import { Order } from "./store" // Re-using Order type for consistency

const DB_PATH = path.join(process.cwd(), "lib/db/orders.json")

async function ensureDb() {
    try {
        await fs.access(DB_PATH)
    } catch {
        await fs.mkdir(path.dirname(DB_PATH), { recursive: true })
        await fs.writeFile(DB_PATH, "[]", "utf-8")
    }
}

export async function createOrder(order: any) {
    await ensureDb()

    // Add server-side timestamp if not present specific
    const finalOrder = {
        ...order,
        createdAt: new Date().toISOString(),
        status: order.status || 'processing'
    }

    const data = await fs.readFile(DB_PATH, "utf-8")
    const orders = JSON.parse(data)

    orders.unshift(finalOrder) // Newest first

    await fs.writeFile(DB_PATH, JSON.stringify(orders, null, 2), "utf-8")
    revalidatePath("/admin/orders")

    return { success: true, orderId: finalOrder.id }
}

const PRODUCTS_DB_PATH = path.join(process.cwd(), "lib/db/products.json")

async function ensureProductsDb() {
    try {
        await fs.access(PRODUCTS_DB_PATH)
    } catch {
        await fs.mkdir(path.dirname(PRODUCTS_DB_PATH), { recursive: true })
        // Seed if missing could be handled here, but we wrote the file already
        await fs.writeFile(PRODUCTS_DB_PATH, "[]", "utf-8")
    }
}

export async function getProducts() {
    await ensureProductsDb()
    const data = await fs.readFile(PRODUCTS_DB_PATH, "utf-8")
    return JSON.parse(data)
}

export async function addProduct(product: any) {
    await ensureProductsDb()
    const data = await fs.readFile(PRODUCTS_DB_PATH, "utf-8")
    const products = JSON.parse(data)

    const newProduct = {
        ...product,
        id: Math.random().toString(36).substr(2, 9), // Simple ID
    }

    products.push(newProduct)

    await fs.writeFile(PRODUCTS_DB_PATH, JSON.stringify(products, null, 2), "utf-8")
    revalidatePath("/admin/products")
    revalidatePath("/shop") // Update public shop too

    return { success: true }
}

export async function deleteProduct(id: string) {
    await ensureProductsDb()
    const data = await fs.readFile(PRODUCTS_DB_PATH, "utf-8")
    const products = JSON.parse(data)

    const filtered = products.filter((p: any) => p.id !== id)

    await fs.writeFile(PRODUCTS_DB_PATH, JSON.stringify(filtered, null, 2), "utf-8")
    revalidatePath("/admin/products")
    revalidatePath("/shop")

    return { success: true }
}

export async function getOrders() {
    await ensureDb()
    const data = await fs.readFile(DB_PATH, "utf-8")
    return JSON.parse(data)
}

export async function updateOrderStatus(id: string, status: string) {
    await ensureDb()
    const data = await fs.readFile(DB_PATH, "utf-8")
    const orders = JSON.parse(data)

    const updatedOrders = orders.map((order: any) =>
        order.id === id ? { ...order, status } : order
    )

    await fs.writeFile(DB_PATH, JSON.stringify(updatedOrders, null, 2), "utf-8")
    revalidatePath("/admin/orders")
    revalidatePath("/orders")
    revalidatePath(`/orders/${id}`)
    return { success: true }
}

export async function getUserOrders(email: string) {
    await ensureDb()
    const data = await fs.readFile(DB_PATH, "utf-8")
    const orders = JSON.parse(data)
    return orders.filter((order: any) => order.customer?.email === email)
}

export async function getOrderById(id: string) {
    await ensureDb()
    const data = await fs.readFile(DB_PATH, "utf-8")
    const orders = JSON.parse(data)
    return orders.find((order: any) => order.id === id) || null
}
