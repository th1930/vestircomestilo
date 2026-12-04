// =====================================================
// PRODUTOS DA LOJA
// Para adicionar um produto novo, copie um bloco abaixo,
// mude a "chave" (ex.: moletom) e preencha os dados.
// O preço é um número (89.9), não texto.
// =====================================================

const PRODUTOS = {

    camiseta: {
        nome: "Camiseta Essential",
        preco: 89.9,
        descricao: "Camiseta básica, confortável e versátil.",
        imagem: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
        tamanhos: ["P", "M", "G", "GG"],
        cores: ["Preto", "Branco", "Bege"]
    },

    jaqueta: {
        nome: "Jaqueta Premium",
        preco: 189.9,
        descricao: "Jaqueta moderna para completar seu estilo.",
        imagem: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
        tamanhos: ["P", "M", "G", "GG"],
        cores: ["Preto", "Bege"]
    },

    calca: {
        nome: "Calça Jeans",
        preco: 149.9,
        descricao: "Calça jeans para diferentes ocasiões.",
        imagem: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800",
        tamanhos: ["P", "M", "G", "GG"],
        cores: ["Preto", "Bege"]
    },

    moletom: {
        nome: "Moletom Canguru",
        preco: 129.9,
        descricao: "Moletom macio, ideal para os dias frios.",
        imagem: "img/moletom.jpg",
        tamanhos: ["M", "G", "GG"],
        cores: ["Preto", "Cinza"]
    },

    jaqueta: {
        nome: "Jaqueta",
        preco: 149.90,
        descricao: "Jaqueta estilosa, moda para o inverno.",
        imagem: "img/jaqueta.jpeg",
        tamanhos: ["P", "M", "G"],
        cores: ["Único"]
    }

};

// Transforma 89.9 em "R$ 89,90"
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}
