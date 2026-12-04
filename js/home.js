// Desenha os cards de produto na página inicial,
// usando os dados de produtos.js (nada de repetir preço no HTML).

const listaProdutos = document.getElementById("lista-produtos");

Object.keys(PRODUTOS).forEach(function (id) {
    const produto = PRODUTOS[id];

    const card = document.createElement("article");
    card.className = "produto";

    const imagem = document.createElement("img");
    imagem.src = fotoPrincipal(produto).replace("w=800", "w=600");
    imagem.alt = produto.nome;

    const titulo = document.createElement("h3");
    titulo.textContent = produto.nome;

    const preco = document.createElement("p");
    preco.textContent = formatarPreco(produto.preco);

    const link = document.createElement("a");
    link.className = "produto-link";
    link.href = "produto.html?produto=" + encodeURIComponent(id);
    link.textContent = "Ver produto";

    card.append(imagem, titulo, preco, link);
    listaProdutos.appendChild(card);
});
