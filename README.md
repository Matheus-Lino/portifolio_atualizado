# Portfolio - Matheus Lino

Portfólio profissional desenvolvido com foco em experiência visual, performance e apresentação de projetos reais.

## Demo

- Produção: https://matheus-lino-front-end-portfolio-ma-one.vercel.app
- Repositório: https://github.com/Matheus-Lino/portifolio_atualizado

## Visão Geral

O projeto apresenta:

- Seção Hero com identidade visual personalizada
- Sobre mim com palavras-chave destacadas
- Tecnologias separadas por Front-end e Back-end
- Projetos em formato de case (com foco em contexto, stack e entregas)
- Experiência organizada por empresa e projetos
- Formação e certificados com visualização de PDF em modal
- Contato com envio de e-mail via Supabase Edge Function + Resend

## Stack

### Front-end

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- shadcn/ui + Radix UI
- Lucide React

### Backend/Infra

- Supabase (cliente + Edge Functions)
- Resend (envio de e-mail do formulário)
- Vercel (deploy)

### Testes e Qualidade

- Vitest
- Testing Library
- ESLint

## Estrutura do Projeto

```txt
.
|- public/
|  |- certificates/
|- src/
|  |- components/
|  |- hooks/
|  |- integrations/supabase/
|  |- pages/
|- supabase/
|  |- functions/send-contact-email/
|- package.json
```

## Requisitos

- Node.js 18+ (recomendado 20+)
- npm (ou pnpm/yarn/bun)

## Como Rodar Localmente

```bash
# 1) Clonar o repositório
git clone https://github.com/Matheus-Lino/portifolio_atualizado.git

# 2) Entrar na pasta
cd portifolio_atualizado

# 3) Instalar dependências
npm install

# 4) Subir ambiente de desenvolvimento
npm run dev
```

Aplicação local padrão: http://localhost:5173

## Scripts Disponíveis

```bash
npm run dev         # inicia ambiente de desenvolvimento
npm run build       # build de produção
npm run preview     # preview do build local
npm run lint        # lint do projeto
npm run test        # roda testes (vitest run)
npm run test:watch  # roda testes em modo watch
```

## Variáveis de Ambiente

Crie um arquivo .env.local com:

```env
VITE_SUPABASE_URL=...
VITE_SUPABASE_PUBLISHABLE_KEY=...
```

### Edge Function de Contato

A função em supabase/functions/send-contact-email usa a variável:

```env
RESEND_API_KEY=...
```

Essa variável deve ser configurada no ambiente do Supabase, não no front-end.

## Deploy

### Vercel (CLI)

```bash
# produção
npx vercel --prod
```

### Deploy automático por Git

Conecte o repositório no projeto da Vercel para gerar deploy a cada push na branch principal.

## Boas Práticas Aplicadas

- Organização por componentes
- Responsividade mobile-first
- Animações com propósito (sem excesso)
- Sem versionar arquivos sensíveis (.env ignorado)
- Conteúdo alinhado ao perfil profissional júnior em evolução

## Autor

Matheus Lino

- LinkedIn: https://www.linkedin.com/in/matheuslinodev/
- GitHub: https://github.com/Matheus-Lino

## Licença

Uso pessoal e portfólio profissional.
