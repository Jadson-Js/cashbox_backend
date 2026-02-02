# 💸 CashBox Backend

<div align="center">

**API RESTful robusta para gestão financeira pessoal**

[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express-5.1-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-6.6-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)

</div>

---

## 🎬 Demonstração

<p align="center">
  <img src="public/presentation.gif" alt="Demonstração do Urbanify Dashboard" width="100%" />
</p>

---


## 🏗️ Arquitetura & Design Patterns

Este projeto foi desenvolvido seguindo os princípios de **Clean Architecture** e **SOLID**, garantindo código escalável, testável e de fácil manutenção.

### 📁 Estrutura de Módulos

```
src/
├── modules/
│   ├── user/           # Gestão de usuários e autenticação
│   ├── transaction/    # CRUD de transações financeiras
│   └── category/       # Gestão de categorias
│
├── shared/
│   ├── middlewares/    # Auth JWT, Error Handler, Validação Zod
│   ├── config/         # Configurações centralizadas
│   ├── prisma/         # Cliente do banco de dados
│   └── utils/          # Utilitários compartilhados
```

### 🎯 Cada Módulo Contém

```
module/
├── controllers/    → Camada de apresentação (HTTP)
├── services/       → Regras de negócio
├── repositories/   → Acesso a dados (abstração)
├── dtos/           → Data Transfer Objects
├── models/         → Entidades do domínio
├── factories/      → Injeção de dependências
├── routes/         → Definição de endpoints
└── __test__/       → Testes unitários
```

---

## ✨ Principais Features

### 🔐 Autenticação Segura
- **JWT Access & Refresh Tokens** com rotação automática
- **Bcrypt** para hash de senhas (salt rounds configuráveis)
- Middleware de autenticação robusto

### 📊 Gestão Financeira
- CRUD completo de transações (receitas/despesas)
- Categorização com ícones e cores personalizáveis
- Filtros por período, tipo e categoria

### 🛡️ Validação & Segurança
- **Zod** para validação de schemas em tempo de execução
- Error Handler centralizado com respostas padronizadas
- Type-safe de ponta a ponta

### 🧪 Qualidade de Código
- **Jest** para testes unitários
- **ESLint + Prettier** para padronização
- 100% TypeScript com strict mode

---

## 🔧 Tech Stack

| Tecnologia | Uso |
|------------|-----|
| **Express 5** | Framework HTTP de última geração |
| **Prisma ORM** | Type-safe database client |
| **ts-results** | Functional error handling (Result/Option) |
| **Zod** | Schema validation |
| **JWT** | Autenticação stateless |
| **Bcrypt** | Hashing de senhas |

---

## 🚀 Quick Start

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env

# Rodar migrations
npm run prisma:migrate

# Iniciar servidor de desenvolvimento
npm start
```

---

## 📡 API Endpoints

### Autenticação
```
POST /users/signup    → Criar conta
POST /users/login     → Autenticar
```

### Transações (🔒 Autenticado)
```
GET    /transactions         → Listar transações
POST   /transactions         → Criar transação
PUT    /transactions/:id     → Atualizar transação
DELETE /transactions/:id     → Remover transação
```

### Categorias (🔒 Autenticado)
```
GET    /categories          → Listar categorias
POST   /categories          → Criar categoria
DELETE /categories/:id      → Remover categoria
```

---

## 🏛️ Princípios SOLID Aplicados

| Princípio | Aplicação |
|-----------|-----------|
| **S**ingle Responsibility | Cada service tem uma única função (`SignupUserService`, `LoginUserService`) |
| **O**pen/Closed | Services extensíveis via interfaces de repository |
| **L**iskov Substitution | Repositories implementam contratos abstratos |
| **I**nterface Segregation | DTOs específicos por operação |
| **D**ependency Inversion | Services dependem de abstrações (injetadas via factories) |

---

## 📦 Scripts Disponíveis

```bash
npm start           # Servidor dev com hot-reload
npm run build       # Compilar para produção
npm test            # Executar testes
npm run lint:fix    # Corrigir lint automaticamente
npm run prisma:studio  # Interface visual do banco
```

---

<div align="center">

**Desenvolvido com ❤️ e TypeScript**

</div>
