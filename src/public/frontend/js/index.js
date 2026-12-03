// Mostra 4 produtos em destaque. Campos iguais aos da view vw_produtos.
// Quando o backend do Isaac estiver pronto, muda USAR_BACKEND para true.
const USAR_BACKEND = false;
const URL_PRODUTOS = "/produtos"; // combinar a rota com o Isaac

const produtosTeste = [
  { id_produto: 4,  categoria: "Câmeras Mirrorless", nome: "Sony A6400",              preco: 899.00, imagem_url: "img/produtos/sony-a6400.jpg" },
  { id_produto: 1,  categoria: "Câmeras DSLR",       nome: "Canon EOS 250D",          preco: 549.00, imagem_url: "img/produtos/canon-eos-250d.jpg" },
  { id_produto: 7,  categoria: "Câmeras Compactas",  nome: "Sony ZV-1",               preco: 649.00, imagem_url: "img/produtos/sony-zv-1.jpg" },
  { id_produto: 9,  categoria: "Lentes",             nome: "Canon RF 50mm f/1.8",     preco: 229.00, imagem_url: "img/produtos/canon-rf-50.jpg" }
];

const destaquesEl = document.getElementById("destaques");
const euro = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" });

async function carregarProdutos() {
  if (!USAR_BACKEND) return produtosTeste;
  const resposta = await fetch(URL_PRODUTOS);
  if (!resposta.ok) throw new Error("Erro ao carregar produtos");
  const todos = await resposta.json();
  return todos.slice(0, 4);
}

function criarCartao(p) {
  const cartao = document.createElement("article");
  cartao.className = "cartao";
  cartao.innerHTML = `
    <div class="imagem"><img src="${p.imagem_url}" alt="${p.nome}"></div>
    <div class="info">
      <span class="categoria">${p.categoria}</span>
      <h3>${p.nome}</h3>
      <span class="preco">${euro.format(p.preco)}</span>
      <a class="botao-link" href="produtos.html">Ver produto</a>
    </div>`;
  cartao.querySelector("img").addEventListener("error", e => {
    e.target.parentElement.textContent = "Sem imagem";
  });
  return cartao;
}

async function iniciar() {
  try {
    const produtos = await carregarProdutos();
    produtos.forEach(p => destaquesEl.appendChild(criarCartao(p)));
  } catch (erro) {
    destaquesEl.textContent = "Não foi possível carregar os produtos.";
    console.error(erro);
  }
}

iniciar();