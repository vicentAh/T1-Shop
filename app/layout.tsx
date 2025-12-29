import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/shared/theme-provider'
import { Navbar } from '@/components/shared/navbar'
import { Toaster } from 'sonner'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'T1 Shop Official | Esports Merchandise',
  description: 'The official store for T1 Esports. Buy jerseys, hoodies, and accessories.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} font-sans antialiased bg-background text-foreground min-h-screen flex flex-col selection:bg-[#E4002B] selection:text-white`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Navbar />
          <main className="flex-1 flex flex-col relative w-full max-w-none">
            {children}
          </main>
          <footer className="py-8 text-center text-sm text-t1-silver bg-t1-black border-t border-t1-dark">
            <div className="container mx-auto px-4">
              <p>&copy; {new Date().getFullYear()} T1 Esports. All rights reserved.</p>
              <div className="mt-2 text-xs text-white/40">
                This is a demo project. Not affiliated with T1.
              </div>
            </div>
          </footer>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
