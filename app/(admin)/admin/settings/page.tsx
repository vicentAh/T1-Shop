import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function AdminSettingsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white">Settings</h1>
                <p className="text-zinc-500 font-medium">Manage your store configuration.</p>
            </div>

            <div className="grid gap-8">
                <Card className="bg-[#111] border-white/10">
                    <CardHeader>
                        <CardTitle className="text-white uppercase tracking-widest text-sm font-bold">Store Details</CardTitle>
                        <CardDescription className="text-zinc-500">
                            Public information about your store.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name" className="text-white">Store Name</Label>
                            <Input id="name" defaultValue="T1 Shop Official" className="bg-black/20 border-white/10 text-white" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="url" className="text-white">Store URL</Label>
                            <Input id="url" defaultValue="https://shop-t1.gg" className="bg-black/20 border-white/10 text-white" />
                        </div>
                        <Button className="bg-[#E4002B] hover:bg-red-700 font-bold uppercase tracking-widest text-xs">
                            Save Changes
                        </Button>
                    </CardContent>
                </Card>

                <Card className="bg-[#111] border-white/10">
                    <CardHeader>
                        <CardTitle className="text-white uppercase tracking-widest text-sm font-bold">Theme Settings</CardTitle>
                        <CardDescription className="text-zinc-500">
                            Customize the look and feel of your automated emails.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between rounded-lg border border-white/10 p-4 bg-white/5">
                            <div className="space-y-0.5">
                                <Label className="text-base font-bold text-white">Neon Mode</Label>
                                <p className="text-xs text-zinc-500">Enable high-contrast neon effects globally.</p>
                            </div>
                            <div className="h-4 w-4 rounded-full bg-[#E4002B] shadow-[0_0_10px_#E4002B]" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
