# Configurações de Ambiente

## Variáveis de Ambiente (.env)

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
# Servidor
PORT=3000
HOST=localhost
NODE_ENV=development

# Sessão
SESSION_SECRET=sua-chave-secreta-super-segura-aqui

# Banco de Dados
DB_PATH=./database/reservas.db

# Configurações de Segurança
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW=900000
RATE_LIMIT_MAX=100

# Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

## Configurações de Produção

Para produção, altere as seguintes configurações:

```env
NODE_ENV=production
PORT=80
HOST=0.0.0.0
SESSION_SECRET=chave-super-secreta-de-producao
```

## Configurações do Sistema

As configurações da propriedade podem ser alteradas através do painel administrativo em `/admin/configuracoes` ou diretamente no banco de dados na tabela `configuracoes`.

### Configurações Disponíveis:

#### Propriedade:
- `propriedade_nome`: Nome da propriedade
- `propriedade_endereco`: Endereço completo
- `propriedade_cidade`: Cidade
- `propriedade_estado`: Estado
- `propriedade_cep`: CEP
- `propriedade_telefone`: Telefone de contato
- `propriedade_email`: Email de contato
- `propriedade_lat`: Latitude para Google Maps
- `propriedade_lng`: Longitude para Google Maps

#### Wi-Fi:
- `wifi_nome`: Nome da rede Wi-Fi
- `wifi_senha`: Senha do Wi-Fi

#### Fechadura:
- `fechadura_prefixo`: Prefixo da senha (ex: 000)
- `fechadura_sufixo`: Sufixo da senha (ex: #)

#### Vídeos:
- `video_tour`: Link do vídeo tour
- `video_instrucoes`: Link das instruções
- `video_comodidades`: Link das comodidades

## Segurança

### Usuário Administrador Padrão:
- **Email**: admin@reservas.com
- **Senha**: admin123

⚠️ **IMPORTANTE**: Altere essas credenciais imediatamente após o primeiro login!

### Headers de Segurança:
O sistema inclui headers de segurança automáticos:
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Content Security Policy configurado

### Rate Limiting:
- Login: 5 tentativas por 15 minutos
- API: 100 requests por 15 minutos
- Geral: 100 requests por 15 minutos

## Backup do Banco de Dados

Para fazer backup do banco SQLite:

```bash
# Copiar arquivo do banco
cp ./database/reservas.db ./backup/reservas-$(date +%Y%m%d-%H%M%S).db

# Ou usar SQLite para exportar
sqlite3 ./database/reservas.db ".backup ./backup/reservas-backup.db"
```

## Logs

Os logs do sistema são exibidos no console. Para produção, configure um sistema de logging adequado.

## Monitoramento

O sistema inclui um endpoint de saúde em `/health` que retorna:
- Status do servidor
- Timestamp
- Uptime

## Troubleshooting

### Problemas Comuns:

1. **Erro de permissão no banco de dados**:
   ```bash
   chmod 664 ./database/reservas.db
   chmod 755 ./database/
   ```

2. **Erro de upload de arquivos**:
   ```bash
   chmod 755 ./uploads/
   ```

3. **Porta já em uso**:
   ```bash
   # Alterar porta no .env ou matar processo
   lsof -ti:3000 | xargs kill -9
   ```

4. **Dependências não instaladas**:
   ```bash
   npm install
   ```

### Logs de Debug:

Para habilitar logs detalhados, adicione ao `.env`:
```env
DEBUG=*
```
