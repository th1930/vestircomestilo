// =====================================================
// CARRINHO (usa localStorage para guardar os itens)
// Precisa ser carregado DEPOIS de produtos.js
// Cada item guardado: { id, tamanho, cor, quantidade }
// O preço NÃO é guardado: é buscado em PRODUTOS na hora.
// =====================================================

const CHAVE_CARRINHO = "minhaLojaCarrinho";

// Lê o carrinho e descarta itens inválidos
function lerCarrinho() {
    let itens;

    try {
        itens = JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || [];
    } catch (erro) {
        return [];
    }

    if (!Array.isArray(itens)) {
        return [];
    }

    return itens.filter(function (item) {
        const produto = PRODUTOS[item.id];

        return produto
            && produto.tamanhos.includes(item.tamanho)
            && Object.hasOwn(produto.cores, item.cor)
            && Number.isInteger(item.quantidade)
            && item.quantidade >= 1;
    });
}

function salvarCarrinho(itens) {
    try {
        localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(itens));
    } catch (erro) {
        console.error("Não foi possível salvar o carrinho:", erro);
    }

    atualizarContador();
}

function adicionarAoCarrinho(id, tamanho, cor) {
    const itens = lerCarrinho();

    // Mesmo produto, tamanho e cor: só aumenta a quantidade
    const existente = itens.find(function (item) {
        return item.id === id && item.tamanho === tamanho && item.cor === cor;
    });

    if (existente) {
        existente.quantidade += 1;
    } else {
        itens.push({ id: id, tamanho: tamanho, cor: cor, quantidade: 1 });
    }

    salvarCarrinho(itens);
}

function alterarQuantidade(posicao, variacao) {
    const itens = lerCarrinho();

    if (!itens[posicao]) {
        return;
    }

    itens[posicao].quantidade += variacao;

    if (itens[posicao].quantidade < 1) {
        itens.splice(posicao, 1);
    }

    salvarCarrinho(itens);
}

function removerItem(posicao) {
    const itens = lerCarrinho();
    itens.splice(posicao, 1);
    salvarCarrinho(itens);
}

function totalDeItens() {
    return lerCarrinho().reduce(function (soma, item) {
        return soma + item.quantidade;
    }, 0);
}

function totalDoCarrinho() {
    return lerCarrinho().reduce(function (soma, item) {
        return soma + PRODUTOS[item.id].preco * item.quantidade;
    }, 0);
}

// Atualiza o "Carrinho (0)" do cabeçalho em todas as páginas
function atualizarContador() {
    const quantidade = totalDeItens();

    document.querySelectorAll(".contador-carrinho").forEach(function (elemento) {
        elemento.textContent = quantidade;
    });
}

document.addEventListener("DOMContentLoaded", atualizarContador);
