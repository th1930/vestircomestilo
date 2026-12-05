// =====================================================
// CONFIGURAÇÕES E PRODUTOS DA LOJA
// =====================================================

// WhatsApp que recebe os pedidos: 55 + DDD + número, só números
const WHATSAPP = "5511999999999";

// Categorias (o "id" é usado nos produtos e no link do catálogo)
const CATEGORIAS = [
    { id: "vestidos",   nome: "Vestidos" },
    { id: "blusas",     nome: "Blusas" },
    { id: "calcas",     nome: "Calças" },
    { id: "acessorios", nome: "Acessórios" }
];

// Cada cor tem a sua lista de fotos (a primeira é a principal).
// Troque "img/sem-foto.svg" pelas suas fotos, ex.: "img/vestido-preto-1.jpg"
// Preço é número (89.9). A chave (vestido-midi) não leva espaço nem acento.
const PRODUTOS = {

    "vestido-midi": {
        nome: "Vestido Midi Elegance",
        categoria: "vestidos",
        preco: 189.9,
        descricao: "Vestido midi fluido, perfeito do trabalho ao jantar.",
        tamanhos: ["P", "M", "G", "GG"],
        cores: { "Preto": ["img/sem-foto.svg"], "Verde": ["img/sem-foto.svg"] }
    },

    "vestido-floral": {
        nome: "Vestido Floral Verão",
        categoria: "vestidos",
        preco: 169.9,
        descricao: "Vestido leve com estampa floral e tecido fresquinho.",
        tamanhos: ["P", "M", "G"],
        cores: { "Floral rosa": ["img/sem-foto.svg"], "Floral azul": ["img/sem-foto.svg"] }
    },

    "blusa-cropped": {
        nome: "Blusa Cropped Básica",
        categoria: "blusas",
        preco: 59.9,
        descricao: "Cropped de algodão, combina com tudo.",
        tamanhos: ["P", "M", "G", "GG"],
        cores: { "Branco": ["img/sem-foto.svg"], "Preto": ["img/sem-foto.svg"], "Bege": ["img/sem-foto.svg"] }
    },

    "camisa-linho": {
        nome: "Camisa de Linho",
        categoria: "blusas",
        preco: 139.9,
        descricao: "Camisa de linho com caimento solto e confortável.",
        tamanhos: ["P", "M", "G", "GG"],
        cores: { "Branco": ["img/sem-foto.svg"], "Bege": ["img/sem-foto.svg"] }
    },

    "calca-alfaiataria": {
        nome: "Calça Alfaiataria",
        categoria: "calcas",
        preco: 179.9,
        descricao: "Calça de cintura alta e corte reto, super versátil.",
        tamanhos: ["P", "M", "G", "GG"],
        cores: { "Preto": ["img/sem-foto.svg"], "Bege": ["img/sem-foto.svg"] }
    },

    "bolsa-tiracolo": {
        nome: "Bolsa Tiracolo",
        categoria: "acessorios",
        preco: 99.9,
        descricao: "Bolsa compacta com alça ajustável.",
        tamanhos: ["Único"],
        cores: { "Caramelo": ["img/sem-foto.svg"], "Preto": ["img/sem-foto.svg"] }
    }

};

// Transforma 89.9 em "R$ 89,90"
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function nomesDasCores(produto) {
    return Object.keys(produto.cores);
}

// Fotos de uma cor (sem cor ou cor inexistente = primeira cor)
function fotosDaCor(produto, cor) {
    const nome = Object.hasOwn(produto.cores, cor) ? cor : nomesDasCores(produto)[0];
    const fotos = produto.cores[nome];
    return Array.isArray(fotos) ? fotos : [fotos];
}

function fotoPrincipal(produto, cor) {
    return fotosDaCor(produto, cor)[0];
}

// Monta o card de um produto (usado na home e no catálogo)
function criarCard(id) {
    const produto = PRODUTOS[id];

    const card = document.createElement("article");
    card.className = "produto";

    const imagem = document.createElement("img");
    imagem.src = fotoPrincipal(produto).replace("w=800", "w=600");
    imagem.alt = produto.nome;

    const titulo = document.createElement("h3");
    titulo.textContent = produto.nome;

    const preco = document.createElement("p");
    preco.textContent = formatarPreco(produto.preco);

    const link = document.createElement("a");
    link.className = "produto-link";
    link.href = "produto.html?produto=" + encodeURIComponent(id);
    link.textContent = "Ver produto";

    card.append(imagem, titulo, preco, link);
    return card;
}
