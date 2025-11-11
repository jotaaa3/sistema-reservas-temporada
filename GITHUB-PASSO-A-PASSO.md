# 📚 Guia Passo a Passo: Como Subir Projeto no GitHub (Para Iniciantes)

## 🎯 Objetivo
Vamos colocar seu projeto no GitHub de forma simples e direta.

---

## 📋 PASSO 1: Instalar o Git (se ainda não tiver)

### Como saber se já tem Git instalado?
1. Abra o **CMD** (Prompt de Comando)
2. Digite: `git --version`
3. Se aparecer algo como `git version 2.x.x`, você já tem! Pule para o Passo 2.
4. Se aparecer erro, precisa instalar.

### Instalar Git:
1. Acesse: https://git-scm.com/download/win
2. Baixe o instalador
3. Execute o arquivo baixado
4. Clique em "Next" em todas as telas (deixe tudo padrão)
5. Quando terminar, feche e abra o CMD novamente
6. Teste: `git --version` (deve aparecer a versão)

---

## 📋 PASSO 2: Criar Conta no GitHub

1. Acesse: https://github.com
2. Clique em **"Sign up"** (canto superior direito)
3. Preencha:
   - **Username:** escolha um nome (ex: seu-nome-dev)
   - **Email:** seu email
   - **Password:** uma senha forte
4. Clique em **"Create account"**
5. Confirme seu email (verifique a caixa de entrada)

---

## 📋 PASSO 3: Criar Repositório no GitHub

1. **Faça login** no GitHub
2. No canto superior direito, clique no **"+"** → **"New repository"**
3. Preencha:
   - **Repository name:** `sistema-reservas-temporada`
   - **Description:** `Sistema completo de automação de reservas para aluguel por temporada`
   - **Public** (marque esta opção - deixa público para portfolio)
   - **NÃO marque** "Add a README file" (já temos um)
   - **NÃO marque** "Add .gitignore" (já temos um)
   - **NÃO marque** "Choose a license"
4. Clique em **"Create repository"** (botão verde)

**IMPORTANTE:** Anote a URL que aparece! Será algo como:
`https://github.com/SEU_USUARIO/sistema-reservas-temporada.git`

---

## 📋 PASSO 4: Preparar o Projeto no Seu Computador

### 4.1 Abrir o Terminal na Pasta do Projeto

1. Abra o **CMD** (Prompt de Comando)
2. Digite:
```cmd
cd C:\Users\escri\Downloads\teste
```
3. Pressione Enter
4. Você deve estar na pasta do projeto

### 4.2 Verificar se está na pasta certa

Digite:
```cmd
dir
```

Você deve ver arquivos como: `package.json`, `README.md`, `server.js`, etc.

---

## 📋 PASSO 5: Inicializar o Git no Projeto

**Execute estes comandos UM POR VEZ, na ordem:**

### 5.1 Inicializar Git
```cmd
git init
```
**O que faz:** Cria uma pasta `.git` no seu projeto (não precisa ver, é automático)

### 5.2 Adicionar todos os arquivos
```cmd
git add .
```
**O que faz:** Prepara todos os arquivos para serem enviados

### 5.3 Fazer o primeiro "commit" (salvamento)
```cmd
git commit -m "Sistema completo de Reservas por Temporada"
```
**O que faz:** Salva uma "foto" do seu projeto neste momento

**Se aparecer erro sobre nome/email:**
Execute estes comandos primeiro (substitua com SEUS dados):
```cmd
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
```
Depois repita o `git commit`.

---

## 📋 PASSO 6: Conectar com o GitHub

### 6.1 Adicionar o repositório remoto

**SUBSTITUA `SEU_USUARIO` pelo seu username do GitHub!**

Exemplo: Se seu username é `joaosilva`, o comando fica:
```cmd
git remote add origin https://github.com/joaosilva/sistema-reservas-temporada.git
```

**Como saber seu username?**
- É o nome que aparece na URL quando você cria o repositório
- Ou vá em: https://github.com/settings/profile

### 6.2 Renomear branch para "main"
```cmd
git branch -M main
```

---

## 📋 PASSO 7: Enviar para o GitHub

### 7.1 Primeiro, criar um Token de Acesso

O GitHub não aceita mais senha, precisa de um token:

1. No GitHub, clique na sua **foto de perfil** (canto superior direito)
2. Clique em **"Settings"**
3. No menu esquerdo, clique em **"Developer settings"** (no final)
4. Clique em **"Personal access tokens"** → **"Tokens (classic)"**
5. Clique em **"Generate new token"** → **"Generate new token (classic)"**
6. Preencha:
   - **Note:** `Meu token para projetos`
   - **Expiration:** `90 days` (ou `No expiration`)
   - **Selecione:** `repo` (marque esta opção)
7. Clique em **"Generate token"** (verde, no final)
8. **COPIE O TOKEN** que aparece (você só verá uma vez!)
   - Exemplo: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`
   - **GUARDE EM SEGREDO!** Não compartilhe com ninguém.

### 7.2 Enviar o código

Execute:
```cmd
git push -u origin main
```

**Quando pedir:**
- **Username:** seu username do GitHub
- **Password:** **COLE O TOKEN** (não a senha!)

**Se der certo, você verá:**
```
Enumerating objects: XX, done.
Writing objects: 100% (XX/XX), done.
To https://github.com/SEU_USUARIO/sistema-reservas-temporada.git
 * [new branch]      main -> main
```

---

## ✅ PASSO 8: Verificar se Funcionou

1. Acesse seu repositório no GitHub:
   `https://github.com/SEU_USUARIO/sistema-reservas-temporada`
2. Você deve ver todos os arquivos do seu projeto!
3. ✅ **Sucesso!**

---

## 🔄 Para Atualizar o Projeto no Futuro

Quando fizer mudanças no código, execute:

```cmd
cd C:\Users\escri\Downloads\teste
git add .
git commit -m "Descrição da mudança"
git push
```

**Exemplo:**
```cmd
git commit -m "Adicionei nova funcionalidade de exportação"
git push
```

---

## ❌ Problemas Comuns e Soluções

### Erro: "fatal: not a git repository"
**Solução:** Execute `git init` primeiro

### Erro: "remote origin already exists"
**Solução:** Execute:
```cmd
git remote remove origin
git remote add origin https://github.com/SEU_USUARIO/sistema-reservas-temporada.git
```

### Erro: "authentication failed"
**Solução:** 
- Use o **TOKEN**, não a senha
- Verifique se o token tem permissão `repo`
- Gere um novo token se necessário

### Erro: "Please tell me who you are"
**Solução:** Execute:
```cmd
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
```

### Erro: "failed to push some refs"
**Solução:** Execute:
```cmd
git pull origin main --allow-unrelated-histories
git push -u origin main
```

---

## 📝 Resumo dos Comandos (Copie e Cole)

```cmd
# 1. Ir para a pasta do projeto
cd C:\Users\escri\Downloads\teste

# 2. Inicializar Git
git init

# 3. Configurar nome e email (só na primeira vez)
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"

# 4. Adicionar arquivos
git add .

# 5. Fazer commit
git commit -m "Sistema completo de Reservas por Temporada"

# 6. Adicionar repositório remoto (SUBSTITUA SEU_USUARIO)
git remote add origin https://github.com/SEU_USUARIO/sistema-reservas-temporada.git

# 7. Renomear branch
git branch -M main

# 8. Enviar para GitHub (use o TOKEN quando pedir senha)
git push -u origin main
```

---

## 🎯 Checklist Final

Antes de enviar, verifique:
- [ ] Git está instalado (`git --version` funciona)
- [ ] Você tem conta no GitHub
- [ ] Criou o repositório no GitHub
- [ ] Anotou a URL do repositório
- [ ] Criou um Personal Access Token
- [ ] Está na pasta correta do projeto
- [ ] Todos os comandos foram executados na ordem

---

## 💡 Dica Extra

**Para facilitar no futuro, você pode usar o GitHub Desktop:**
1. Baixe: https://desktop.github.com/
2. É uma interface visual (sem comandos)
3. Mais fácil para iniciantes

---

**Pronto! Agora seu projeto está no GitHub! 🎉**

Se tiver qualquer dúvida ou erro, me avise que eu ajudo!
