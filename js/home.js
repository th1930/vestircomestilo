// Home: categorias clicáveis e 3 primeiros produtos em destaque.

const gradeCategorias = document.getElementById("lista-categorias");

CATEGORIAS.forEach(function (categoria) {
    const link = document.createElement("a");
    link.className = "categoria";
    link.href = "catalogo.html?categoria=" + encodeURIComponent(categoria.id);

    const titulo = document.createElement("h3");
    titulo.textContent = categoria.nome;

    link.appendChild(titulo);
    gradeCategorias.appendChild(link);
});

Object.keys(PRODUTOS).slice(0, 3).forEach(function (id) {
    document.getElementById("lista-produtos").appendChild(criarCard(id));
});
