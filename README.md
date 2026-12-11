# E-books de Danilo Novaes

Página central dos e-books (HTML estático, sem build). A Vercel publica direto da raiz.

## Estrutura

- `index.html`: a página central.
- `ebooks.js`: o catálogo. Cada e-book é um bloco nesta lista.
- `img/`: imagens da página central (foto do autor).
- Uma pasta por e-book, com a capa (`capa.webp`, em pé, 500 x 705) e, quando houver, a página de venda dele.

## Incluir um e-book novo

1. Crie a pasta `nome-do-ebook/` com `capa.webp` e a página de venda (`index.html`).
2. Acrescente um bloco em `ebooks.js` com título, resumo, preço e o link da página (`/nome-do-ebook/` ou um endereço externo).

O PDF dos e-books não fica neste repositório: a entrega é feita pela Hotmart.

## E-books

- **Skills de Produtividade com IA**: a página de venda fica no repositório `skill-produtividade-ia` (https://skill-produtividade-ia.vercel.app). A pasta `skills-produtividade-ia/` guarda a capa e redireciona para essa página.
