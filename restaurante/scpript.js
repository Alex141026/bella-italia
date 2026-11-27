/* BELLA ITALIA - JAVASCRIPT */

// Número de WhatsApp do restaurante.
// Substitua pelo número verdadeiro quando tiver.
const whatsapp = "5513999999999";

// PRODUTOS DO CARDÁPIO

const produtos = [
    {
        id: 1,
        nome: "Picanha na Brasa",
        categoria: "Pratos principais",
        descricao: "Picanha grelhada, arroz, farofa e vinagrete.",
        preco: 59.90,
        imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?w=700"
    },
    {
        id: 2,
        nome: "Feijoada Completa",
        categoria: "Pratos principais",
        descricao: "Feijoada tradicional com arroz, couve e farofa.",
        preco: 42.90,
        imagem: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
    },
    {
        id: 3,
        nome: "Frango Grelhado",
        categoria: "Pratos principais",
        descricao: "Frango grelhado acompanhado de arroz e legumes.",
        preco: 34.90,
        imagem: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=700"
    },
    {
        id: 4,
        nome: "Macarrão à Bolonhesa",
        categoria: "Massas",
        descricao: "Massa especial com molho bolonhesa artesanal.",
        preco: 32.90,
        imagem: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=700"
    },
    {
        id: 5,
        nome: "Lasanha Especial",
        categoria: "Massas",
        descricao: "Lasanha recheada com queijo e molho especial.",
        preco: 39.90,
        imagem: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=700"
    },
    {
        id: 6,
        nome: "Petit Gâteau",
        categoria: "Sobremesas",
        descricao: "Bolo de chocolate com recheio cremoso e sorvete.",
        preco: 22.90,
        imagem: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=700"
    },
    {
        id: 7,
        nome: "Pudim de Leite",
        categoria: "Sobremesas",
        descricao: "Pudim artesanal com calda de caramelo.",
        preco: 14.90,
        imagem: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=700"
    },
    {
        id: 8,
        nome: "Suco Natural",
        categoria: "Bebidas",
        descricao: "Suco natural de frutas, 500 ml.",
        preco: 9.90,
        imagem: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700"
    },
    {
        id: 9,
        nome: "Refrigerante",
        categoria: "Bebidas",
        descricao: "Refrigerante gelado, 350 ml.",
        preco: 7.00,
        imagem: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=700"
    }
];

// CARRINHO

let carrinho = [];

// ELEMENTOS DO HTML

const menuGrid = document.getElementById("menuGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartOverlay = document.getElementById("cartOverlay");

// FORMATAR PREÇOS

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// MOSTRAR CARDÁPIO

function mostrarProdutos(categoria = "Todos") {

    menuGrid.innerHTML = "";

    const filtrados = categoria === "Todos"
        ? produtos
        : produtos.filter(produto =>
            produto.categoria === categoria
        );

    filtrados.forEach(produto => {

        const card = document.createElement("article");

        card.className = "menu-card";

        const imagem = document.createElement("img");
        imagem.src = produto.imagem;
        imagem.alt = produto.nome;
        imagem.loading = "lazy";

        const info = document.createElement("div");
        info.className = "menu-info";

        const categoriaTexto = document.createElement("span");
        categoriaTexto.className = "menu-category";
        categoriaTexto.textContent = produto.categoria;

        const titulo = document.createElement("h3");
        titulo.textContent = produto.nome;

        const descricao = document.createElement("p");
        descricao.textContent = produto.descricao;

        const bottom = document.createElement("div");
        bottom.className = "menu-bottom";

        const preco = document.createElement("span");
        preco.className = "price";
        preco.textContent = formatarPreco(produto.preco);

        const botao = document.createElement("button");
        botao.className = "add-button";
        botao.textContent = "+ ADICIONAR";

        botao.addEventListener("click", () => {
            adicionarAoCarrinho(produto.id);
        });

        bottom.append(preco, botao);

        info.append(
            categoriaTexto,
            titulo,
            descricao,
            bottom
        );

        card.append(imagem, info);

        menuGrid.appendChild(card);

    });

}

// FILTRAR CATEGORIAS

document.querySelectorAll(".filter").forEach(botao => {

    botao.addEventListener("click", () => {

        document.querySelectorAll(".filter").forEach(item => {
            item.classList.remove("active");
        });

        botao.classList.add("active");

        mostrarProdutos(botao.dataset.category);

    });

});

// ADICIONAR AO CARRINHO

function adicionarAoCarrinho(id) {

    const produto = produtos.find(item => item.id === id);

    const existente = carrinho.find(item => item.id === id);

    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({
            ...produto,
            quantidade: 1
        });
    }

    atualizarCarrinho();

}

// REMOVER PRODUTO

function removerDoCarrinho(id) {

    carrinho = carrinho.filter(item => item.id !== id);

    atualizarCarrinho();

}

// ATUALIZAR CARRINHO

function atualizarCarrinho() {

    cartItems.innerHTML = "";

    let quantidadeTotal = 0;
    let valorTotal = 0;

    if (carrinho.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Seu carrinho está vazio.</p>';

    }

    carrinho.forEach(item => {

        quantidadeTotal += item.quantidade;

        valorTotal += item.preco * item.quantidade;

        const elemento = document.createElement("div");
        elemento.className = "cart-item";

        const informacoes = document.createElement("div");

        const nome = document.createElement("h4");
        nome.textContent = item.nome + " x" + item.quantidade;

        const preco = document.createElement("p");
        preco.textContent = formatarPreco(
            item.preco * item.quantidade
        );

        informacoes.append(nome, preco);

        const remover = document.createElement("button");
        remover.className = "remove-item";
        remover.textContent = "Remover";

        remover.addEventListener("click", () => {
            removerDoCarrinho(item.id);
        });

        elemento.append(informacoes, remover);

        cartItems.appendChild(elemento);

    });

    cartCount.textContent = quantidadeTotal;

    cartTotal.textContent = formatarPreco(valorTotal);

}

// ABRIR E FECHAR CARRINHO

document.getElementById("openCart").addEventListener("click", () => {
    cartOverlay.classList.add("show");
});

document.getElementById("closeCart").addEventListener("click", () => {
    cartOverlay.classList.remove("show");
});

cartOverlay.addEventListener("click", (event) => {

    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("show");
    }

});

// FINALIZAR PEDIDO NO WHATSAPP

document.getElementById("checkout").addEventListener("click", () => {

    if (carrinho.length === 0) {
        alert("Adicione algum produto ao seu carrinho primeiro!");
        return;
    }

    let mensagem = "Olá! Gostaria de fazer um pedido no Bella Itália:\n\n";

    carrinho.forEach(item => {

        mensagem +=
            `${item.quantidade}x ${item.nome} - ` +
            `${formatarPreco(item.preco * item.quantidade)}\n`;

    });

    const total = carrinho.reduce((soma, item) => {
        return soma + item.preco * item.quantidade;
    }, 0);

    mensagem += "\nTotal: " + formatarPreco(total);

    const link =
        "https://wa.me/" + whatsapp +
        "?text=" + encodeURIComponent(mensagem);

    window.open(link, "_blank");

});

// MENU PARA CELULARES

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {

    const aberto = nav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", aberto);

    menuToggle.textContent = aberto ? "✕" : "☰";

});

nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});

// INICIALIZAÇÃO

console.log("Produtos cadastrados:", produtos);
console.log("Área do cardápio:", menuGrid);
console.log("Botões de categoria:", document.querySelectorAll(".filter").length);

mostrarProdutos();
atualizarCarrinho();