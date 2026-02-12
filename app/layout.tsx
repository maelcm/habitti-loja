import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { CartDrawer } from "@/components/cart-drawer"
import { AnalyticsWrapper } from "@/components/analytics/AnalyticsWrapper"
import { GoogleAuthProvider } from "@/components/GoogleAuthProvider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL('https://habitti.com.br'),
  title: "Habitti - Casa e Decoração",
  description: "Transforme sua casa em um refúgio com produtos selecionados de decoração e organização",
  openGraph: {
    url: 'https://habitti.com.br',
    siteName: 'Habitti',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <GoogleAuthProvider>
        <AnalyticsWrapper>
          <Header />
          <main className="min-h-screen">{children}</main>
          <CartDrawer />
        
        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-white font-bold text-lg mb-4">Habitti</h3>
                <p className="text-sm">
                  Sua casa, seu refúgio. Produtos selecionados para transformar seu lar.
                </p>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Atendimento</h4>
                <ul className="space-y-2 text-sm">
                  <li>Segunda a Sexta: 9h às 18h</li>
                  <li>contato@habitti.com.br</li>
                  <li>(11) 99999-9999</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Informações</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="/conta" className="hover:text-white transition-colors">Minha Conta</a></li>
                  <li>Política de Privacidade</li>
                  <li>Termos de Uso</li>
                  <li>Trocas e Devoluções</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
              <p>© 2025 Habitti. Todos os direitos reservados.</p>
            </div>
          </div>
        </footer>
        </AnalyticsWrapper>
        </GoogleAuthProvider>
      </body>
    </html>
  )
}
