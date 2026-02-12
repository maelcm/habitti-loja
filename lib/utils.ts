import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(price)
}

export function calculateInstallments(price: number, maxInstallments: number = 12): string {
  const installmentValue = price / maxInstallments
  return `${maxInstallments}x de ${formatPrice(installmentValue)}`
}
