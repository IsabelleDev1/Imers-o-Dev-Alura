let cardContainer = document.querySelector(".card-container");
let dados = [];
let inputBusca = document.querySelector(".search-bar input");

async function buscarFilme() {
  try {
    let resposta = await fetch("data_base.json");
    dados = await resposta.json();
    renderizarcards(dados);
  } catch (error) {
    console.error("Houve um erro ao buscar os dados:", error);
  }
}
function renderizarcards(dados) {
  for (let dado of dados) {
    let article = document.createElement("article");
    article.classList.add("card-movie"); // Usando a classe correta
    article.innerHTML = `
        <h2>${dado.nome}</h2>
        <h3>${dado.subnome}</h3>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Leia mais sobre...</a>
    `; // Corrigido para gerar apenas um card por item
    cardContainer.appendChild(article);
  }
}

// Função para remover acentos e converter para minúsculas
function normalizarTexto(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function iniciarBusca() {
  let termoBuscaNormalizado = normalizarTexto(inputBusca.value);

  let dadosFiltrados = dados.filter(dado =>
    normalizarTexto(dado.nome).includes(termoBuscaNormalizado) ||
    normalizarTexto(dado.subnome).includes(termoBuscaNormalizado) ||
    normalizarTexto(dado.descricao).includes(termoBuscaNormalizado)
  );

  // Limpa os cards existentes antes de renderizar os novos
  cardContainer.innerHTML = "";
  renderizarcards(dadosFiltrados);
}

// Adiciona um evento para "ouvir" a tecla pressionada no campo de busca
inputBusca.addEventListener('keydown', (event) => {
  // Se a tecla pressionada for 'Enter', chama a função de busca
  if (event.key === 'Enter') {
    iniciarBusca();
  }
});

// Chama a função para carregar os filmes ao iniciar a página
buscarFilme();
