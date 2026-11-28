# Digital Store (Drip Store)

Projeto final de Front-end — Digital College. Loja virtual em React com três páginas: Home, Listagem de Produtos e Visualização do Produto.

**Equipe:** _(coloque aqui o nome de todos os integrantes)_

## Tecnologias
React 18, React Router DOM 6, Vite e CSS puro (cores e medidas conforme a documentação do projeto base).

## Como rodar
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a versão de produção em /dist
```

## Imagens
Copie o conteúdo da pasta `public` do repositório base
(https://github.com/digitalcollegebr/projeto-digital-store) para a pasta `public` deste projeto.
Os nomes usados estão em `src/data.js`, `HomePage.jsx` e `ProductViewPage.jsx`
(`home-slide-N.jpeg`, `collection-N.png`, `product-thumb-N.png`, `product-image-N.png`).
Se algum nome for diferente, ajuste nesses arquivos. Quando uma imagem não é encontrada, aparece um quadro cinza no lugar.

## Estrutura
```
src/
├── components/  Header, Footer, FooterInfo, Logo, Section, ProductCard, ProductListing,
│                Gallery, FilterGroup, ProductOptions, BuyBox
├── pages/       Layout, HomePage, ProductListingPage, ProductViewPage
├── data.js      produtos de exemplo (dados mockados)
└── App.jsx      rotas
```

## Rotas
| Rota | Página |
|---|---|
| `/` | Home |
| `/produtos` (e `/products`) | Listagem, com busca (`?filter=`), ordenação e filtros funcionando |
| `/product/:id` | Detalhe do produto |

## Funcionalidades
- Busca no cabeçalho (Enter ou clique na lupa) que leva a `/produtos?filter=...`
- Menu de navegação com link ativo destacado
- Galeria com setas (desabilitadas nas pontas) e miniaturas
- Ordenação por preço e filtros por marca, categoria, gênero e estado
- Opções de tamanho e cor com borda na opção selecionada
- Layout responsivo (desktop e mobile)
