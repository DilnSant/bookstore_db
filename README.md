# BookStore Manager CLI

Sistema de linha de comando (CLI) desenvolvido em **Node.js**, **TypeScript** e **PostgreSQL** para gerenciamento completo de uma livraria/biblioteca, seguindo arquitetura em camadas e boas práticas de tipagem estática e persistência relacional.

## Objetivo

Fornecer uma aplicação robusta de terminal capaz de gerenciar o acervo de livros, cadastro de autores, cadastro de clientes, controle de empréstimos e devoluções com integridade referencial e geração de relatórios gerenciais diretamente a partir do banco de dados PostgreSQL.

## Tecnologias Utilizadas

- **Node.js** (v18+ / v22+)
- **TypeScript** (modo `strict`)
- **PostgreSQL**
- **pg** (`node-postgres` com `Pool` de conexões e queries parametrizadas)
- **dotenv** (carregamento de variáveis de ambiente)
- **tsx** (execução em desenvolvimento)

## Requisitos para Execução

- Node.js 18 ou superior
- npm 9 ou superior
- PostgreSQL 14 ou superior em execução

## Configuração do Banco de Dados

1. Crie um banco de dados no PostgreSQL (por exemplo, `bookstore_db`):

```sql
CREATE DATABASE bookstore_db;
```

2. Execute o script de criação das tabelas localizado em `src/database/schema.sql`:

```bash
psql -U postgres -d bookstore_db -f src/database/schema.sql
```

3. Crie um arquivo `.env` na raiz do projeto a partir do `.env.example` e preencha com suas credenciais locais:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha_aqui
DB_NAME=bookstore_db
```

## Instalação

```bash
npm install
```

## Execução

- **Modo desenvolvimento** (executa diretamente via `tsx`):

```bash
npm run dev
```

- **Compilação (Build)** para JavaScript em `dist/`:

```bash
npm run build
```

- **Modo produção** (executa o código compilado):

```bash
npm start
```

## Arquitetura do Projeto

O projeto segue uma **arquitetura em camadas** com separação clara de responsabilidades:

- **Menus (`src/menus/`)**: Interface de navegação no terminal (menu principal e submenus).
- **Controllers (`src/controllers/`)**: Orquestram a entrada de dados do usuário, acionam os serviços e tratam exceções com `try/catch` sem encerrar a aplicação.
- **Services (`src/services/`)**: Concentram as regras de negócio, validações e bloqueios (como impedir exclusão de autor com livros vinculados, bloquear e-mail duplicado e validar disponibilidade no empréstimo).
- **Repositories (`src/repositories/`)**: Responsáveis exclusivamente pela comunicação com o PostgreSQL via `Pool`, queries parametrizadas (`$1`, `$2`, ...), transações (`BEGIN`/`COMMIT`/`ROLLBACK`) e consultas relacionais (`INNER JOIN`, `LEFT JOIN`, `GROUP BY`, `ORDER BY`, `LIMIT`).
- **Models (`src/models/`)**: Interfaces e classes tipadas (`Autor`, `Livro`, `Cliente`, `Emprestimo`) com modificadores de acesso e construtores.
- **Database (`src/database/`)**: Definição do schema SQL (`schema.sql`) e configuração do `Pool` (`connection.ts`).
- **Utils (`src/utils/`)**: Funções reutilizáveis de validação (`.trim()`, inteiros positivos, e-mail) e leitura/exibição no terminal.

## Funcionalidades Implementadas

- **Autores**: Cadastro, listagem, consulta por ID, atualização e exclusão (bloqueada caso haja livros vinculados).
- **Livros**: Cadastro vinculado a autor existente, listagem com nome do autor, consulta por ID, atualização com validação de estoque emprestado e exclusão segura.
- **Clientes**: Cadastro com bloqueio de e-mail duplicado, listagem, consulta por ID, atualização e exclusão segura.
- **Empréstimos**: Registro de empréstimo com baixa automática na disponibilidade (em transação), listagem geral e de ativos exibindo livro, cliente e datas, registro de devolução com reposição de estoque e exclusão de registros já devolvidos.
- **Relatórios**:
  1. Livros disponíveis para empréstimo
  2. Livros atualmente emprestados
  3. Quantidade de livros cadastrados por autor
  4. Quantidade de empréstimos por livro (Top 10)
  5. Clientes com empréstimos ativos

## Estrutura de Pastas

```text
bookstore-manager-cli/
├── .env.example
├── .gitignore
├── package.json
├── README.md
├── tsconfig.json
└── src/
    ├── main.ts
    ├── controllers/
    │   ├── AutorController.ts
    │   ├── ClienteController.ts
    │   ├── EmprestimoController.ts
    │   ├── LivroController.ts
    │   └── RelatorioController.ts
    ├── database/
    │   ├── connection.ts
    │   └── schema.sql
    ├── menus/
    │   ├── autorMenu.ts
    │   ├── clienteMenu.ts
    │   ├── emprestimoMenu.ts
    │   ├── livroMenu.ts
    │   ├── mainMenu.ts
    │   ├── menuHelper.ts
    │   └── relatorioMenu.ts
    ├── models/
    │   ├── Autor.ts
    │   ├── Cliente.ts
    │   ├── Emprestimo.ts
    │   └── Livro.ts
    ├── repositories/
    │   ├── AutorRepository.ts
    │   ├── ClienteRepository.ts
    │   ├── EmprestimoRepository.ts
    │   ├── LivroRepository.ts
    │   └── RelatorioRepository.ts
    ├── services/
    │   ├── AutorService.ts
    │   ├── ClienteService.ts
    │   ├── EmprestimoService.ts
    │   ├── LivroService.ts
    │   └── RelatorioService.ts
    └── utils/
        ├── input.ts
        └── validators.ts
```

## Exemplos de Utilização

Ao iniciar a aplicação com `npm run dev`:

```text
Conectando ao banco de dados PostgreSQL...
Conexão estabelecida com sucesso!

=== BookStore Manager CLI - Menu Principal ===
1 - Autores
2 - Livros
3 - Clientes
4 - Empréstimos
5 - Relatórios
0 - Encerrar aplicação
Escolha uma opção:
```
## Regras de Negócio e Validações

O sistema implementa validações na camada de serviço e restrições no banco de dados para garantir a integridade dos registros:

- **Autores:** Não é permitido remover um autor que possua livros vinculados (`ON DELETE RESTRICT`).
- **Livros:** O cadastro exige um `autor_id` válido e impede quantidades negativas de exemplares.
- **Clientes:** O campo `email` é único (`UNIQUE`), bloqueando cadastros duplicados.
- **Empréstimos e Devoluções:** Um empréstimo só é concluído se houver exemplares disponíveis (`quantidade_disponivel > 0`), decrementando o estoque na mesma transação e restaurando-o na devolução.

Fluxo típico de uso:
1. Acesse **1 - Autores** e cadastre um autor (ex.: *Machado de Assis*, *Brasileira*).
2. Acesse **2 - Livros** e cadastre um livro informando o ID do autor cadastrado e a quantidade de exemplares.
3. Acesse **3 - Clientes** e cadastre um cliente com nome, e-mail único e telefone.
4. Acesse **4 - Empréstimos** para realizar um empréstimo informando os IDs do livro e do cliente, ou registrar a devolução pelo ID do empréstimo.
5. Acesse **5 - Relatórios** para consultar os indicadores do acervo e movimentação.

## Integrantes da Equipe

- Dilney Santos
