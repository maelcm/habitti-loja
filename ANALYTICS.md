# 📊 Sistema de Analytics e LGPD - Habitti

Documentação completa do sistema de rastreamento e consentimento de cookies implementado na loja Habitti.

## 🎯 Visão Geral

O sistema implementa:
- ✅ **Facebook Pixel** - Rastreamento de conversões para Facebook Ads
- ✅ **TikTok Pixel** - Rastreamento de conversões para TikTok Ads
- ✅ **Consentimento LGPD** - Banner de cookies com opt-in
- ✅ **Eventos Automáticos** - PageView, ViewContent, AddToCart, InitiateCheckout
- ✅ **Sistema Modular** - Fácil de adicionar novos pixels

## 📁 Estrutura de Arquivos

```
components/analytics/
├── AnalyticsWrapper.tsx      # Wrapper principal (envolve toda app)
├── FacebookPixel.tsx          # Script do Facebook Pixel
├── TikTokPixel.tsx            # Script do TikTok Pixel
├── PixelEvents.tsx            # Rastreamento automático de rotas
└── CookieBanner.tsx           # Banner de consentimento LGPD

lib/
└── analytics.ts               # Funções utilitárias de tracking
```

## 🔧 Configuração

### 1. Variáveis de Ambiente

Edite o arquivo `.env.local` e adicione seus IDs:

```env
# Facebook Pixel ID
NEXT_PUBLIC_FACEBOOK_PIXEL_ID=123456789012345

# TikTok Pixel ID
NEXT_PUBLIC_TIKTOK_PIXEL_ID=ABCD1234EFGH5678
```

#### Como obter os IDs:

**Facebook Pixel:**
1. Acesse [Facebook Events Manager](https://business.facebook.com/events_manager)
2. Selecione seu Pixel ou crie um novo
3. Copie o Pixel ID (15 dígitos)

**TikTok Pixel:**
1. Acesse [TikTok Events Manager](https://ads.tiktok.com/i18n/events_manager)
2. Crie um pixel ou selecione existente
3. Copie o Pixel ID

### 2. Layout (Já Configurado)

O `AnalyticsWrapper` já está incluído no `app/layout.tsx`:

```tsx
import { AnalyticsWrapper } from "@/components/analytics/AnalyticsWrapper"

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <AnalyticsWrapper>
          {/* Seu conteúdo aqui */}
        </AnalyticsWrapper>
      </body>
    </html>
  )
}
```

## 📈 Eventos Rastreados

### Eventos Automáticos

| Evento | Quando Dispara | Onde |
|--------|----------------|------|
| **PageView** | Mudança de rota | Todas as páginas |
| **ViewContent** | Visualização de produto | Página de produto |

### Eventos Manuais

| Evento | Quando Dispara | Onde |
|--------|----------------|------|
| **AddToCart** | Adicionar ao carrinho | ProductCard, ProductDetails |
| **InitiateCheckout** | Clicar em "Finalizar Compra" | CartDrawer |
| **Purchase** | Compra concluída | (A implementar no checkout) |

## 🛠️ Como Usar as Funções

### Rastrear Adição ao Carrinho

```tsx
import { trackAddToCart } from '@/lib/analytics'

const handleAddToCart = () => {
  // Adiciona ao carrinho
  addItem(product)
  
  // Rastreia no analytics
  trackAddToCart({
    id: product.id,
    name: product.name,
    price: product.price,
    category: product.category,
    quantity: 1,
  })
}
```

### Rastrear Visualização de Produto

```tsx
import { trackViewContent } from '@/lib/analytics'

useEffect(() => {
  trackViewContent({
    id: product.id,
    name: product.name,
    price: product.price,
    category: product.category,
  })
}, [product])
```

### Rastrear Início do Checkout

```tsx
import { trackInitiateCheckout } from '@/lib/analytics'

const handleCheckout = () => {
  trackInitiateCheckout(
    items.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      category: item.category,
      quantity: item.quantity,
    })),
    totalValue
  )
}
```

### Rastrear Compra Finalizada

```tsx
import { trackPurchase } from '@/lib/analytics'

const handlePurchaseComplete = (order) => {
  trackPurchase({
    transactionId: order.id,
    value: order.total,
    currency: 'BRL',
    items: order.items,
  })
}
```

### Evento Customizado

```tsx
import { trackCustomEvent } from '@/lib/analytics'

// Exemplo: rastrear newsletter signup
trackCustomEvent('Newsletter_Signup', {
  email: user.email,
  source: 'footer',
})
```

## 🍪 Sistema de Consentimento LGPD

### Como Funciona

1. **Primeira Visita**: Banner aparece automaticamente
2. **Aceitar**: Salva cookie e carrega pixels
3. **Recusar**: Não carrega pixels (sem tracking)
4. **Cookie**: Dura 365 dias

### Verificar Consentimento

```tsx
import { hasConsent, setConsent } from '@/lib/analytics'

// Verificar se usuário deu consentimento
if (hasConsent()) {
  // Usuário aceitou cookies
}

// Definir consentimento programaticamente
setConsent(true)  // Aceitar
setConsent(false) // Recusar
```

## 🔍 Testando o Sistema

### 1. Verificar Pixels Carregados

Abra o Console do navegador (F12) e verifique:

```
✅ Facebook Pixel initialized: 123456789012345
✅ TikTok Pixel initialized: ABCD1234EFGH5678
```

### 2. Verificar Eventos

Eventos aparecem no console:

```
📊 Analytics: PageView tracked /
📊 Analytics: ViewContent tracked Kit Potes Herméticos
📊 Analytics: AddToCart tracked Kit Potes Herméticos
📊 Analytics: InitiateCheckout tracked { items: 2, value: 469.8 }
```

### 3. Facebook Pixel Helper

Instale a extensão [Facebook Pixel Helper](https://chrome.google.com/webstore/detail/facebook-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc) para validar eventos.

### 4. TikTok Pixel Helper

Instale a extensão [TikTok Pixel Helper](https://chrome.google.com/webstore/detail/tiktok-pixel-helper/aelgobmabdmlfmiblddjfnjodalhidnn) para validar eventos.

## 🎨 Customização do Banner

### Estilo do Banner

Edite `components/analytics/CookieBanner.tsx`:

```tsx
// Alterar cor do botão
<Button className="bg-terracota hover:bg-terracota-dark">
  Aceitar Cookies
</Button>

// Alterar texto
<h3>Utilizamos Cookies</h3>
```

### Tempo de Exibição

```tsx
// Delay antes de mostrar (em ms)
setTimeout(() => setIsVisible(true), 1000) // 1 segundo
```

## 📊 Monitoramento de Conversões

### Facebook Ads

1. Acesse [Facebook Ads Manager](https://business.facebook.com/adsmanager)
2. Vá em "Eventos" → "Pixel"
3. Veja eventos em tempo real

### TikTok Ads

1. Acesse [TikTok Ads Manager](https://ads.tiktok.com)
2. Vá em "Ferramentas" → "Events Manager"
3. Veja eventos em tempo real

## 🚀 Próximos Passos

### Recomendações

- [ ] **Google Analytics 4**: Adicionar GA4 para análise completa
- [ ] **Google Tag Manager**: Centralizar todos os pixels
- [ ] **Hotjar/Microsoft Clarity**: Mapas de calor e gravações
- [ ] **Conversions API**: Server-side tracking (Facebook)
- [ ] **Enhanced E-commerce**: Eventos detalhados de e-commerce

### Adicionar Novo Pixel

1. Crie arquivo em `components/analytics/NomePixel.tsx`
2. Implemente lógica similar aos existentes
3. Adicione ao `AnalyticsWrapper.tsx`
4. Adicione variável de ambiente no `.env.example`

## ⚠️ Avisos Importantes

### LGPD Compliance

- ✅ Banner de consentimento implementado
- ✅ Opt-in antes de carregar pixels
- ✅ Cookie com duração de 1 ano
- ✅ Opção de recusar tracking
- ⚠️ Adicione Política de Privacidade completa
- ⚠️ Adicione link para gerenciar cookies

### Performance

- ✅ Scripts carregam com `strategy="afterInteractive"`
- ✅ Não bloqueiam renderização da página
- ✅ Lazy loading com Suspense

### Segurança

- ✅ IDs de pixel em variáveis de ambiente
- ✅ Verificação de consentimento antes de tracking
- ✅ Logs apenas em desenvolvimento (console.log)

## 📞 Suporte

Para dúvidas sobre implementação:
- Consulte a documentação oficial dos pixels
- Verifique logs do console
- Use as ferramentas de debug (Pixel Helpers)

---

**Desenvolvido com ❤️ para a Loja Habitti**
