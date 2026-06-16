# QR Code E-commerce CLI

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-24%20LTS-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js 24 LTS" />
  <img src="https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=000" alt="JavaScript ES Modules" />
  <img src="https://img.shields.io/badge/NPM-Package%20Manager-CB3837?style=for-the-badge&logo=npm&logoColor=white" alt="NPM" />
  <img src="https://img.shields.io/badge/Inquirer-Prompts-2B2D42?style=for-the-badge" alt="Inquirer Prompts" />
  <img src="https://img.shields.io/badge/QRCode-Generator-111827?style=for-the-badge" alt="QRCode Generator" />
  <img src="https://img.shields.io/badge/Tests-node%3Atest-2563EB?style=for-the-badge" alt="Node Test Runner" />
  <img src="https://img.shields.io/badge/Code%20Style-Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=000" alt="Prettier" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="MIT License" />
</p>

Gerador de QR Codes personalizado para e-commerces, desenvolvido com Node.js e executado diretamente no terminal.

O projeto permite gerar QR Codes para links de produtos, páginas de venda e URLs comerciais, facilitando o acesso rápido de clientes a lojas virtuais, catálogos digitais, páginas promocionais e ambientes de compra online.

Além da geração de QR Codes, o projeto também inclui um módulo de geração de senhas seguras, seguindo a proposta prática da formação Node.js Fundamentals da DIO.

---

## Objetivo do projeto

Este projeto foi desenvolvido com foco em aprendizado, prática profissional e construção de portfólio.

A proposta é criar uma aplicação de linha de comando com arquitetura modular, código limpo, validações, tratamento de erros e testes automatizados, simulando uma ferramenta real que poderia ser utilizada em um contexto de e-commerce.

---

## Funcionalidades

- Menu interativo executado no terminal
- Opções limitadas para evitar entradas inválidas
- Geração de QR Code a partir de links de produtos
- Validação de URLs
- Exibição do QR Code diretamente no terminal
- Exportação do QR Code em formato SVG
- Exportação do QR Code em formato PNG
- Geração de senhas seguras
- Configuração de tamanho da senha
- Seleção de tipos de caracteres
- Uso de geração aleatória criptograficamente segura
- Testes automatizados com `node:test`
- Padronização de código com Prettier

---

## Tecnologias utilizadas

| Tecnologia            | Finalidade                                                               |
| --------------------- | ------------------------------------------------------------------------ |
| Node.js               | Ambiente de execução JavaScript utilizado para construir a aplicação CLI |
| JavaScript ES Modules | Organização moderna dos módulos com `import` e `export`                  |
| @inquirer/prompts     | Criação de menus e prompts interativos no terminal                       |
| qrcode                | Geração de QR Codes em terminal, SVG e PNG                               |
| node:crypto           | Geração criptograficamente segura de caracteres aleatórios para senhas   |
| node:test             | Criação e execução dos testes automatizados nativos do Node.js           |
| Prettier              | Padronização e formatação do código-fonte                                |

---

## Arquitetura do projeto

```txt
qrcode-ecommerce-cli/
├─ src/
│  ├─ cli/
│  │  └─ menu.js
│  ├─ modules/
│  │  ├─ qrcode/
│  │  │  ├─ qrcode.config.js
│  │  │  ├─ qrcode.controller.js
│  │  │  ├─ qrcode.service.js
│  │  │  ├─ qrcode.utils.js
│  │  │  └─ qrcode.validator.js
│  │  └─ password/
│  │     ├─ password.config.js
│  │     ├─ password.controller.js
│  │     ├─ password.service.js
│  │     └─ password.validator.js
│  ├─ shared/
│  │  └─ logger.js
│  ├─ app.js
│  └─ index.js
├─ output/
│  └─ .gitkeep
├─ tests/
│  ├─ password.service.test.js
│  ├─ password.validator.test.js
│  ├─ qrcode.utils.test.js
│  └─ qrcode.validator.test.js
├─ .editorconfig
├─ .gitignore
├─ .prettierignore
├─ .prettierrc
├─ LICENSE
├─ package.json
└─ README.md
```

---

## Como executar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/omarkfrank/qrcode-ecommerce-cli.git
```

### 2. Acesse a pasta do projeto

```bash
cd qrcode-ecommerce-cli
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute a aplicação

```bash
npm start
```

---

## Menu da aplicação

Ao iniciar o projeto, o usuário encontra um menu interativo:

```txt
Escolha como deseja prosseguir:

1 - Gerar QR Code para produto
2 - Gerar senha segura
0 - Sair
```

A navegação é feita diretamente pelo terminal, com opções controladas para evitar entradas inválidas.

---

## Geração de QR Code

O módulo de QR Code permite informar uma URL de produto ou página de venda.

Exemplo de URL válida:

```txt
https://loja.com/produto/123
```

Após informar o link, o usuário pode escolher uma das opções:

```txt
Exibir no terminal
Salvar como SVG
Salvar como PNG
```

Os arquivos gerados são salvos automaticamente na pasta `output/`.

---

## Validação de URL

O projeto aceita apenas URLs com protocolo HTTP ou HTTPS.

Exemplos aceitos:

```txt
https://loja.com/produto/123
http://loja.com/produto/123
```

Exemplos rejeitados:

```txt
loja.com/produto/123
ftp://loja.com/produto/123
abc
```

---

## Geração de senha segura

O módulo de senha permite configurar:

- tamanho da senha
- letras maiúsculas
- letras minúsculas
- números
- símbolos

A geração é feita com `node:crypto`, evitando o uso de `Math.random()` para valores sensíveis.

---

## Executar em modo desenvolvimento

```bash
npm run dev
```

Esse comando utiliza o modo `--watch` do Node.js para reiniciar a aplicação automaticamente quando houver alterações nos arquivos.

---

## Executar testes automatizados

```bash
npm test
```

O projeto utiliza o test runner nativo do Node.js, sem necessidade de Jest, Mocha ou outras bibliotecas externas.

---

## Formatar o código

```bash
npm run format
```

---

## Verificar formatação

```bash
npm run format:check
```

---

## Conceitos praticados

- Criação de aplicações CLI com Node.js
- Modularização de código
- Separação de responsabilidades
- Validação de entradas
- Tratamento de erros
- Uso de bibliotecas npm
- Geração de QR Codes
- Geração segura de senhas
- Testes automatizados
- Padronização de código
- Boas práticas para projetos de portfólio

---

## Referências

NODE.JS. **ECMAScript Modules**. Node.js Documentation. Disponível em: https://nodejs.org/api/esm.html. Acesso em: 16 jun. 2026.

NODE.JS. **Test runner**. Node.js Documentation. Disponível em: https://nodejs.org/api/test.html. Acesso em: 16 jun. 2026.

NODE.JS. **Crypto**. Node.js Documentation. Disponível em: https://nodejs.org/api/crypto.html. Acesso em: 16 jun. 2026.

NPM. **@inquirer/prompts**. npm Registry. Disponível em: https://www.npmjs.com/package/@inquirer/prompts. Acesso em: 16 jun. 2026.

NPM. **qrcode**. npm Registry. Disponível em: https://www.npmjs.com/package/qrcode. Acesso em: 16 jun. 2026.

SHIELDS.IO. **Static Badge**. Shields.io Documentation. Disponível em: https://shields.io/badges. Acesso em: 16 jun. 2026.

SPDX. **MIT License**. Software Package Data Exchange. Disponível em: https://spdx.org/licenses/MIT.html. Acesso em: 16 jun. 2026.

---

## Autor

Desenvolvido por Mark Frank.

Projeto criado como parte dos estudos em Node.js, com foco em boas práticas, arquitetura limpa e aplicações executadas diretamente no terminal.
