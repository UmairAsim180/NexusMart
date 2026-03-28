import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen w-full px-6 text-center overflow-hidden bg-white">
      
      <div className="relative z-10">
        {/* 2. Stylized 404 with Outline effect */}
        <h1 className="text-[15rem] md:text-[20rem] font-serif font-black leading-none text-transparent bg-clip-text bg-gradient-to-b from-gray-200 to-white select-none">
          404
        </h1>
        
        <div className="max-w-xl mx-auto -mt-12 md:-mt-24 space-y-6">
          <h2 className="text-2xl md:text-4xl font-serif uppercase tracking-[0.3em] text-black">
            Lost in Style?
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed uppercase tracking-wider">
            The collection you are looking for has moved or no longer exists.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <Link href="/">
              <Button className="group rounded-none bg-black text-white px-12 py-8 uppercase tracking-[0.2em] hover:bg-zinc-900 transition-all">
                <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                Return Home
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* 3. Subtle Footer for 404 */}
      <div className="absolute bottom-10 text-[10px] uppercase tracking-[0.5em] text-gray-300">
        NexusMart — Karachi • Lahore • Islamabad
      </div>
    </main>
  )
}