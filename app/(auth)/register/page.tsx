"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { RegisterSchema, type RegisterFormValues } from "@/lib/validators"
import { useAuthStore } from "@/lib/store"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"

export default function RegisterPage() {
    const router = useRouter()
    const login = useAuthStore((state) => state.login)

    const form = useForm<RegisterFormValues>({
        resolver: zodResolver(RegisterSchema),
        defaultValues: {
            email: "",
            password: "",
            confirmPassword: "",
        },
    })

    function onSubmit(data: RegisterFormValues) {
        // Mock register
        console.log("Register data:", data)
        login({
            name: data.email.split('@')[0],
            email: data.email,
            role: "user"
        })
        router.push("/shop")
    }

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-8rem)] bg-background p-4">
            <Card className="w-full max-w-md border-white/10 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="text-2xl text-center text-[#E4002B] uppercase font-black tracking-widest">Join T1</CardTitle>
                    <CardDescription className="text-center">
                        Create an account to start your journey.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input placeholder="zeus@t1.gg" {...field} className="bg-black/50 border-white/10 focus:border-[#E4002B]" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                            <Input type="password" placeholder="******" {...field} className="bg-black/50 border-white/10 focus:border-[#E4002B]" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="confirmPassword"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Confirm Password</FormLabel>
                                        <FormControl>
                                            <Input type="password" placeholder="******" {...field} className="bg-black/50 border-white/10 focus:border-[#E4002B]" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" className="w-full bg-[#E4002B] hover:bg-red-700 text-white font-bold uppercase tracking-wider">
                                Register
                            </Button>
                        </form>
                    </Form>
                </CardContent>
                <CardFooter className="justify-center">
                    <p className="text-sm text-muted-foreground">
                        Already have an account? <Link href="/login" className="text-[#E4002B] hover:underline">Sign in</Link>
                    </p>
                </CardFooter>
            </Card>
        </div>
    )
}
