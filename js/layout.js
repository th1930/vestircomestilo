// Cabeçalho e rodapé iguais em todas as páginas.
// Para mudar o menu, edite só este arquivo.

const MENU = [
    ["index.html", "Início"],
    ["catalogo.html", "Catálogo"],
    ["sobre.html", "Sobre"],
    ["contato.html", "Contato"]
];

const RODAPE = [
    ["trocas.html", "Trocas e devoluções"],
    ["privacidade.html", "Política de privacidade"],
    ["contato.html", "Contato"]
];

function links(lista) {
    return lista.map(function (l) {
        return "<a href=\"" + l[0] + "\">" + l[1] + "</a>";
    }).join("");
}

document.getElementById("cabecalho").innerHTML =
    "<header><h1><a href=\"index.html\">MINHA LOJA.</a></h1>" +
    "<nav>" + links(MENU) + "</nav>" +
    "<a href=\"carrinho.html\" class=\"carrinho\">Carrinho (<span class=\"contador-carrinho\">0</span>)</a></header>";

document.getElementById("rodape").innerHTML =
    "<footer><nav class=\"rodape-links\">" + links(RODAPE) + "</nav>" +
    "<p>© 2026 Minha Loja. Todos os direitos reservados.</p></footer>";

// Links com data-whatsapp abrem a conversa da loja
document.querySelectorAll("[data-whatsapp]").forEach(function (a) {
    a.href = "https://wa.me/" + WHATSAPP + "?text=" +
        encodeURIComponent("Olá! Vim pelo site Vestir com Estilo.");
});
