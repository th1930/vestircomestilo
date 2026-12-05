// Catálogo: filtra por categoria usando ?categoria=... na URL.

const escolhida = new URLSearchParams(window.location.search).get("categoria");
const categoriaAtual = CATEGORIAS.find(function (c) { return c.id === escolhida; }) || null;

const filtros = document.getElementById("filtros");

[{ id: "", nome: "Todos" }].concat(CATEGORIAS).forEach(function (c) {
    const link = document.createElement("a");
    link.href = c.id ? "catalogo.html?categoria=" + encodeURIComponent(c.id) : "catalogo.html";
    link.textContent = c.nome;

    if ((categoriaAtual ? categoriaAtual.id : "") === c.id) {
        link.className = "ativo";
    }

    filtros.appendChild(link);
});

document.getElementById("titulo-catalogo").textContent =
    categoriaAtual ? categoriaAtual.nome : "Todos os produtos";

const lista = document.getElementById("lista-produtos");

const ids = Object.keys(PRODUTOS).filter(function (id) {
    return !categoriaAtual || PRODUTOS[id].categoria === categoriaAtual.id;
});

if (ids.length === 0) {
    lista.outerHTML = "<p class=\"vazio\">Nenhum produto nesta categoria ainda.</p>";
} else {
    ids.forEach(function (id) { lista.appendChild(criarCard(id)); });
}
