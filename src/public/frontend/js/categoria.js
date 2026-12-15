// Campos iguais aos da view vw_produtos. Quando o backend do Isaac estiver pronto,
// muda USAR_BACKEND para true (rota combinada: GET /categorias/:id/produtos).
const USAR_BACKEND = false;

const categorias = {
  1: { nome: "Câmeras DSLR",       descricao: "Câmeras reflex digitais para quem quer controlo total." },
  2: { nome: "Câmeras Mirrorless", descricao: "Compactas, rápidas e com lentes intermutáveis." },
  3: { nome: "Câmeras Compactas",  descricao: "Fáceis de usar e de levar para qualquer lado." },
  4: { nome: "Lentes",             descricao: "Objetivas para retrato, paisagem, desporto e mais." },
  5: { nome: "Acessórios",         descricao: "Tripés, cartões de memória, mochilas e mais." }
};

const produtosTeste = [
  { id_produto: 1,  id_categoria: 1, nome: "Canon EOS 250D",           preco: 549.00,  imagem_url: "img/produtos/canon-eos-250d.jpg",    stock: 12 },
  { id_produto: 2,  id_categoria: 1, nome: "Nikon D3500",              preco: 479.00,  imagem_url: "img/produtos/nikon-d3500.jpg",       stock: 8 },
  { id_produto: 3,  id_categoria: 1, nome: "Canon EOS 90D",            preco: 1199.00, imagem_url: "img/produtos/canon-eos-90d.jpg",     stock: 5 },
  { id_produto: 4,  id_categoria: 2, nome: "Sony A6400",               preco: 899.00,  imagem_url: "img/produtos/sony-a6400.jpg",        stock: 10 },
  { id_produto: 5,  id_categoria: 2, nome: "Fujifilm X-T30 II",        preco: 999.00,  imagem_url: "img/produtos/fujifilm-x-t30-ii.jpg", stock: 7 },
  { id_produto: 6,  id_categoria: 2, nome: "Canon EOS R50",            preco: 679.00,  imagem_url: "img/produtos/canon-eos-r50.jpg",     stock: 15 },
  { id_produto: 7,  id_categoria: 3, nome: "Sony ZV-1",                preco: 649.00,  imagem_url: "img/produtos/sony-zv-1.jpg",         stock: 9 },
  { id_produto: 8,  id_categoria: 3, nome: "Canon PowerShot G7 X III", preco: 799.00,  imagem_url: "img/produtos/canon-g7x-iii.jpg",     stock: 6 },
  { id_produto: 9,  id_categoria: 4, nome: "Canon RF 50mm f/1.8",      preco: 229.00,  imagem_url: "img/produtos/canon-rf-50.jpg",       stock: 20 },
  { id_produto: 10, id_categoria: 4, nome: "Sony E 18-135mm",          preco: 599.00,  imagem_url: "img/produtos/sony-e-18-135.jpg",     stock: 7 },
  { id_produto: 11, id_categoria: 4, nome: "Nikon AF-S 50mm f/1.8G",   preco: 249.00,  imagem_url: "img/produtos/nikon-50-18g.jpg",      stock: 14 },
  { id_produto: 12, id_categoria: 4, nome: "Sigma 30mm f/1.4 DC",      preco: 369.00,  imagem_url: "img/produtos/sigma-30-14.jpg",       stock: 11 },
  { id_produto: 13, id_categoria: 5, nome: "Tripé Manfrotto Compact",  preco: 59.90,   imagem_url: "img/produtos/manfrotto-compact.jpg", stock: 30 },
  { id_produto: 14, id_categoria: 5, nome: "Cartão SD SanDisk 128GB",  preco: 24.90,   imagem_url: "img/produtos/sandisk-128gb.jpg",     stock: 0 },
  { id_produto: 15, id_categoria: 5, nome: "Mochila Lowepro",          preco: 89.90,   imagem_url: "img/produtos/lowepro-mochila.jpg",   stock: 18 }
];

const listaEl = document.getElementById("lista-produtos");
const tituloEl = document.getElementById("titulo-categoria");
const descricaoEl = document.getElementById("descricao-categoria");
const euro = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" });

// Lê o número da categoria do endereço: categoria.html?id=4
const idCategoria = Number(new URLSearchParams(window.location.search).get("id"));

async function carregarProdutos() {
  if (!USAR_BACKEND) return produtosTeste.filter(p => p.id_categoria === idCategoria);
  const resposta = await fetch(`/categorias/${idCategoria}/produtos`);
  if (!resposta.ok) throw new Error("Erro ao carregar produtos");
  return resposta.json();
}

function criarCartao(p) {
  const semStock = p.stock === 0;
  const pouco = p.stock > 0 && p.stock <= 5;
  const textoStock = semStock ? "Sem stock" : pouco ? `Últimas ${p.stock} unidades` : `${p.stock} em stock`;

  const cartao = document.createElement("article");
  cartao.className = "cartao";
  cartao.innerHTML = `
    <div class="imagem"><img src="${p.imagem_url}" alt="${p.nome}"></div>
    <div class="info">
      <h3>${p.nome}</h3>
      <span class="stock ${pouco || semStock ? "pouco" : ""}">${textoStock}</span>
      <span class="preco">${euro.format(p.preco)}</span>
      <button class="botao" ${semStock ? "disabled" : ""}>Adicionar ao carrinho</button>
    </div>`;

  cartao.querySelector("img").addEventListener("error", e => {
    e.target.parentElement.textContent = "Sem imagem";
  });
  cartao.querySelector(".botao").addEventListener("click", () => {
    alert(`"${p.nome}" adicionado ao carrinho (teste).`);
  });
  return cartao;
}

async function iniciar() {
  const categoria = categorias[idCategoria];
  if (!categoria) {
    tituloEl.textContent = "Categoria não encontrada";
    return;
  }

  tituloEl.textContent = categoria.nome;
  descricaoEl.textContent = categoria.descricao;
  document.title = `${categoria.nome} | BunnyPixel`;

  try {
    const produtos = await carregarProdutos();
    if (produtos.length === 0) {
      listaEl.textContent = "Não há produtos nesta categoria.";
      return;
    }
    produtos.forEach(p => listaEl.appendChild(criarCartao(p)));
  } catch (erro) {
    listaEl.textContent = "Não foi possível carregar os produtos.";
    console.error(erro);
  }
}

iniciar();