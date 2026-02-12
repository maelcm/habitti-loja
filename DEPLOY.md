# 🚀 Deploy na Vercel - habitti.com.br

Guia para colocar a loja Habitti no ar com domínio próprio.

---

## Por que Vercel?

- **Feito para Next.js** — mesma equipe que criou o framework
- **Deploy automático** — cada push no GitHub atualiza o site
- **SSL gratuito** — HTTPS automático
- **CDN global** — site rápido no Brasil (região gru1)
- **Plano gratuito** — suficiente para começar

---

## Passo a passo

### 1. Colocar o código no GitHub

Se ainda não fez:

```bash
cd "c:\Users\Info\LOJA DROP"
git init
git add .
git commit -m "Loja Habitti - deploy inicial"
```

Depois crie um repositório em [github.com/new](https://github.com/new) (ex: `habitti-loja`) e:

```bash
git remote add origin https://github.com/SEU_USUARIO/habitti-loja.git
git branch -M main
git push -u origin main
```

---

### 2. Conectar na Vercel

1. Acesse **[vercel.com](https://vercel.com)** e faça login (pode usar conta do GitHub)
2. Clique em **"Add New..."** → **"Project"**
3. Selecione o repositório **habitti-loja** (ou o nome que você usou)
4. Clique em **"Import"**

---

### 3. Variáveis de ambiente

Na tela de configuração, em **Environment Variables**, adicione (opcional, mas recomendado):

| Nome | Valor | Onde usar |
|------|-------|-----------|
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Seu Client ID do Google | Login com Google |
| `NEXT_PUBLIC_FACEBOOK_PIXEL_ID` | Seu Pixel ID | Facebook Ads |
| `NEXT_PUBLIC_TIKTOK_PIXEL_ID` | Seu Pixel ID | TikTok Ads |
| `NEXT_PUBLIC_MELHOR_ENVIO_TOKEN` | Token Melhor Envio | Cálculo de frete |

Copie os valores do seu `.env.local` e cole na Vercel.

---

### 4. Deploy

1. Clique em **"Deploy"**
2. Aguarde alguns minutos
3. A Vercel vai gerar uma URL como `habitti-loja.vercel.app`

---

### 5. Domínio habitti.com.br

1. No painel do projeto na Vercel, vá em **Settings** → **Domains**
2. Clique em **Add**
3. Digite: **habitti.com.br**
4. A Vercel vai mostrar os registros DNS necessários

#### Configurar no Registro.br (ou onde comprou o domínio)

Acesse o painel do seu domínio e adicione:

| Tipo | Nome | Valor |
|------|------|-------|
| **A** | @ | `76.76.21.21` |
| **CNAME** | www | `cname.vercel-dns.com` |

Ou use os **Nameservers da Vercel** (se disponível) para gerenciar tudo por lá.

---

### 6. Google OAuth (Login com Google)

No [Google Cloud Console](https://console.cloud.google.com/apis/credentials):

1. Abra suas credenciais OAuth
2. Em **"Origens JavaScript autorizadas"**, adicione:
   - `https://habitti.com.br`
   - `https://www.habitti.com.br`
   - `https://seu-projeto.vercel.app` (URL temporária da Vercel)

---

## Pronto!

O site estará em **https://habitti.com.br** com HTTPS ativo.

---

## Deploy automático

Cada vez que você fizer `git push` no repositório, a Vercel fará um novo deploy automaticamente.
