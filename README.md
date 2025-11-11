# 🏠 Sistema de Reservas por Temporada

Sistema completo de automação de reservas para aluguel por temporada com painel administrativo, links exclusivos para hóspedes e funcionalidades avançadas.

## ✨ Funcionalidades

- ✅ **Painel Administrativo** - Interface completa para gerenciar reservas
- ✅ **Links Exclusivos** - Geração automática de links únicos para cada hóspede
- ✅ **Páginas Personalizadas** - Páginas customizadas com informações da hospedagem
- ✅ **Calendário Interativo** - Visualização semanal com exportação iCal
- ✅ **Importação Excel** - Importação em massa de reservas via planilha
- ✅ **Autenticação Segura** - Sistema de login com proteção de rotas
- ✅ **Interface Responsiva** - Otimizada para desktop e mobile
- ✅ **Senhas Automáticas** - Geração automática de senhas para fechadura
- ✅ **Integração Maps** - Links diretos para Google Maps
- ✅ **Vídeos YouTube** - Suporte a vídeos informativos

## 🚀 Instalação Rápida

### Opção 1: Script Automático (Recomendado)

**Linux/Mac:**
```bash
chmod +x setup.sh
./setup.sh
```

**Windows:**
```cmd
setup.bat
```

### Opção 2: Instalação Manual

1. **Instale as dependências:**
```bash
npm install
```

2. **Inicialize o banco de dados:**
```bash
npm run init-db
```

3. **Inicie o servidor:**
```bash
npm start
```

## ⚙️ Configuração

### Usuário Administrador Padrão
- **Email:** `admin@reservas.com`
- **Senha:** `admin123`

⚠️ **IMPORTANTE:** Altere essas credenciais após o primeiro login!

### Acesso ao Sistema
- **Painel Admin:** `http://localhost:3000/admin`
- **Links Hóspedes:** `http://localhost:3000/r/[CODIGO]`
- **Calendário:** `http://localhost:3000/calendar`

## 📁 Estrutura do Projeto

```
├── config/              # Configurações do sistema
│   └── config.js       # Configurações principais
├── controllers/         # Controladores da aplicação
├── middleware/         # Middlewares de segurança e auth
│   ├── auth.js         # Autenticação
│   └── security.js     # Segurança e validação
├── models/             # Modelos do banco de dados
│   ├── database.js     # Conexão SQLite
│   ├── Usuario.js      # Modelo de usuários
│   ├── Reserva.js      # Modelo de reservas
│   └── Configuracao.js # Modelo de configurações
├── routes/             # Definição das rotas
│   ├── auth.js         # Rotas de autenticação
│   ├── reservas.js     # Rotas de reservas
│   ├── hospedes.js     # Rotas de hóspedes
│   ├── admin.js        # Rotas administrativas
│   ├── calendar.js     # Rotas do calendário
│   └── config.js       # Rotas de configuração
├── public/             # Arquivos estáticos
│   ├── css/           # Estilos CSS
│   └── js/            # JavaScript do frontend
├── views/              # Templates HTML
│   ├── login.html     # Página de login
│   ├── admin.html     # Dashboard principal
│   ├── reservas.html  # Gerenciamento de reservas
│   ├── configuracoes.html # Configurações do sistema
│   └── estatisticas.html # Relatórios e estatísticas
├── scripts/           # Scripts utilitários
│   └── init-database.js # Inicialização do banco
├── database/          # Banco de dados SQLite
├── uploads/           # Arquivos enviados (Excel)
├── server.js          # Servidor principal
├── package.json       # Dependências do projeto
└── README.md          # Este arquivo
```

## 🔧 Funcionalidades Detalhadas

### 1. Painel Administrativo
- Dashboard com estatísticas em tempo real
- Gerenciamento completo de reservas (CRUD)
- Filtros avançados por data, status, hóspede
- Paginação e busca em tempo real

### 2. Links Exclusivos para Hóspedes
- Geração automática de códigos únicos (ex: ABC123)
- URLs personalizadas: `www.meudominio.com/r/ABC123`
- Páginas responsivas com informações completas

### 3. Páginas Personalizadas dos Hóspedes
- **Saudação personalizada** com nome do hóspede
- **Datas de check-in/check-out** formatadas
- **Senha da fechadura** gerada automaticamente (000 + últimos 4 dígitos + #)
- **Informações do Wi-Fi** (nome e senha)
- **Endereço completo** com link do Google Maps
- **Telefone da portaria** e regras de check-in
- **Links de vídeos** do YouTube (tour, instruções, comodidades)

### 4. Calendário e Exportação
- Visualização semanal das reservas
- Exportação em formato iCal para Google Calendar, Outlook, etc.
- Estatísticas de ocupação
- Filtros por período

### 5. Importação Excel
- Suporte a arquivos .xlsx e .xls
- Validação automática de dados
- Relatório de importação com sucessos e erros
- Planilha modelo disponível para download

## 🔒 Segurança

- **Autenticação:** Sistema de login com sessões seguras
- **Criptografia:** Senhas protegidas com bcrypt
- **Rate Limiting:** Proteção contra ataques de força bruta
- **Headers de Segurança:** Helmet.js para headers de segurança
- **Validação:** Sanitização de entrada de dados
- **Rotas Protegidas:** Acesso restrito ao painel administrativo
- **SEO:** Rotas de hóspedes não indexáveis pelo Google

## 📊 API Endpoints

### Autenticação
- `POST /api/auth/login` - Login do administrador
- `POST /api/auth/logout` - Logout
- `GET /api/auth/status` - Status da sessão
- `PUT /api/auth/change-password` - Alterar senha
- `PUT /api/auth/profile` - Atualizar perfil

### Reservas
- `GET /api/reservas` - Listar reservas (com filtros)
- `GET /api/reservas/:id` - Buscar reserva por ID
- `POST /api/reservas` - Criar nova reserva
- `PUT /api/reservas/:id` - Atualizar reserva
- `DELETE /api/reservas/:id` - Excluir reserva
- `POST /api/reservas/import` - Importar via Excel
- `GET /api/reservas/stats/overview` - Estatísticas

### Hóspedes
- `GET /api/hospedes/:codigo` - Dados do hóspede por código
- `GET /r/:codigo` - Página personalizada do hóspede

### Calendário
- `GET /api/calendar` - Reservas do calendário
- `GET /api/calendar/export/ical` - Exportar iCal
- `GET /api/calendar/period/:inicio/:fim` - Reservas por período
- `GET /api/calendar/stats` - Estatísticas do calendário

### Configurações
- `GET /api/config` - Todas as configurações
- `GET /api/config/category/:categoria` - Configurações por categoria
- `PUT /api/config/:chave` - Atualizar configuração
- `PUT /api/config/bulk` - Atualizar múltiplas configurações
- `POST /api/config/reset` - Resetar para padrão

## 📱 Responsividade

O sistema é totalmente responsivo e otimizado para:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (até 767px)

## 🔧 Configurações Avançadas

### Variáveis de Ambiente (.env)
```env
PORT=3000
HOST=localhost
NODE_ENV=development
SESSION_SECRET=sua-chave-secreta
DB_PATH=./database/reservas.db
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW=900000
RATE_LIMIT_MAX=100
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

### Personalização da Propriedade
Configure através do painel administrativo:
- Nome e endereço da propriedade
- Coordenadas para Google Maps
- Dados do Wi-Fi
- Configurações da fechadura
- Links dos vídeos do YouTube

## 📈 Monitoramento

- **Endpoint de Saúde:** `/health`
- **Logs:** Console com informações detalhadas
- **Estatísticas:** Dashboard com métricas em tempo real

## 🛠️ Desenvolvimento

### Scripts Disponíveis
```bash
npm start          # Iniciar servidor
npm run dev        # Desenvolvimento com auto-reload
npm run init-db    # Inicializar banco de dados
```

### Estrutura de Dados

#### Tabela: usuarios
- `id` - ID único
- `email` - Email do usuário
- `senha` - Senha criptografada
- `nome` - Nome do usuário
- `criado_em` - Data de criação
- `atualizado_em` - Data de atualização

#### Tabela: reservas
- `id` - ID único
- `codigo` - Código único da reserva
- `nome_hospede` - Nome do hóspede
- `email_hospede` - Email do hóspede
- `telefone_hospede` - Telefone do hóspede
- `check_in` - Data de check-in
- `check_out` - Data de check-out
- `valor_total` - Valor da reserva
- `status` - Status da reserva
- `observacoes` - Observações
- `criado_em` - Data de criação
- `atualizado_em` - Data de atualização

#### Tabela: configuracoes
- `id` - ID único
- `chave` - Chave da configuração
- `valor` - Valor da configuração
- `descricao` - Descrição
- `criado_em` - Data de criação
- `atualizado_em` - Data de atualização

## 📋 Checklist de Implementação

- ✅ Estrutura de pastas e arquivos
- ✅ Banco de dados SQLite com tabelas
- ✅ Backend Node.js com Express
- ✅ Sistema de autenticação
- ✅ Painel administrativo
- ✅ Geração de links exclusivos
- ✅ Páginas personalizadas para hóspedes
- ✅ Calendário com exportação iCal
- ✅ Importação de reservas via Excel
- ✅ Interface responsiva
- ✅ Documentação completa
- ✅ Scripts de instalação
- ✅ Configurações de segurança

## 🆘 Suporte e Troubleshooting

### Problemas Comuns

1. **Erro de permissão no banco:**
   ```bash
   chmod 664 ./database/reservas.db
   ```

2. **Porta já em uso:**
   ```bash
   lsof -ti:3000 | xargs kill -9
   ```

3. **Dependências não instaladas:**
   ```bash
   npm install
   ```

### Logs de Debug
```bash
DEBUG=* npm start
```

## 📄 Licença

MIT License - Veja o arquivo LICENSE para detalhes.

## 🤝 Contribuição

Contribuições são bem-vindas! Por favor:
1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📞 Contato

Para dúvidas ou suporte, consulte a documentação técnica nos comentários do código ou abra uma issue no repositório.

---

**Desenvolvido com ❤️ para facilitar o gerenciamento de reservas por temporada**
