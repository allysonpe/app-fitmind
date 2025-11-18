# 💪 Fitness Tracker App

Aplicativo completo de acompanhamento de treinos com animações 3D dos exercícios e destaque dos músculos trabalhados.

## 🚀 Deploy

### Vercel (Recomendado)

1. **Conecte seu repositório GitHub:**
   - Acesse [vercel.com](https://vercel.com)
   - Clique em "New Project"
   - Importe seu repositório do GitHub

2. **Configure as variáveis de ambiente:**
   - No painel da Vercel, vá em "Settings" > "Environment Variables"
   - Adicione as seguintes variáveis:
     - `NEXT_PUBLIC_SUPABASE_URL`: Sua URL do Supabase
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Sua chave anon do Supabase

3. **Deploy automático:**
   - A Vercel fará o deploy automaticamente a cada push no GitHub

### Supabase Setup

1. **Crie um projeto no Supabase:**
   - Acesse [supabase.com](https://supabase.com)
   - Crie um novo projeto

2. **Execute as migrations SQL:**
   - No painel do Supabase, vá em "SQL Editor"
   - Execute os scripts SQL necessários para criar as tabelas

3. **Configure as políticas RLS:**
   - Ative Row Level Security nas tabelas
   - Configure as políticas de acesso conforme necessário

## 🛠️ Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env.local
# Edite .env.local com suas credenciais

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Rodar produção localmente
npm start
```

## 📦 Tecnologias

- **Next.js 15** - Framework React
- **React 19** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS v4** - Estilização
- **Supabase** - Backend e autenticação
- **Lucide React** - Ícones
- **Shadcn/ui** - Componentes UI

## 🎨 Funcionalidades

- ✅ Autenticação completa com Supabase
- ✅ Dashboard personalizado
- ✅ Criação e gerenciamento de treinos
- ✅ Animações 3D dos exercícios
- ✅ Destaque visual dos músculos trabalhados
- ✅ Timer de treino
- ✅ Histórico de treinos
- ✅ Design responsivo (mobile-first)

## 📝 Licença

MIT
