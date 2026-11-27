#!/bin/bash
# Deployment script for apimongodb to Vercel

echo "📦 Iniciando deployment do apimongodb para Vercel..."

# 1. Verificar se Vercel CLI está instalado
if ! command -v vercel &> /dev/null; then
    echo "Instalando Vercel CLI..."
    npm install -g vercel
fi

# 2. Build do projeto (se necessário)
echo "🔨 Verificando dependências..."
npm install

# 3. Login na Vercel (se não estiver logado)
echo "🔐 Fazendo login na Vercel..."
vercel login

# 4. Deploy em ambiente de produção
echo "🚀 Fazendo deploy para produção..."
vercel --prod

echo "✅ Deployment concluído!"
echo "📋 Lembre-se de adicionar as variáveis de ambiente no painel da Vercel:"
echo "   - GOOGLE_CLIENT_ID"
echo "   - GOOGLE_CLIENT_SECRET"
echo "   - SESSION_SECRET"
echo "   - MONGO_URL"
echo "   - APP_URL"