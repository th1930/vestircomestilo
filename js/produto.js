
const produtos = {

    camiseta: {
        nome: "Camiseta Essential",
        preco: "R$ 89,90",
        descricao: "Camiseta básica, confortável e versátil.",
        imagem: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800"
    },

    jaqueta: {
        nome: "Jaqueta Premium",
        preco: "R$ 189,90",
        descricao: "Jaqueta moderna para completar seu estilo.",
        imagem: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800"
    },

    calca: {
        nome: "Calça Jeans",
        preco: "R$ 149,90",
        descricao: "Calça jeans para diferentes ocasiões.",
        imagem: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800"
    }

};

// Descobrir qual produto foi selecionado
const parametros = new URLSearchParams(window.location.search);

const codigo = parametros.get("produto");

const produto = produtos[codigo];

// Mostrar as informações na página
if (produto) {

    document.getElementById("nome-produto").textContent = produto.nome;

    document.getElementById("preco-produto").textContent = produto.preco;

    document.getElementById("descricao-produto").textContent = produto.descricao;

    document.getElementById("imagem-produto").src = produto.imagem;

} else {

    document.querySelector(".pagina-produto").innerHTML =
        "<h2>Produto não encontrado.</h2>";

}

// Botão de adicionar ao carrinho (simulação)
document.getElementById("adicionar-carrinho").addEventListener("click", function() {

    const tamanho = document.getElementById("tamanho").value;

    const cor = document.getElementById("cor").value;

    if (!tamanho || !cor) {
        alert("Escolha o tamanho e a cor!");
        return;
    }

    alert("Produto selecionado com sucesso! Tamanho: " + tamanho + " | Cor: " + cor);

});
