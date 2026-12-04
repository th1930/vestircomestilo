// Página de produto: lê ?produto=... da URL, mostra os dados
// e adiciona o item ao carrinho.

const parametros = new URLSearchParams(window.location.search);
const codigo = parametros.get("produto");

// Object.hasOwn evita pegar chaves estranhas como "constructor"
const produto = Object.hasOwn(PRODUTOS, codigo) ? PRODUTOS[codigo] : null;

if (!produto) {

    document.querySelector(".pagina-produto").innerHTML =
        "<div><h2>Produto não encontrado.</h2>" +
        "<p><a href=\"index.html#produtos\">Voltar para os produtos</a></p></div>";

} else {

    document.title = produto.nome + " | Minha Loja";

    document.getElementById("nome-produto").textContent = produto.nome;
    document.getElementById("preco-produto").textContent = formatarPreco(produto.preco);
    document.getElementById("descricao-produto").textContent = produto.descricao;

    const imagem = document.getElementById("imagem-produto");
    imagem.src = produto.imagem;
    imagem.alt = produto.nome;

    // Preenche tamanhos e cores deste produto
    preencherOpcoes(document.getElementById("tamanho"), produto.tamanhos);
    preencherOpcoes(document.getElementById("cor"), produto.cores);

    document.getElementById("adicionar-carrinho").addEventListener("click", function () {
        const tamanho = document.getElementById("tamanho").value;
        const cor = document.getElementById("cor").value;
        const mensagem = document.getElementById("mensagem");

        mensagem.hidden = false;

        if (!tamanho || !cor) {
            mensagem.className = "mensagem erro";
            mensagem.textContent = "Escolha o tamanho e a cor para continuar.";
            return;
        }

        adicionarAoCarrinho(codigo, tamanho, cor);

        mensagem.className = "mensagem sucesso";
        mensagem.innerHTML = "Produto adicionado! <a href=\"carrinho.html\">Ver carrinho</a>";
    });

}

function preencherOpcoes(select, opcoes) {
    opcoes.forEach(function (opcao) {
        const elemento = document.createElement("option");
        elemento.value = opcao;
        elemento.textContent = opcao;
        select.appendChild(elemento);
    });
}
