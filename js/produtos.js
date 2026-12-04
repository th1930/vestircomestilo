// =====================================================
// PRODUTOS DA LOJA
//
// Cada cor tem a sua própria lista de fotos:
//
//   cores: {
//       "Preto": ["img/foto-1.jpg", "img/foto-2.jpg"],
//       "Cinza": ["img/foto-3.jpg"]
//   }
//
// - A primeira foto da lista é a principal.
// - Se a cor tiver mais de uma foto, aparecem miniaturas.
// - Se tiver só uma foto, pode escrever sem colchetes:
//       "Cinza": "img/foto-3.jpg"
// - A primeira cor da lista é a que aparece antes do
//   cliente escolher.
// - O preço é um número (89.9), não texto.
// =====================================================

const PRODUTOS = {

    camiseta: {
        nome: "Camiseta Essential",
        preco: 89.9,
        descricao: "Camiseta básica, confortável e versátil.",
        tamanhos: ["P", "M", "G", "GG"],
        // TROQUE pelas fotos reais de cada cor
        cores: {
            "Branco": ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800"],
            "Preto":  ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800"],
            "Bege":   ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800"]
        }
    },

    jaqueta: {
        nome: "Jaqueta Premium",
        preco: 189.9,
        descricao: "Jaqueta moderna para completar seu estilo.",
        tamanhos: ["P", "M", "G", "GG"],
        cores: {
            "Preto": ["https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800"],
            "Bege":  ["https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800"]
        }
    },

    calca: {
        nome: "Calça Jeans",
        preco: 149.9,
        descricao: "Calça jeans para diferentes ocasiões.",
        tamanhos: ["P", "M", "G", "GG"],
        cores: {
            "Preto": ["https://images.unsplash.com/photo-1542272604-787c3835535d?w=800"],
            "Bege":  ["https://images.unsplash.com/photo-1542272604-787c3835535d?w=800"]
        }
    },

    moletom: {
        nome: "Moletom",
        preco: 179.90,
        descricao: "Moletom com capuz.",
        tamanhos: ["P", "M", "G"],
        cores: {
            "Preto": ["https://img.lojasrenner.com.br/item/881475241/original/3.jpg", "https://img.lojasrenner.com.br/item/881475241/original/4.jpg"],
            "Azul-Marinho":  ["https://img.lojasrenner.com.br/item/928289067/original/3.jpg", "https://img.lojasrenner.com.br/item/928289067/original/4.jpg"]
        }
    }

    // EXEMPLO de produto com várias fotos por cor.
    // Tire as barras // e coloque a vírgula depois do bloco da calça.
    //
    // ,moletom: {
    //     nome: "Moletom Canguru",
    //     preco: 129.9,
    //     descricao: "Moletom macio, ideal para os dias frios.",
    //     tamanhos: ["M", "G", "GG"],
    //     cores: {
    //         "Preto": ["img/moletom-preto-frente.jpg", "img/moletom-preto-costas.jpg"],
    //         "Cinza": ["img/moletom-cinza-frente.jpg", "img/moletom-cinza-costas.jpg", "img/moletom-cinza-detalhe.jpg"]
    //     }
    // }

};

// Transforma 89.9 em "R$ 89,90"
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Lista com os nomes das cores do produto
function nomesDasCores(produto) {
    return Object.keys(produto.cores);
}

// Lista de fotos de uma cor. Se a cor não for informada
// (ou não existir), usa a primeira cor do produto.
function fotosDaCor(produto, cor) {
    const nome = Object.hasOwn(produto.cores, cor) ? cor : nomesDasCores(produto)[0];
    const fotos = produto.cores[nome];

    return Array.isArray(fotos) ? fotos : [fotos];
}

// Primeira foto de uma cor
function fotoPrincipal(produto, cor) {
    return fotosDaCor(produto, cor)[0];
}
