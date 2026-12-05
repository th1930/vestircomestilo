// Página do carrinho: lista os itens, quantidades e total.

const areaCarrinho = document.getElementById("area-carrinho");

function desenharCarrinho() {
    const itens = lerCarrinho();

    areaCarrinho.innerHTML = "";

    // Carrinho vazio
    if (itens.length === 0) {
        areaCarrinho.innerHTML =
            "<div class=\"carrinho-vazio\">" +
            "<h3>Seu carrinho está vazio.</h3>" +
            "<p>Escolha uma peça para começar.</p>" +
            "<a class=\"botao\" href=\"index.html#produtos\">Ver produtos</a>" +
            "</div>";
        return;
    }

    const lista = document.createElement("div");
    lista.className = "carrinho-lista";

    itens.forEach(function (item, posicao) {
        const produto = PRODUTOS[item.id];

        const linha = document.createElement("div");
        linha.className = "carrinho-item";

        const imagem = document.createElement("img");
        imagem.src = fotoPrincipal(produto, item.cor).replace("w=800", "w=300");
        imagem.alt = produto.nome;

        const detalhes = document.createElement("div");
        detalhes.className = "carrinho-detalhes";

        const nome = document.createElement("h3");
        nome.textContent = produto.nome;

        const variacao = document.createElement("p");
        variacao.textContent = "Tamanho: " + item.tamanho + " | Cor: " + item.cor;

        const unitario = document.createElement("p");
        unitario.textContent = formatarPreco(produto.preco) + " cada";

        const remover = document.createElement("button");
        remover.type = "button";
        remover.className = "botao-link";
        remover.textContent = "Remover";
        remover.addEventListener("click", function () {
            removerItem(posicao);
            desenharCarrinho();
        });

        detalhes.append(nome, variacao, unitario, remover);

        // Controles de quantidade
        const quantidade = document.createElement("div");
        quantidade.className = "carrinho-quantidade";

        const menos = document.createElement("button");
        menos.type = "button";
        menos.textContent = "−";
        menos.setAttribute("aria-label", "Diminuir quantidade de " + produto.nome);
        menos.addEventListener("click", function () {
            alterarQuantidade(posicao, -1);
            desenharCarrinho();
        });

        const numero = document.createElement("span");
        numero.textContent = item.quantidade;

        const mais = document.createElement("button");
        mais.type = "button";
        mais.textContent = "+";
        mais.setAttribute("aria-label", "Aumentar quantidade de " + produto.nome);
        mais.addEventListener("click", function () {
            alterarQuantidade(posicao, 1);
            desenharCarrinho();
        });

        quantidade.append(menos, numero, mais);

        const subtotal = document.createElement("strong");
        subtotal.className = "carrinho-subtotal";
        subtotal.textContent = formatarPreco(produto.preco * item.quantidade);

        linha.append(imagem, detalhes, quantidade, subtotal);
        lista.appendChild(linha);
    });

    // Resumo com o total
    const resumo = document.createElement("div");
    resumo.className = "carrinho-resumo";

    const total = document.createElement("h3");
    total.textContent = "Total: " + formatarPreco(totalDoCarrinho());

    const dados = document.createElement("div");
    dados.className = "form-pedido";
    dados.innerHTML =
        "<label for=\"cliente-nome\">Seu nome</label>" +
        "<input id=\"cliente-nome\" type=\"text\" autocomplete=\"name\">" +
        "<label for=\"cliente-endereco\">Endereço de entrega (rua, número, bairro, cidade)</label>" +
        "<input id=\"cliente-endereco\" type=\"text\" autocomplete=\"street-address\">" +
        "<label for=\"cliente-pagamento\">Forma de pagamento</label>" +
        "<select id=\"cliente-pagamento\"><option>Pix</option><option>Cartão de crédito</option><option>A combinar</option></select>";

    const finalizar = document.createElement("button");
    finalizar.type = "button";
    finalizar.className = "botao-principal";
    finalizar.textContent = "Enviar pedido pelo WhatsApp";

    const aviso = document.createElement("p");
    aviso.className = "mensagem erro";
    aviso.hidden = true;

    finalizar.addEventListener("click", function () {
        const nome = document.getElementById("cliente-nome").value.trim();
        const endereco = document.getElementById("cliente-endereco").value.trim();
        const pagamento = document.getElementById("cliente-pagamento").value;

        if (!nome || !endereco) {
            aviso.hidden = false;
            aviso.textContent = "Preencha seu nome e o endereço de entrega.";
            return;
        }

        aviso.hidden = true;

        let texto = "Olá! Quero fazer um pedido:\n\n";

        lerCarrinho().forEach(function (item) {
            const p = PRODUTOS[item.id];
            texto += "• " + item.quantidade + "x " + p.nome + " (" + item.tamanho + ", " + item.cor + ") - " +
                formatarPreco(p.preco * item.quantidade) + "\n";
        });

        texto += "\nTotal: " + formatarPreco(totalDoCarrinho()) +
            "\nNome: " + nome + "\nEndereço: " + endereco + "\nPagamento: " + pagamento;

        window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
    });

    resumo.append(total, dados, finalizar, aviso);

    areaCarrinho.append(lista, resumo);
}

desenharCarrinho();
