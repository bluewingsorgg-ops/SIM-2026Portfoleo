// Os nomes dos campos são iguais aos da view vw_produtos da base de dados.
// Quando o backend do Isaac estiver pronto, muda USAR_BACKEND para true.
const USAR_BACKEND = false;
const URL_PRODUTOS = "/produtos"; // combinar a rota com o Isaac

const produtosTeste = [
  { id_produto: 1,  id_categoria: 1, categoria: "Câmeras DSLR",       nome: "Canon EOS 250D",          preco: 549.00, imagem_url: "img/produtos/canon-eos-250d.jpg",    stock: 12 },
  { id_produto: 4,  id_categoria: 2, categoria: "Câmeras Mirrorless", nome: "Sony A6400",              preco: 899.00, imagem_url: "img/produtos/sony-a6400.jpg",        stock: 10 },
  { id_produto: 7,  id_categoria: 3, categoria: "Câmeras Compactas",  nome: "Sony ZV-1",               preco: 649.00, imagem_url: "img/produtos/sony-zv-1.jpg",         stock: 9 },
  { id_produto: 9,  id_categoria: 4, categoria: "Lentes",             nome: "Canon RF 50mm f/1.8",     preco: 229.00, imagem_url: "img/produtos/canon-rf-50.jpg",       stock: 3 },
  { id_produto: 13, id_categoria: 5, categoria: "Acessórios",         nome: "Tripé Manfrotto Compact", preco: 59.90,  imagem_url: "img/produtos/manfrotto-compact.jpg", stock: 30 },
  { id_produto: 14, id_categoria: 5, categoria: "Acessórios",         nome: "Cartão SD SanDisk 128GB", preco: 24.90,  imagem_url: "img/produtos/sandisk-128gb.jpg",     stock: 0 }
];

const listaEl = document.getElementById("lista-produtos");
const filtroEl = document.getElementById("filtro-categoria");
let produtos = [];

const euro = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" });

async function carregarProdutos() {
  if (!USAR_BACKEND) return produtosTeste;
  const resposta = await fetch(URL_PRODUTOS);
  if (!resposta.ok) throw new Error("Erro ao carregar produtos");
  return resposta.json();
}

function preencherFiltro() {
  const vistas = new Map();
  produtos.forEach(p => vistas.set(p.id_categoria, p.categoria));
  vistas.forEach((nome, id) => {
    const opcao = document.createElement("option");
    opcao.value = id;
    opcao.textContent = nome;
    filtroEl.appendChild(opcao);
  });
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
      <span class="categoria">${p.categoria}</span>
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

function mostrar() {
  const categoria = filtroEl.value;
  const lista = categoria ? produtos.filter(p => String(p.id_categoria) === categoria) : produtos;
  listaEl.innerHTML = "";
  if (lista.length === 0) {
    listaEl.textContent = "Não há produtos nesta categoria.";
    return;
  }
  lista.forEach(p => listaEl.appendChild(criarCartao(p)));
}

async function iniciar() {
  try {
    produtos = await carregarProdutos();
    preencherFiltro();
    mostrar();
  } catch (erro) {
    listaEl.textContent = "Não foi possível carregar os produtos.";
    console.error(erro);
  }
}

filtroEl.addEventListener("change", mostrar);
iniciar();