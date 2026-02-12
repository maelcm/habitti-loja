import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admin - Habitti",
  description: "Painel administrativo da loja Habitti",
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
