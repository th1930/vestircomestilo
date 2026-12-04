// Página de produto: lê ?produto=... da URL, mostra os dados,
// a galeria de fotos (que muda com a cor) e adiciona ao carrinho.

const parametros = new URLSearchParams(window.location.search);
const codigo = parametros.get("produto");

// Object.hasOwn evita pegar chaves estranhas como "constructor"
const produto = Object.hasOwn(PRODUTOS, codigo) ? PRODUTOS[codigo] : null;

if (!produto) {

    document.querySelector(".pagina-produto").innerHTML =
        "<div><h2>Produto não encontrado.</h2>" +
        "<p><a href=\"index.html#produtos\">Voltar para os produtos</a></p></div>";

} else {

    const selectTamanho = document.getElementById("tamanho");
    const selectCor = document.getElementById("cor");

    document.title = produto.nome + " | Minha Loja";

    document.getElementById("nome-produto").textContent = produto.nome;
    document.getElementById("preco-produto").textContent = formatarPreco(produto.preco);
    document.getElementById("descricao-produto").textContent = produto.descricao;

    // Preenche tamanhos e cores deste produto
    preencherOpcoes(selectTamanho, produto.tamanhos);
    preencherOpcoes(selectCor, nomesDasCores(produto));

    // Mostra as fotos da primeira cor e troca quando o cliente escolhe outra
    mostrarGaleria("");

    selectCor.addEventListener("change", function () {
        mostrarGaleria(selectCor.value);
    });

    document.getElementById("adicionar-carrinho").addEventListener("click", function () {
        const tamanho = selectTamanho.value;
        const cor = selectCor.value;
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

// Mostra a foto grande e as miniaturas de uma cor
function mostrarGaleria(cor) {
    const fotos = fotosDaCor(produto, cor);
    const imagem = document.getElementById("imagem-produto");
    const miniaturas = document.getElementById("miniaturas");

    imagem.src = fotos[0];
    imagem.alt = produto.nome + (cor ? " - " + cor : "");

    miniaturas.innerHTML = "";

    // Com uma única foto, não precisa de miniaturas
    miniaturas.hidden = fotos.length < 2;

    fotos.forEach(function (foto, posicao) {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "miniatura" + (posicao === 0 ? " ativa" : "");
        botao.setAttribute("aria-label", "Ver foto " + (posicao + 1) + " de " + fotos.length);

        const miniatura = document.createElement("img");
        miniatura.src = foto;
        miniatura.alt = "";

        botao.appendChild(miniatura);

        botao.addEventListener("click", function () {
            imagem.src = foto;

            miniaturas.querySelectorAll(".miniatura").forEach(function (item) {
                item.classList.remove("ativa");
            });

            botao.classList.add("ativa");
        });

        miniaturas.appendChild(botao);
    });
}
