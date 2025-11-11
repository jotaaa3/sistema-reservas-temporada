#!/bin/bash

# Script de inicialização rápida do Sistema de Reservas por Temporada
# Execute este script para configurar e iniciar o sistema

echo "🏠 Sistema de Reservas por Temporada"
echo "=================================="
echo ""

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado. Por favor, instale o Node.js primeiro."
    echo "   Acesse: https://nodejs.org/"
    exit 1
fi

# Verificar se npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm não está instalado. Por favor, instale o npm primeiro."
    exit 1
fi

echo "✅ Node.js e npm encontrados"
echo ""

# Instalar dependências
echo "📦 Instalando dependências..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Erro ao instalar dependências"
    exit 1
fi

echo "✅ Dependências instaladas com sucesso"
echo ""

# Criar diretórios necessários
echo "📁 Criando diretórios necessários..."
mkdir -p database
mkdir -p uploads
mkdir -p public/css
mkdir -p public/js
mkdir -p public/images
mkdir -p views

echo "✅ Diretórios criados"
echo ""

# Inicializar banco de dados
echo "🗄️ Inicializando banco de dados..."
npm run init-db

if [ $? -ne 0 ]; then
    echo "❌ Erro ao inicializar banco de dados"
    exit 1
fi

echo "✅ Banco de dados inicializado"
echo ""

# Criar arquivo .env se não existir
if [ ! -f .env ]; then
    echo "⚙️ Criando arquivo de configuração..."
    cat > .env << EOF
# Servidor
PORT=3000
HOST=localhost
NODE_ENV=development

# Sessão
SESSION_SECRET=$(openssl rand -base64 32)

# Banco de Dados
DB_PATH=./database/reservas.db

# Configurações de Segurança
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW=900000
RATE_LIMIT_MAX=100

# Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
EOF
    echo "✅ Arquivo .env criado"
else
    echo "ℹ️ Arquivo .env já existe"
fi

echo ""
echo "🎉 Configuração concluída!"
echo ""
echo "📋 Próximos passos:"
echo "   1. Inicie o servidor: npm start"
echo "   2. Acesse: http://localhost:3000/admin"
echo "   3. Login: admin@reservas.com / admin123"
echo "   4. ⚠️ ALTERE AS CREDENCIAIS APÓS O PRIMEIRO LOGIN!"
echo ""
echo "🚀 Para iniciar o servidor agora, execute:"
echo "   npm start"
echo ""
echo "📚 Para mais informações, consulte o README.md"
