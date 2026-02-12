import { HeroSection } from '@/components/hero-section'
import { ProductCard } from '@/components/product-card'
import { BenefitsSection } from '@/components/benefits-section'
import { getFeaturedProducts } from '@/data/products'

export default function HomePage() {
  const featuredProducts = getFeaturedProducts(4)

  return (
    <>
      <HeroSection />
      
      {/* Featured Products Section */}
      <section id="produtos" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mais Vendidos
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Descubra os produtos favoritos dos nossos clientes
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <BenefitsSection />

      {/* CTA Section */}
      <section className="py-16 bg-sage/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Pronto para transformar sua casa?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Navegue por nossa coleção completa e encontre os produtos perfeitos para cada cômodo
          </p>
        </div>
      </section>
    </>
  )
}
