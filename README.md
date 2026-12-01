# 🔧 Auto Peças Veloz

Loja virtual de peças simples para **carro e moto**, com catálogo de produtos, carrinho de compras salvo em banco de dados SQLite e envio do pedido pelo WhatsApp.

Projeto desenvolvido como atividade acadêmica, a partir do projeto base **Café Aroma**, adaptando o tema, os produtos e o visual para uma loja de auto peças.

## ✨ Funcionalidades

- Catálogo com peças de carro e de moto, cada uma com etiqueta de categoria
- Janela do produto com foto, descrição, preço e escolha de quantidade
- Carrinho lateral com ajuste de quantidade, remoção de itens e limpeza total
- Carrinho salvo em **SQLite**, então continua ao recarregar a página
- Finalização do pedido pelo **WhatsApp**, com mensagem pronta (itens, quantidades, subtotais e total)
- Layout responsivo, que funciona em celular e computador

## 🛠️ Tecnologias

- HTML5, CSS3 e JavaScript
- [Bootstrap 5](https://getbootstrap.com/) e Bootstrap Icons
- [Node.js](https://nodejs.org/) com [Express](https://expressjs.com/)
- SQLite (módulo nativo `node:sqlite`)

## 📦 Produtos

| Categoria | Produtos |
|-----------|----------|
| Carro | Vela de ignição, pastilha de freio dianteira, filtro de óleo, lâmpada H4 (par) |
| Moto | Kit relação, pastilha de freio, cabo de embreagem, óleo 20W50 1L |

## 🚀 Como rodar o projeto

**Pré-requisito:** Node.js **22.5 ou superior** (confira com `node -v`).

1. Clone o repositório:

   ```bash
   git clone https://github.com/joalisonnormandia/auto-pecas-veloz.git
   cd auto-pecas-veloz
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o servidor:

   ```bash
   node server.js
   ```

4. Abra no navegador: **http://localhost:3013**

> O site precisa ser aberto pelo servidor. Abrir o `index.html` direto no navegador não salva o carrinho, porque a API só existe com o `node server.js` rodando.

Para usar outra porta, rode `$env:PORT=3000; node server.js` no PowerShell.


## 📁 Estrutura do projeto

```
auto-pecas-veloz/
├── index.html      # Estrutura da página
├── style.css       # Estilos e cores do tema
├── app.js          # Produtos, carrinho e envio para o WhatsApp
├── server.js       # Servidor Express e API do carrinho (SQLite)
├── package.json    # Dependências do projeto
└── .gitignore      # Ignora node_modules e o banco local
```

## 🔌 API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/carrinho` | Retorna os itens salvos no carrinho |
| PUT | `/api/carrinho` | Substitui o carrinho pela lista enviada |

O banco `autopecas.db` é criado automaticamente na primeira execução.

## 👤 Autor

Desenvolvido por **Joalison Normandia**.