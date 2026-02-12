/**
 * Dimensões físicas para cálculo de frete (cm)
 */
export interface ProductDimensions {
  width: number
  height: number
  length: number
}

export interface Product {
  id: string
  slug: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  category: string
  features: string[]
  /** Peso em kg */
  weight: number
  /** Dimensões em cm */
  dimensions: ProductDimensions
}

/**
 * Verifica se as dimensões ultrapassam limites dos Correios
 * (soma > 200cm ou lado > 100cm ou peso > 30kg)
 */
export function requiresFreightShipping(
  weight: number,
  dimensions: ProductDimensions
): boolean {
  const { width, height, length } = dimensions
  const sum = width + height + length
  const maxSide = Math.max(width, height, length)
  return sum > 200 || maxSide > 100 || weight > 30
}
