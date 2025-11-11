# 🚀 Guia de Início Rápido

## Instalação em 3 Passos

### 1️⃣ Instalar Dependências
```bash
npm install
```

### 2️⃣ Configurar Banco de Dados
```bash
npm run init-db
```

### 3️⃣ Iniciar Servidor
```bash
npm start
```

## Acesso ao Sistema

### 🔐 Login Administrativo
- **URL:** http://localhost:3000/admin
- **Email:** admin@reservas.com
- **Senha:** admin123

⚠️ **ALTERE AS CREDENCIAIS APÓS O PRIMEIRO LOGIN!**

### 👥 Links dos Hóspedes
- **Formato:** http://localhost:3000/r/[CODIGO]
- **Exemplo:** http://localhost:3000/r/ABC123

## Funcionalidades Principais

### 📊 Dashboard
- Estatísticas em tempo real
- Reservas recentes
- Ações rápidas

### 📅 Gerenciar Reservas
- Criar, editar, excluir reservas
- Filtros por data, status, hóspede
- Importação via Excel
- Paginação automática

### 🔗 Links Exclusivos
- Códigos únicos gerados automaticamente
- Páginas personalizadas para cada hóspede
- Informações completas da hospedagem

### 📱 Páginas dos Hóspedes
- Saudação personalizada
- Datas de check-in/check-out
- Senha da fechadura (000 + últimos 4 dígitos + #)
- Dados do Wi-Fi
- Link do Google Maps
- Vídeos do YouTube

### 📈 Calendário
- Visualização semanal
- Exportação iCal
- Estatísticas de ocupação

### ⚙️ Configurações
- Dados da propriedade
- Configurações do Wi-Fi
- Configurações da fechadura
- Links dos vídeos

## Exemplo de Uso

### 1. Criar uma Reserva
1. Acesse o painel administrativo
2. Clique em "Nova Reserva"
3. Preencha os dados do hóspede
4. Salve a reserva
5. O sistema gerará um código único (ex: ABC123)

### 2. Compartilhar com o Hóspede
- Envie o link: `http://localhost:3000/r/ABC123`
- O hóspede verá todas as informações da hospedagem
- Senha da fechadura será gerada automaticamente

### 3. Importar Reservas em Massa
1. Baixe a planilha modelo
2. Preencha com seus dados
3. Salve como Excel (.xlsx)
4. Importe no painel administrativo

## Configurações Importantes

### Personalizar Propriedade
1. Acesse "Configurações" no menu
2. Preencha os dados da sua propriedade
3. Configure Wi-Fi, fechadura e vídeos
4. Salve as alterações

### Segurança
- Altere a senha padrão do administrador
- Configure uma chave secreta forte
- Use HTTPS em produção

## Troubleshooting

### Problema: Erro ao iniciar
**Solução:** Verifique se a porta 3000 está livre
```bash
lsof -ti:3000 | xargs kill -9
```

### Problema: Banco de dados não encontrado
**Solução:** Execute a inicialização
```bash
npm run init-db
```

### Problema: Erro de permissão
**Solução:** Ajuste as permissões
```bash
chmod 664 ./database/reservas.db
```

## Próximos Passos

1. ✅ Configure os dados da sua propriedade
2. ✅ Altere as credenciais do administrador
3. ✅ Teste criando uma reserva
4. ✅ Compartilhe o link com um hóspede
5. ✅ Importe suas reservas existentes
6. ✅ Configure os vídeos e informações extras

## Suporte

- 📖 Consulte o README.md para documentação completa
- 🔧 Veja CONFIGURACAO.md para configurações avançadas
- 📊 Use exemplo-importacao-excel.md para importação
- 🏠 Acesse PLANILHA-MODELO.md para templates

---

**🎉 Sistema pronto para uso! Boa sorte com suas reservas!**
