
const servicosEsquerda = [
    { icone: "🤠", nome: "Silhueta do Beto Carrero" },
    { icone: "🚻", nome: "Sanitário" },
    { icone: "👨‍👧", nome: "Sanitário Familiar" },
    { icone: "👶", nome: "Fraldário" },
    { icone: "$", nome: "Banco Bradesco" },
    { icone: "📷", nome: "Serviço de Fotos" },
    { icone: "♿", nome: "Cadeira de Rodas" },
    { icone: "➕", nome: "Farmácia / Ambulatório" }
];

const servicosDireita = [
    { icone: "🔑", nome: "Guarda-volumes" },
    { icone: "🛵", nome: "Scooter Vip e Carrinhos de Bebê" },
    { icone: "🍴", nome: "Alimentação" },
    { icone: "🍿", nome: "Pipoca" },
    { icone: "🍦", nome: "Sobremesas" },
    { icone: "🎟️", nome: "Bilheterias" },
    { icone: "🔌", nome: "Totem de Recarga" }
];

const atracoesAltura = [
    { codigo: "C5", nome: "Montanha-russa Dum-Dum", altura: "0,80m", cor: "#75451F" },
    { codigo: "C2", nome: "Raskapuska", altura: "0,80m", cor: "#75451F" },
    { codigo: "C4", nome: "Betinho Carrero 2D", altura: "1,10m", cor: "#75451F" },
    { codigo: "C15", nome: "Rebuliço", altura: "1,20m", cor: "#75451F" },

    { codigo: "N4", nome: "Super Soaker Splash", altura: "0,90m", cor: "#17243B" },
    { codigo: "N1", nome: "Spin Blast", altura: "1,20m", cor: "#17243B" },

    { codigo: "H4", nome: "Hot Wheels Turbo Drive", altura: "0,95m", cor: "#F5D900" },
    { codigo: "H2", nome: "Hot Wheels Big Drop", altura: "1,30m", cor: "#F5D900" },

    { codigo: "G1", nome: "Tigor Mountain", altura: "0,95m", cor: "#F28C00" },
    { codigo: "M5", nome: "Madagascar Crazy River Adventure!", altura: "1,05m", cor: "#F28C00" },
    { codigo: "G4", nome: "Autopista", altura: "1,10m", cor: "#F28C00" },

    { codigo: "P2", nome: "Barco Pirata", altura: "1,20m", cor: "#762A8D" },

    { codigo: "R4", nome: "Star Mountain", altura: "1,20m", cor: "#D71920" },
    { codigo: "R7", nome: "FireWhip", altura: "1,30m", cor: "#D71920" },
    { codigo: "R9", nome: "Tchibum", altura: "1,30m", cor: "#D71920" }
];

const iconesImportantes = [
    {
        icone: "show",
        nome: "Show",
        descricao: "Indica os shows do parque."
    },
    {
        icone: "dinomagic",
        nome: "Percurso DinoMagic",
        descricao: "Indica o Percurso DinoMagic."
    },
    {
        icone: "altura",
        nome: "Restrição de altura",
        descricao: "Atrações com restrição de altura mínima e máxima."
    },
    {
        icone: "pago",
        nome: "Atrações pagas separadamente",
        descricao: "Indica atrações que precisam ser pagas separadamente."
    },
    {
        icone: "restricao",
        nome: "Atenção às restrições",
        descricao: "Brinquedos proibidos para cardíacos, gestantes ou pessoas com problemas relacionados a emoções fortes. Fique atento às orientações ao ingressar em cada brinquedo."
    },
    {
        icone: "horario",
        nome: "Verifique o horário",
        descricao: "Verifique o horário na atração."
    },
    {
        icone: "criancas",
        nome: "Brinquedos para crianças",
        descricao: "Indica brinquedos para crianças."
    }
];


const dadosParque = {
    P: {
        nome: "Ilha dos Piratas",
        codigo: "P",
        cor: "Roxo / Lilás",
        descricao: "Uma área temática de aventura e exploração, com atrações inspiradas no universo dos piratas.",
        atracoes: [
            "Ponto Naval",
            "Barco Pirata",
            "Casa do Projeto Tamar",
            "Experiência: Passeio de Helicóptero"
        ]
    },

    T: {
        nome: "Triplikland",
        codigo: "T",
        cor: "Rosa",
        descricao: "Uma área divertida com atrações para toda a família e especialmente para os pequenos.",
        atracoes: [
            "Rede-gigante",
            "Xícaras Malucas",
            "Loja da Turma da Luluzinha",
            "Baby Elefante"
        ]
    },

    G: {
        nome: "Vila Germânica",
        codigo: "G",
        cor: "Amarelo",
        descricao: "Uma área temática com atrações, encontros com personagens, lojas e experiências para os visitantes.",
        atracoes: [
            "Tigor Mountain",
            "Leander's Süß & Fritas",
            "Carrossel Veneziano",
            "Autopista",
            "Encontre e Direte",
            "Encontre o Trolls",
            "Encontre o Bob Esponja",
            "Mundo dos Cavalos"
        ]
    },

    A: {
        nome: "Avenida das Nações",
        codigo: "A",
        cor: "Azul",
        descricao: "Uma área de entrada e convivência, com atrações, eventos, esculturas e pontos de encontro.",
        atracoes: [
            "Castelo das Nações",
            "Carrossel",
            "Esculturas Roberto Burton",
            "Ponto de Encontro",
            "Praça de Eventos",
            "Encontre o Megamente"
        ]
    },

    C: {
        nome: "Cowboyland",
        codigo: "C",
        cor: "Laranja",
        descricao: "Uma área inspirada no Velho Oeste, com atrações, shows, restaurantes e experiências temáticas.",
        atracoes: [
            "Teatro Acqua",
            "Encontro e Tomo do Betinho",
            "Betinho Carrero",
            "Montanha-russa Dum-Dum",
            "Shooting Gallery (Tiro ao Alvo)",
            "Lanchonete The Central Burger",
            "Lanchonete Billy the Best",
            "Lanchonete Hungry Dogs",
            "Lanchonete Pastel de Feira",
            "Restaurante Casa do Monstro",
            "Lanchonete Pizza Hut",
            "Chapéu o Beto Carrero",
            "Sobremesas",
            "Lanchonete X-A",
            "Memorial Beto Carrero",
            "Show O Sonho do Cowboy",
            "Aldeia Indígena",
            "Fort Alamo",
            "Cemitério"
        ]
    },

    N: {
        nome: "Nerd Planet",
        codigo: "N",
        cor: "Azul Escuro",
        descricao: "Uma área temática dedicada ao universo da diversão e da cultura nerd.",
        atracoes: [
            "Spin Blast",
            "Nerd Shop",
            "Nerd Lanches",
            "Super Soaker Splash",
            "Sobremesas",
            "Lanchonete Burger Mania"
        ]
    },

    M: {
        nome: "Madagascar",
        codigo: "M",
        cor: "Laranja Escuro",
        descricao: "Uma área temática inspirada no mundo de Madagascar, com atrações e encontros com personagens.",
        atracoes: [
            "Madagascar Circus Show",
            "Zaragosa's Hungry Wagon",
            "Cirrus Plaza",
            "Encontro com Personagens",
            "Madagascar Crazy River Adventure",
            "Chimp's Bazar Sorvetes",
            "Sobremesas"
        ]
    },

    R: {
        nome: "Aventura Radical",
        codigo: "R",
        cor: "Vermelho",
        descricao: "Uma área para quem gosta de emoção, aventura e atrações radicais.",
        atracoes: [
            "Target Games",
            "Portal da Escuridão",
            "Lanchonete Natural Hits",
            "Star Mountain",
            "Lanchonete Vira México",
            "Loja Fei Fei",
            "FireWhip",
            "Lanchonete Trolls",
            "Tchibum"
        ]
    },

    H: {
        nome: "Hot Wheels",
        codigo: "H",
        cor: "Vermelho Claro / Vinho",
        descricao: "Uma área inspirada no universo Hot Wheels, com atrações e espetáculos cheios de velocidade.",
        atracoes: [
            "Sobremesas",
            "Produtos Beto Carrero",
            "Hot Wheels Big Drop",
            "Hot Wheels Extreme Kids",
            "Hot Wheels Turbo Drive",
            "Loja Hot Wheels",
            "Lanchonete Hot Wheels",
            "Hot Wheels Epic Show"
        ]
    },

    F: {
        nome: "Terra da Fantasia",
        codigo: "F",
        cor: "Azul Claro",
        descricao: "Uma área temática de fantasia, passeios e aventuras para toda a família.",
        atracoes: [
            "Loja Bibi",
            "Estação João A. de Queiroz",
            "Casa de Beto Carrero",
            "Assalto ao Trem",
            "Caverna dos Dinossauros"
        ]
    }
};


const botoesAreas = {
    0: "F",
    1: "G",
    2: "G",
    3: "G",
    4: "C",
    5: "C",
    6: "M",
    7: "M",
    8: "M",
    9: "H",
    10: "P",
    11: "F",
    12: "A",
    13: "M",
    14: "C",
    15: "A",
    16: "H",
    17: "H",
    18: "R",
    19: "A",
    20: "N",
    21: "F",
    22: "N",
};


const nomesBotoes = {
    0: "Terra da Fantasia",
    1: "Shrek",
    2: "Bob Esponja",
    3: "Ponto do mapa 3",
    4: "Betinho",
    5: "Reboliço",
    6: "Madagascar Circus Show",
    7: "Madagascar",
    8: "Madagascar Crazy River Adventure",
    9: "Hot Wheels Big Drop",
    10: "Casa do Projeto Tamar",
    11: "Área Trolls",
    12: " Trolls",
    13: "Madagascar",
    14: "Cowboyland",
    15: "Megamente",
    16: "Hot Wheels Epic Show",
    17: "Hot Wheels Turbo Drive",
    18: "Aventura Radical",
    19: "Kung Fu Panda",
    20: "Nerf Mania",
    21: "Terra da Fantasia",
};


function buscarAtracaoOuArea(valor) {
    if (valor === undefined || valor === null) {
        return null;
    }

    const pesquisa = String(valor).trim();

    if (dadosParque[pesquisa]) {
        return dadosParque[pesquisa];
    }

    for (const codigo in dadosParque) {
        const area = dadosParque[codigo];

        if (area.nome.toLowerCase() === pesquisa.toLowerCase()) {
            return area;
        }

        const encontrouAtracao = area.atracoes.some(
            atracao => atracao.toLowerCase() === pesquisa.toLowerCase()
        );

        if (encontrouAtracao) {
            return area;
        }
    }

    return null;
}


function prepararModal() {
    const janela = document.getElementById("janela-atracao");

    if (!janela) {
        console.error("Não foi encontrado o elemento #janela-atracao no HTML.");
        return false;
    }

    const conteudo = janela.querySelector(".modal-conteudo");

    if (!conteudo) {
        console.error("Não foi encontrado .modal-conteudo.");
        return false;
    }

    if (!document.getElementById("codigo-atracao")) {
        const codigo = document.createElement("p");
        codigo.id = "codigo-atracao";
        conteudo.appendChild(codigo);
    }

    if (!document.getElementById("cor-atracao")) {
        const cor = document.createElement("p");
        cor.id = "cor-atracao";
        conteudo.appendChild(cor);
    }

    if (!document.getElementById("lista-atracoes")) {
        const lista = document.createElement("ul");
        lista.id = "lista-atracoes";
        conteudo.appendChild(lista);
    }

    return true;
}


function clik_atracao(elementoOuValor) {
    let numero = elementoOuValor;

    if (elementoOuValor && typeof elementoOuValor === "object") {
        numero =
            elementoOuValor.value ||
            elementoOuValor.dataset.codigo ||
            elementoOuValor.dataset.item ||
            elementoOuValor.textContent.trim();
    }

    numero = String(numero ?? "").trim();
    console.log(numero);

    const codigoArea = botoesAreas[numero];

    const area = codigoArea
        ? dadosParque[codigoArea]
        : buscarAtracaoOuArea(numero);

    if (!area) {
        console.error("Não foi encontrada uma área para o botão:", numero);
        return;
    }

    if (!prepararModal()) {
        return;
    }

    const janela = document.getElementById("janela-atracao");
    const titulo = document.getElementById("titulo-atracao");
    const codigo = document.getElementById("codigo-atracao");
    const cor = document.getElementById("cor-atracao");
    const descricao = document.getElementById("descricao-atracao");
    const lista = document.getElementById("lista-atracoes");

    const nomeBotao = nomesBotoes[numero];

    console.log(numero);
    console.log(titulo);
    console.log(nomeBotao);
    console.log(area);

    if (titulo) {
        titulo.textContent = nomeBotao || area.nome;
    }

    if (codigo) {
        codigo.textContent = "Código da área: " + area.codigo;
    }

    if (cor) {
        cor.textContent = "Cor da área: " + area.cor;
    }

    if (descricao) {
        descricao.textContent = area.descricao;
    }

    if (lista) {
        lista.replaceChildren();

        area.atracoes.forEach(function (atracao) {
            const item = document.createElement("li");
            item.textContent = atracao;
            lista.appendChild(item);
        });
    }

    janela.style.display = "flex";
    janela.setAttribute("aria-hidden", "false");

    try {
        localStorage.setItem(
            "ultimaAreaSelecionada",
            JSON.stringify({
                numeroBotao: numero,
                codigo: area.codigo,
                nome: area.nome
            })
        );
    } catch (erro) {
        console.warn("Não foi possível salvar a área no navegador:", erro);
    }

    console.log("Área selecionada:", area.nome);
    console.log(elementoOuValor);
}


function fecharJanela() {
    const janela = document.getElementById("janela-atracao");

    if (janela) {
        janela.style.display = "none";
        janela.setAttribute("aria-hidden", "true");
    }
}


document.addEventListener("click", function (evento) {
    const janela = document.getElementById("janela-atracao");

    if (!janela) {
        return;
    }

    if (evento.target === janela) {
        fecharJanela();
    }
});


document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
        fecharJanela();
    }
});


function abrir_mapa() {
    window.open(
        "../mapa.html",
        "_blank"
    );
}


document.addEventListener("DOMContentLoaded", function () {
    const mapa = document.getElementById("div-mapa");

    if (mapa) {
        mapa.addEventListener("click", function (evento) {

            if (
                evento.target instanceof Element &&
                evento.target.closest(".btn-atracoes")
            ) {
                return;
            }

            const retangulo = mapa.getBoundingClientRect();

            const x = evento.clientX - retangulo.left;
            const y = evento.clientY - retangulo.top;

            const porcentagemX = (x / retangulo.width) * 100;
            const porcentagemY = (y / retangulo.height) * 100;

            console.log(
                "Posição no mapa:",
                "top:",
                porcentagemY.toFixed(2) + "%",
                "left:",
                porcentagemX.toFixed(2) + "%"
            );
        });
    }
});


function clik_inportantes() {
    document.getElementById("janela-info").style.display = "flex";
    document.getElementById("janela-info").setAttribute("aria-hidden", "false");
}


function fechar() {
    document.getElementById("janela-info").style.display = "none";
    document.getElementById("janela-info").setAttribute("aria-hidden", "true");
}


function clik_altura() {
    document.getElementById("janela-altura").style.display = "flex";
    document.getElementById("janela-altura").setAttribute("aria-hidden", "false");
}


function fecharAltura() {
    document.getElementById("janela-altura").style.display = "none";
    document.getElementById("janela-altura").setAttribute("aria-hidden", "true");
}


function clik_servicos() {
    document.getElementById("janela-servicos").style.display = "flex";
    document.getElementById("janela-servicos").setAttribute("aria-hidden", "false");
}


function fecharServicos() {
    document.getElementById("janela-servicos").style.display = "none";
    document.getElementById("janela-servicos").setAttribute("aria-hidden", "true");
}




function carregarIconesImportantes() {
    const lista = document.getElementById("lista-info");

    if (!lista) {
        console.error("Elemento lista-info não encontrado no HTML.");
        return;
    }

    lista.innerHTML = "";

    iconesImportantes.forEach(item => {
        const li = document.createElement("li");

        const nome = document.createElement("strong");
        nome.textContent = item.nome;

        const descricao = document.createElement("p");
        descricao.textContent = item.descricao;

        li.appendChild(nome);
        li.appendChild(descricao);

        lista.appendChild(li);
    });
}




function carregarAtracoesAltura() {
    const lista = document.getElementById("lista-altura");

    if (!lista) {
        console.error("Elemento lista-altura não encontrado no HTML.");
        return;
    }

    lista.innerHTML = "";

    atracoesAltura.forEach(item => {
        const li = document.createElement("li");

        const codigo = document.createElement("span");
        codigo.textContent = item.codigo;

        codigo.style.backgroundColor = item.cor;
        codigo.style.color = "#ffffff";
        codigo.style.padding = "4px 9px";
        codigo.style.borderRadius = "20px";
        codigo.style.fontWeight = "bold";
        codigo.style.display = "inline-block";
        codigo.style.marginRight = "8px";

        const nome = document.createElement("strong");
        nome.textContent = item.nome;

        const altura = document.createElement("span");
        altura.textContent = " - " + item.altura;

        li.appendChild(codigo);
        li.appendChild(nome);
        li.appendChild(altura);

        lista.appendChild(li);
    });
}




function carregarServicos() {
    const listaEsquerda = document.getElementById("lista-servicos-esquerda");
    const listaDireita = document.getElementById("lista-servicos-direita");

    if (!listaEsquerda || !listaDireita) {
        console.error("Listas de serviços não encontradas no HTML.");
        return;
    }

    listaEsquerda.innerHTML = "";
    listaDireita.innerHTML = "";

    servicosEsquerda.forEach(item => {
        const li = document.createElement("li");

        const icone = document.createElement("span");
        icone.textContent = item.icone;

        const nome = document.createElement("span");
        nome.textContent = " " + item.nome;

        li.appendChild(icone);
        li.appendChild(nome);

        listaEsquerda.appendChild(li);
    });

    servicosDireita.forEach(item => {
        const li = document.createElement("li");

        const icone = document.createElement("span");
        icone.textContent = item.icone;

        const nome = document.createElement("span");
        nome.textContent = " " + item.nome;

        li.appendChild(icone);
        li.appendChild(nome);

        listaDireita.appendChild(li);
    });
}




document.addEventListener("click", function (evento) {
    if (!(evento.target instanceof Element)) {
        return;
    }

    const botao = evento.target.closest("button");

    if (!botao) {
        return;
    }

    if (botao.id === "btn-icones_inportantes") {
        carregarIconesImportantes();
    }

    if (botao.id === "btn-altura-minima") {
        carregarAtracoesAltura();
    }

    if (botao.id === "btn-servicos") {
        carregarServicos();
    }

}, true);
