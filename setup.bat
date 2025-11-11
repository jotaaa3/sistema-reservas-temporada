@echo off
REM Script de inicialização rápida do Sistema de Reservas por Temporada
REM Execute este script para configurar e iniciar o sistema

echo 🏠 Sistema de Reservas por Temporada
echo ==================================
echo.

REM Verificar se Node.js está instalado
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js não está instalado. Por favor, instale o Node.js primeiro.
    echo    Acesse: https://nodejs.org/
    pause
    exit /b 1
)

REM Verificar se npm está instalado
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm não está instalado. Por favor, instale o npm primeiro.
    pause
    exit /b 1
)

echo ✅ Node.js e npm encontrados
echo.

REM Instalar dependências
echo 📦 Instalando dependências...
npm install

if %errorlevel% neq 0 (
    echo ❌ Erro ao instalar dependências
    pause
    exit /b 1
)

echo ✅ Dependências instaladas com sucesso
echo.

REM Criar diretórios necessários
echo 📁 Criando diretórios necessários...
if not exist "database" mkdir database
if not exist "uploads" mkdir uploads
if not exist "public\css" mkdir public\css
if not exist "public\js" mkdir public\js
if not exist "public\images" mkdir public\images
if not exist "views" mkdir views

echo ✅ Diretórios criados
echo.

REM Inicializar banco de dados
echo 🗄️ Inicializando banco de dados...
npm run init-db

if %errorlevel% neq 0 (
    echo ❌ Erro ao inicializar banco de dados
    pause
    exit /b 1
)

echo ✅ Banco de dados inicializado
echo.

REM Criar arquivo .env se não existir
if not exist ".env" (
    echo ⚙️ Criando arquivo de configuração...
    (
        echo # Servidor
        echo PORT=3000
        echo HOST=localhost
        echo NODE_ENV=development
        echo.
        echo # Sessão
        echo SESSION_SECRET=chave-secreta-desenvolvimento-alterar-em-producao
        echo.
        echo # Banco de Dados
        echo DB_PATH=./database/reservas.db
        echo.
        echo # Configurações de Segurança
        echo BCRYPT_ROUNDS=12
        echo RATE_LIMIT_WINDOW=900000
        echo RATE_LIMIT_MAX=100
        echo.
        echo # Upload
        echo MAX_FILE_SIZE=5242880
        echo UPLOAD_PATH=./uploads
    ) > .env
    echo ✅ Arquivo .env criado
) else (
    echo ℹ️ Arquivo .env já existe
)

echo.
echo 🎉 Configuração concluída!
echo.
echo 📋 Próximos passos:
echo    1. Inicie o servidor: npm start
echo    2. Acesse: http://localhost:3000/admin
echo    3. Login: admin@reservas.com / admin123
echo    4. ⚠️ ALTERE AS CREDENCIAIS APÓS O PRIMEIRO LOGIN!
echo.
echo 🚀 Para iniciar o servidor agora, execute:
echo    npm start
echo.
echo 📚 Para mais informações, consulte o README.md
echo.
pause
