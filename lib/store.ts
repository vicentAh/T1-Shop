import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
    id: string
    name: string
    price: number
    quantity: number
    image?: string
    category?: string
}

export interface OrderItem extends CartItem { }

export interface Order {
    id: string
    date: string
    items: OrderItem[]
    totalAmount: number
    status: 'processing' | 'shipped' | 'delivered' | 'cancelled'
}

interface CartState {
    items: CartItem[]
    addItem: (item: CartItem) => void
    removeItem: (id: string) => void
    updateQuantity: (id: string, quantity: number) => void
    clearCart: () => void
    totalItems: () => number
    totalPrice: () => number
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (item) => set((state) => {
                // Sanitize price on entry
                const safeItem = {
                    ...item,
                    price: Number(item.price) || 0,
                    quantity: Number(item.quantity) || 1
                }

                const existing = state.items.find((i) => i.id === safeItem.id)
                if (existing) {
                    return {
                        items: state.items.map((i) =>
                            i.id === safeItem.id ? { ...i, quantity: (Number(i.quantity) || 0) + safeItem.quantity } : i
                        ),
                    }
                }
                return { items: [...state.items, safeItem] }
            }),
            removeItem: (id) => set((state) => ({
                items: state.items.filter((i) => i.id !== id),
            })),
            updateQuantity: (id, quantity) => set((state) => ({
                items: state.items.map((i) =>
                    i.id === id ? { ...i, quantity: Math.max(0, Number(quantity) || 0) } : i
                ).filter(i => i.quantity > 0),
            })),
            clearCart: () => set({ items: [] }),
            totalItems: () => get().items.reduce((acc, item) => acc + (Number(item.quantity) || 0), 0),
            totalPrice: () => get().items.reduce((acc, item) => acc + (Number(item.price) || 0) * (Number(item.quantity) || 0), 0),
        }),
        {
            name: 't1-cart-storage',
        }
    )
)

interface User {
    name: string
    email: string
    role: 'admin' | 'user'
}

interface AuthState {
    isAuthenticated: boolean
    user: User | null
    login: (user: User) => void
    logout: () => void
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            isAuthenticated: false,
            user: null,
            login: (user) => set({ isAuthenticated: true, user }),
            logout: () => set({ isAuthenticated: false, user: null }),
        }),
        {
            name: 't1-auth-storage',
        }
    )
)

interface OrderState {
    orders: Order[]
    addOrder: (order: Order) => void
}

export const useOrderStore = create<OrderState>()(
    persist(
        (set) => ({
            orders: [], // Start empty, we will hydrate with mock data if needed or just let user create orders
            addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
        }),
        {
            name: 't1-order-storage',
        }
    )
)

