import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] text-center px-4 relative overflow-hidden bg-black">
      {/* Background Graphic */}
      <div className="absolute inset-0 bg-[url('https://i.pinimg.com/1200x/54/2f/f3/542ff38a12fb09d9bd936612ed1dd94d.jpg')] bg-cover  opacity-1000 z-0 pointer-events-none grayscale" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[600px] md:h-[600px] bg-[#E4002B] rounded-full blur-[100px] md:blur-[150px] opacity-10 pointer-events-none" />

      <div className="relative z-10 space-y-6 md:space-y-8 max-w-5xl mx-auto">
        <div className="inline-block animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="text-[#E4002B] font-bold uppercase tracking-[0.2em] border border-[#E4002B]/30 px-4 py-1.5 rounded-full bg-[#E4002B]/5 text-sm md:text-base">
            Official Merchandise
          </span>
        </div>

        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-white leading-[0.9] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
          Legacy <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E4002B] to-red-600">Continues</span>
        </h1>

        <p className="text-lg md:text-2xl text-zinc-400 font-medium max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
          The official store for the 5-time World Champions.
          <br className="hidden md:block" />
          Wear the jersey of legends and join the T1 family.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300">
          <Button asChild size="lg" className="h-14 px-10 text-lg md:text-xl font-bold uppercase tracking-widest bg-[#E4002B] hover:bg-red-700 hover:scale-105 shadow-[0_0_30px_rgba(228,0,43,0.3)] hover:shadow-[0_0_50px_rgba(228,0,43,0.5)] transition-all duration-300 w-full sm:w-auto">
            <Link href="/shop">Shop Collection</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-14 px-10 text-lg md:text-xl font-bold uppercase tracking-widest border-white/10 hover:border-[#E4002B] hover:text-[#E4002B] bg-white/5 backdrop-blur-sm w-full sm:w-auto">
            <Link href="/shop?category=jersey">View Jerseys</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
