import type { Product, ProductDimensions } from '@/types/product'

export type { Product, ProductDimensions }
export { requiresFreightShipping } from '@/types/product'

export const products: Product[] = [
  {
    id: '1',
    slug: 'kit-potes-hermeticos-vidro',
    name: 'Kit Potes Herméticos de Vidro',
    description: 'Conjunto premium com 5 potes de vidro borossilicato com tampas herméticas de bambu. Perfeito para organizar sua cozinha com estilo e funcionalidade. Mantém os alimentos frescos por mais tempo.',
    price: 189.90,
    originalPrice: 249.90,
    image: 'https://images.unsplash.com/photo-1585974738771-84483dd9f89f?w=800&auto=format&fit=crop',
    category: 'Organização',
    features: [
      'Material: Vidro borossilicato resistente',
      'Tampa hermética de bambu ecológico',
      'Conjunto com 5 peças de tamanhos variados',
      'Livre de BPA e substâncias tóxicas',
      'Pode ir ao micro-ondas (sem a tampa)',
      'Fácil de limpar na lava-louças'
    ],
    weight: 2.5,
    dimensions: { width: 30, height: 25, length: 30 },
  },
  {
    id: '2',
    slug: 'luminaria-nordica-minimalista',
    name: 'Luminária Nórdica Minimalista',
    description: 'Luminária de mesa com design escandinavo contemporâneo. Estrutura em metal com acabamento fosco e cúpula ajustável. Iluminação LED branca quente que cria um ambiente acolhedor.',
    price: 279.90,
    originalPrice: 349.90,
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&auto=format&fit=crop',
    category: 'Iluminação',
    features: [
      'Design escandinavo minimalista',
      'LED integrado (economia de energia)',
      'Cúpula ajustável em 180°',
      'Base estável em metal com peso adequado',
      'Luz branca quente (3000K)',
      'Cabo de 1.5m com interruptor'
    ],
    weight: 1.8,
    dimensions: { width: 20, height: 45, length: 25 },
  },
  {
    id: '3',
    slug: 'jogo-tapetes-banheiro-premium',
    name: 'Jogo de Tapetes para Banheiro Premium',
    description: 'Kit com 3 tapetes ultra macios e absorventes. Fibras de algodão egípcio com base antiderrapante. Perfeito equilíbrio entre conforto e segurança para seu banheiro.',
    price: 159.90,
    originalPrice: 219.90,
    image: 'https://images.unsplash.com/photo-1552346989-e069318e20a5?w=800&auto=format&fit=crop',
    category: 'Têxtil',
    features: [
      'Algodão egípcio de alta qualidade',
      'Base antiderrapante em borracha',
      'Kit com 3 peças (grande, médio e pequeno)',
      'Super absorvente e secagem rápida',
      'Pode ser lavado na máquina',
      'Disponível em 5 cores neutras'
    ],
    weight: 1.2,
    dimensions: { width: 30, height: 8, length: 40 },
  },
  {
    id: '4',
    slug: 'kit-organizador-gavetas',
    name: 'Kit Organizador de Gavetas Modular',
    description: 'Sistema modular de organização com 8 peças ajustáveis. Fabricado em plástico resistente livre de BPA. Solução inteligente para gavetas de cozinha, escritório ou quarto.',
    price: 129.90,
    originalPrice: 179.90,
    image: 'https://images.unsplash.com/photo-1600096194534-95cf5ece04cf?w=800&auto=format&fit=crop',
    category: 'Organização',
    features: [
      '8 peças modulares de tamanhos variados',
      'Plástico resistente e durável',
      'Sistema ajustável e expansível',
      'Fácil de limpar',
      'Ideal para gavetas de 30-60cm',
      'Design clean e minimalista'
    ],
    weight: 0.8,
    dimensions: { width: 25, height: 15, length: 35 },
  },
  {
    id: '5',
    slug: 'quadro-decorativo-abstrato-trio',
    name: 'Trio de Quadros Decorativos Abstratos',
    description: 'Conjunto com 3 quadros de arte abstrata em tons terrosos. Impressão em canvas de alta qualidade com moldura em madeira de reflorestamento. Transforma qualquer ambiente.',
    price: 299.90,
    originalPrice: 399.90,
    image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&auto=format&fit=crop',
    category: 'Decoração',
    features: [
      'Conjunto com 3 quadros (40x60cm cada)',
      'Impressão em canvas premium',
      'Moldura em madeira de reflorestamento',
      'Arte exclusiva em tons terrosos',
      'Pronto para pendurar',
      'Inclui kit de fixação na parede'
    ],
    weight: 3.5,
    dimensions: { width: 45, height: 10, length: 65 },
  },
  {
    id: '6',
    slug: 'difusor-aromas-ultrassonico',
    name: 'Difusor de Aromas Ultrassônico',
    description: 'Difusor de aromas com tecnologia ultrassônica silenciosa. Design elegante em cerâmica com efeito madeira. 7 opções de iluminação LED e timer programável. Transforma seu ambiente com aromas naturais.',
    price: 219.90,
    originalPrice: 289.90,
    image: 'https://images.unsplash.com/photo-1602874801006-e24b560d3f6a?w=800&auto=format&fit=crop',
    category: 'Aromatização',
    features: [
      'Tecnologia ultrassônica silenciosa',
      'Capacidade de 300ml',
      '7 cores de iluminação LED',
      'Timer programável (1h, 3h, 6h)',
      'Desligamento automático sem água',
      'Design em cerâmica premium'
    ],
    weight: 0.6,
    dimensions: { width: 15, height: 18, length: 15 },
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug)
}

export function getFeaturedProducts(limit: number = 4): Product[] {
  return products.slice(0, limit)
}
