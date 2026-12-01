
const WHATSAPP_LOJA = "5583994061784";
const NOME_LOJA = "Auto Peças Veloz";

// LISTA DE PRODUTOS
const produtos = [
    {
        id: 1,
        nome: "Vela de Ignição",
        categoria: "Carro",
        descricao: "Vela de ignição para motores flex, partida rápida e economia.",
        preco: 24.9,
        imagem: "https://blog.jocar.com.br/wp-content/uploads/2019/05/Velas-do-motor-e1524233094551-1400x788.jpg"
    },
    {
        id: 2,
        nome: "Pastilha de Freio Dianteira",
        categoria: "Carro",
        descricao: "Jogo com 4 pastilhas, frenagem segura e silenciosa.",
        preco: 89.9,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdCdzyysNqoJWD_IybS3D1qzTzBLVjFLq4yVOt15gngvuE-diopq38Egdx&s=10"
    },
    {
        id: 3,
        nome: "Filtro de Óleo",
        categoria: "Carro",
        descricao: "Filtra impurezas e protege o motor do seu carro.",
        preco: 29.9,
        imagem: "https://cdn.shoppub.io/cdn-cgi/image/w=1000,h=1000,q=80,f=auto/sermi/media/migration/029087d55c5a38d54dbcd38a5a16d4d90280053e/66620fada1c0c.jpg"
    },
    {
        id: 4,
        nome: "Lâmpada H4 (par)",
        categoria: "Carro",
        descricao: "Par de lâmpadas H4 para farol, luz branca e potente.",
        preco: 39.9,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyIDGr84ywlNoJTb8EdEKEqfD1JdIVAJ-ZyGvUB7FFOcIuoDAt7m19RDA7&s=10"
    },
    {
        id: 5,
        nome: "Kit Relação Moto",
        categoria: "Moto",
        descricao: "Corrente, coroa e pinhão para motos de 125 a 160cc.",
        preco: 149.9,
        imagem: "https://images.cws.digital/produtos/gg/96/96/kit-relacao-para-moto-yamaha-xtz-250-lander-2006-2008-7689696-1693485813045.png"
    },
    {
        id: 6,
        nome: "Pastilha de Freio Moto",
        categoria: "Moto",
        descricao: "Pastilha de freio para moto, ótima aderência.",
        preco: 54.9,
        imagem: "https://motobr.vtexassets.com/arquivos/ids/237748/Pastilha-Freio-Dianteira-Nx-350-Sahara-Nx-400-Falcon---Vaz.jpg?v=637932435612530000"
    },
    {
        id: 7,
        nome: "Cabo de Embreagem",
        categoria: "Moto",
        descricao: "Cabo de aço reforçado, acionamento suave.",
        preco: 32.9,
        imagem: "https://images.tcdn.com.br/img/img_prod/895069/cabo_embreagem_fazer_250_11487_1_247da0ec4313dbd218a82351062de304.png"
    },
    {
        id: 8,
        nome: "Óleo 20W50 Moto 1L",
        categoria: "Moto",
        descricao: "Óleo lubrificante para motos 4 tempos.",
        preco: 34.9,
        imagem: "https://http2.mlstatic.com/D_NQ_NP_2X_931066-MLA99408928782_112025-F-oleo-moto-20w50-mineral-para-motor-4-tempos-1-litro.webp"
    },
];

// VARIÁVEIS DO SISTEMA
let carrinho = [];
let produtoSelecionado = null;
let quantidade = 1;

// ELEMENTOS DO HTML
const listaProdutos = document.getElementById("lista-produtos");
const itensCarrinho = document.getElementById("itens-carrinho");
const contador = document.getElementById("contador");
const total = document.getElementById("total");
const avisoStorage = document.getElementById("aviso-storage");

const modalImagem = document.getElementById("modal-imagem");
const modalNome = document.getElementById("modal-nome");
const modalDescricao = document.getElementById("modal-descricao");
const modalPreco = document.getElementById("modal-preco");
const modalQtd = document.getElementById("modal-qtd");

const btnAdicionar = document.getElementById("btn-adicionar");
const btnRemover = document.getElementById("btn-remover");

const modal = new bootstrap.Modal(document.getElementById("modalProduto"));

// FORMATAR PREÇOS
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

// MOSTRAR PRODUTOS NA TELA
function renderizarProdutos() {
    listaProdutos.innerHTML = "";

    produtos.forEach((produto) => {
        listaProdutos.innerHTML += `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="card card-loja h-100" onclick="abrirModal(${produto.id})">

                    <img
                        class="card-img-top"
                        src="${produto.imagem}"
                        alt="${produto.nome}"
                    >

                    <div class="card-body">
                        <span class="categoria">${produto.categoria}</span>
                        <h5 class="card-title">${produto.nome}</h5>

                        <p class="card-text text-muted small">
                            ${produto.descricao}
                        </p>

                        <div class="d-flex justify-content-between align-items-center">
                            <span class="preco">
                                ${formatarPreco(produto.preco)}
                            </span>

                            <button class="btn-add" type="button">+</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
}

// ABRIR MODAL DO PRODUTO
function abrirModal(id) {
    produtoSelecionado = produtos.find((produto) => produto.id === id);

    if (!produtoSelecionado) return;

    quantidade = 1;

    modalImagem.src = produtoSelecionado.imagem;
    modalImagem.alt = produtoSelecionado.nome;
    modalNome.textContent = produtoSelecionado.nome;
    modalDescricao.textContent = produtoSelecionado.descricao;
    modalPreco.textContent = formatarPreco(produtoSelecionado.preco);

    atualizarModal();

    modal.show();
}

// ATUALIZAR INFORMAÇÕES DO MODAL
function atualizarModal() {
    modalQtd.textContent = quantidade;

    const subtotal = produtoSelecionado.preco * quantidade;

    btnAdicionar.textContent = `Adicionar ${formatarPreco(subtotal)}`;
}

// AUMENTAR QUANTIDADE NO MODAL
document.getElementById("btn-mais").addEventListener("click", () => {
    quantidade++;
    atualizarModal();
});

// DIMINUIR QUANTIDADE NO MODAL
document.getElementById("btn-menos").addEventListener("click", () => {
    if (quantidade > 1) {
        quantidade--;
        atualizarModal();
    }
});

// ADICIONAR PRODUTO AO CARRINHO
btnAdicionar.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    adicionarAoCarrinho(produtoSelecionado, quantidade);

    modal.hide();
});

// REMOVER PRODUTO DO CARRINHO PELO MODAL
btnRemover.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    removerDoCarrinho(produtoSelecionado.id);

    modal.hide();
});

// FUNÇÃO PARA ADICIONAR PRODUTO
function adicionarAoCarrinho(produto, qtd) {
    const item = carrinho.find((item) => item.id === produto.id);

    if (item) {
        item.quantidade += qtd;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            quantidade: qtd,
        });
    }

    atualizarCarrinho();
}

// ALTERAR QUANTIDADE DO PRODUTO NO CARRINHO
function alterarQuantidade(id, valor) {
    const item = carrinho.find((item) => item.id === id);

    if (!item) return;

    item.quantidade += valor;

    if (item.quantidade <= 0) {
        removerDoCarrinho(id);
    } else {
        atualizarCarrinho();
    }
}

// REMOVER PRODUTO DO CARRINHO
function removerDoCarrinho(id) {
    carrinho = carrinho.filter((item) => item.id !== id);

    atualizarCarrinho();
}

// MOSTRAR ITENS DO CARRINHO
function renderizarCarrinho() {
    itensCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = `
            <li class="text-center text-muted mt-5">
                Seu carrinho está vazio.
            </li>
        `;
    }

    carrinho.forEach((item) => {
        itensCarrinho.innerHTML += `
            <li class="item-carrinho">

                <img src="${item.imagem}" alt="${item.nome}">

                <div class="flex-grow-1">
                    <strong>${item.nome}</strong>

                    <div class="text-muted small">
                        ${formatarPreco(item.preco)}
                    </div>
                </div>

                <div class="quantidade">
                    <button class="btn-qtd" onclick="alterarQuantidade(${item.id}, -1)">-</button>
                    <span>${item.quantidade}</span>
                    <button class="btn-qtd" onclick="alterarQuantidade(${item.id}, 1)">+</button>
                </div>

                <button class="btn btn-sm text-danger" onclick="removerDoCarrinho(${item.id})">
                    <i class="bi bi-trash"></i>
                </button>

            </li>
        `;
    });

    // CALCULAR VALOR TOTAL
    const valorTotal = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

    // CALCULAR QUANTIDADE DE ITENS
    const totalItens = carrinho.reduce(
        (soma, item) => soma + item.quantidade,
        0
    );

    total.textContent = formatarPreco(valorTotal);
    contador.textContent = totalItens;
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    renderizarCarrinho();
    salvarCarrinho();
}

// LIMPAR CARRINHO
document.getElementById("btn-limpar").addEventListener("click", () => {
    carrinho = [];
    atualizarCarrinho();
});

// ===== BÔNUS: ENVIAR PEDIDO PARA O WHATSAPP =====

// 1) Reúne os dados do pedido e monta a mensagem de texto
function montarMensagemPedido() {
    let mensagem = `*Novo pedido - ${NOME_LOJA}*\n\n`;

    carrinho.forEach((item) => {
        const subtotal = item.preco * item.quantidade;
        mensagem += `• ${item.quantidade}x ${item.nome} - ${formatarPreco(subtotal)}\n`;
    });

    const valorTotal = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

    mensagem += `\n*Total: ${formatarPreco(valorTotal)}*`;

    return mensagem;
}

// 2) Gera o link wa.me com a mensagem já preenchida
function gerarLinkWhatsApp() {
    return `https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(montarMensagemPedido())}`;
}

// FINALIZAR PEDIDO
document.getElementById("btn-finalizar").addEventListener("click", () => {
    if (carrinho.length === 0) {
        alert("Adicione algum produto antes de finalizar!");
        return;
    }

    // Abre o WhatsApp com o pedido pronto
    window.open(gerarLinkWhatsApp(), "_blank");

    carrinho = [];
    atualizarCarrinho();
});

// SALVAR CARRINHO NO SQLITE (via servidor)
async function salvarCarrinho() {
    try {
        await fetch("/api/carrinho", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(carrinho),
        });
    } catch (erro) {
        console.error("Erro ao salvar o carrinho", erro);
    }
}

// CARREGAR CARRINHO SALVO
async function carregarCarrinho() {
    try {
        const resposta = await fetch("/api/carrinho");
        carrinho = await resposta.json();
        avisoStorage.textContent = "Salvando no SQLite (autopecas.db)";
    } catch (erro) {
        console.error("Erro ao carregar o carrinho", erro);
    }
}

carregarCarrinho().then(renderizarCarrinho);
renderizarProdutos();