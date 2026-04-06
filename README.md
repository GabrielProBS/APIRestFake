# 📱 MyCrud — CRUD com API REST Fake

Aplicativo mobile desenvolvido com **React Native + Expo** que consome uma API REST fake (JSON Server) para realizar operações de **CRUD completo** de pessoas, com navegação entre telas e busca em tempo real.

---

## 🎥 Demonstração em Vídeo
  Link: https://youtube.com/shorts/iVYagIJuWHM?feature=share
---

## 🗂️ Estrutura do Projeto

```
MyCrud/
├── App.js                        # Configuração da navegação (React Navigation)
├── database.json                 # Banco de dados fake (JSON Server)
│
└── src/
    ├── screens/
    │   ├── HomeScreen.js         # Tela principal — lista e busca de pessoas
    │   └── AddEditScreen.js      # Tela de cadastro e edição de pessoa
    │
    ├── servers/
    │   ├── configApi.js          # URL base da API
    │   └── peopleCrud.js         # Funções de comunicação com a API (GET, POST, PUT, DELETE)
    │
    └── styles/
        └── styles.js             # Estilos globais do app
```

---

## ✅ Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| 📋 **Listar pessoas** | Exibe todas as pessoas cadastradas na API |
| ➕ **Adicionar pessoa** | Formulário para cadastrar nova pessoa |
| ✏️ **Editar pessoa** | Formulário preenchido com dados existentes para atualização |
| 🗑️ **Deletar pessoa** | Remove a pessoa da API e atualiza a lista automaticamente |
| 🔍 **Buscar pessoa** | Filtra a lista em tempo real por nome, sobrenome, email ou telefone |
| 🔀 **Navegação entre telas** | Navegação fluida entre HomeScreen e AddEditScreen via React Navigation |

---

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) **v20 ou superior** (LTS recomendado)
- [Expo Go](https://expo.dev/go) no celular (para testar no dispositivo físico)

> ⚠️ **Importante:** O Node.js v18 **não é compatível** com esta versão do Expo. Utilize v20+.

---

## 🚀 Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/GabrielProBS/APIRestFake.git
cd APIRestFake/MyCrud
```

### 2. Instale as dependências do projeto

```bash
npm install
```

### 3. Instale o React Navigation

```bash
npm install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
```

---

## ▶️ Execução

### Terminal 1 — Iniciar a API Fake (JSON Server)

Na raiz do projeto (onde está o `database.json`):

```bash
npx json-server database.json
```

A API ficará disponível em: `http://localhost:3000`

Endpoints disponíveis:
```
GET    /people         → lista todas as pessoas
POST   /people         → cria nova pessoa
PUT    /people/:id     → atualiza pessoa pelo ID
DELETE /people/:id     → deleta pessoa pelo ID
```

---

### Terminal 2 — Iniciar o Expo

```bash
npx expo start
```

---

## 🧩 Tecnologias Utilizadas

| Tecnologia | Finalidade |
|---|---|
| [React Native](https://reactnative.dev/) | Framework para apps mobile |
| [Expo](https://expo.dev/) | Ambiente de desenvolvimento |
| [React Navigation](https://reactnavigation.org/) | Navegação entre telas |
| [JSON Server](https://github.com/typicode/json-server) | API REST fake local |

---

## 👤 Estrutura de Dados — Pessoa

```json
{
  "id": 1,
  "firstName": "Gabriel",
  "lastName": "Rodrigues",
  "email": "gabrielrodrigues@email.com.br",
  "phone": "+55 12 3456-78901"
}
```

---

## 📌 Observações

- O JSON Server gera IDs automaticamente ao criar novos registros.
- A busca filtra simultaneamente por **firstName**, **lastName**, **email** e **phone**.
- Ao deletar ou salvar, a lista é **atualizada automaticamente** sem precisar recarregar o app.
