import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=1600&auto=format&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
          Sua casa, seu refúgio
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-gray-100">
          Transforme cada cômodo em um espaço único com produtos cuidadosamente selecionados para você
        </p>
        <Link href="#produtos">
          <Button size="lg" className="h-12 px-8 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
            Descobrir Produtos
          </Button>
        </Link>
      </div>
    </section>
  )
}
