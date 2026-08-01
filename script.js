const cabecalho =
    document.getElementById("cabecalho");

const botaoMenu =
    document.getElementById("botao-menu");

const menu =
    document.getElementById("menu");


// Cabeçalho ao rolar
window.addEventListener("scroll", function () {

    if (window.scrollY > 35) {

        cabecalho.classList.add("rolagem");

    } else {

        cabecalho.classList.remove("rolagem");

    }

});


// Menu mobile
botaoMenu.addEventListener("click", function () {

    const estaAberto =
        menu.classList.toggle("aberto");


    botaoMenu.classList.toggle(
        "aberto",
        estaAberto
    );


    document.body.classList.toggle(
        "bloqueado",
        estaAberto
    );


    botaoMenu.setAttribute(
        "aria-expanded",
        estaAberto
    );

});


document.querySelectorAll(".menu a").forEach(
    function (link) {

        link.addEventListener("click", function () {

            menu.classList.remove("aberto");

            botaoMenu.classList.remove("aberto");

            document.body.classList.remove(
                "bloqueado"
            );

        });

    }
);


// Animações ao rolar
const elementosAnimados =
    document.querySelectorAll(".animar");


const observadorAnimacoes =
    new IntersectionObserver(

        function (entradas) {

            entradas.forEach(function (entrada) {

                if (entrada.isIntersecting) {

                    entrada.target.classList.add(
                        "aparecer"
                    );

                    observadorAnimacoes.unobserve(
                        entrada.target
                    );

                }

            });

        },

        {
            threshold: 0.14
        }

    );


elementosAnimados.forEach(function (elemento) {

    observadorAnimacoes.observe(elemento);

});


// Dados específicos para cães e gatos
const dadosPets = {

    cachorro: {

        subtitulo:
            "CUIDADOS PARA CÃES",

        titulo:
            "Saúde, energia e bem-estar em todas as fases.",

        descricao:
            "Acompanhamento veterinário para filhotes, adultos e idosos, considerando rotina, comportamento e necessidades individuais.",

        servicos: [

            {
                icone: "✚",
                titulo: "Vacinação",
                texto: "Protocolos definidos conforme idade e rotina."
            },

            {
                icone: "♡",
                titulo: "Dermatologia",
                texto: "Avaliação de pele, pelagem e possíveis alergias."
            },

            {
                icone: "◇",
                titulo: "Exames",
                texto: "Apoio para prevenção, diagnóstico e tratamento."
            },

            {
                icone: "✦",
                titulo: "Ortopedia",
                texto: "Avaliação de mobilidade, articulações e ossos."
            },

            {
                icone: "✓",
                titulo: "Castração",
                texto: "Orientação, avaliação e acompanhamento cirúrgico."
            },

            {
                icone: "↗",
                titulo: "Check-up",
                texto: "Acompanhamento periódico da saúde do cão."
            }

        ]

    },

    gato: {

        subtitulo:
            "CUIDADOS PARA GATOS",

        titulo:
            "Atendimento tranquilo, respeitando o tempo do felino.",

        descricao:
            "Criamos uma experiência mais calma para reduzir estímulos, respeitar o comportamento e oferecer maior conforto durante a consulta.",

        servicos: [

            {
                icone: "♡",
                titulo: "Consulta felina",
                texto: "Atendimento adaptado ao comportamento dos gatos."
            },

            {
                icone: "✚",
                titulo: "Vacinação",
                texto: "Protocolos definidos para idade e estilo de vida."
            },

            {
                icone: "◇",
                titulo: "Controle renal",
                texto: "Acompanhamento preventivo, principalmente em idosos."
            },

            {
                icone: "✦",
                titulo: "Nutrição",
                texto: "Orientação alimentar de acordo com cada fase."
            },

            {
                icone: "✓",
                titulo: "Check-up",
                texto: "Avaliações periódicas para prevenção."
            },

            {
                icone: "↗",
                titulo: "Comportamento",
                texto: "Orientações para bem-estar e adaptação."
            }

        ]

    }

};


const botoesPet =
    document.querySelectorAll(".pet-botao");

const petSubtitulo =
    document.getElementById("pet-subtitulo");

const petTitulo =
    document.getElementById("pet-titulo");

const petDescricao =
    document.getElementById("pet-descricao");

const servicosPet =
    document.getElementById("servicos-pet");


function atualizarPet(tipoPet) {

    const dados =
        dadosPets[tipoPet];


    petSubtitulo.textContent =
        dados.subtitulo;


    petTitulo.textContent =
        dados.titulo;


    petDescricao.textContent =
        dados.descricao;


    servicosPet.innerHTML =
        dados.servicos
            .map(function (servico) {

                return `
                    <article class="servico-pet">

                        <span>
                            ${servico.icone}
                        </span>

                        <h4>
                            ${servico.titulo}
                        </h4>

                        <p>
                            ${servico.texto}
                        </p>

                    </article>
                `;

            })
            .join("");

}


botoesPet.forEach(function (botao) {

    botao.addEventListener("click", function () {

        botoesPet.forEach(function (item) {

            item.classList.remove("ativo");

        });


        botao.classList.add("ativo");


        atualizarPet(
            botao.dataset.pet
        );

    });

});


atualizarPet("cachorro");


// Linha do tempo
const etapas =
    document.querySelectorAll(".etapa");


etapas.forEach(function (etapa) {

    const botao =
        etapa.querySelector("button");


    botao.addEventListener("click", function () {

        const jaEstaAtiva =
            etapa.classList.contains("ativa");


        etapas.forEach(function (item) {

            item.classList.remove("ativa");

        });


        if (!jaEstaAtiva) {

            etapa.classList.add("ativa");

        }

    });

});


// Galeria com lightbox
const lightbox =
    document.getElementById("lightbox");

const imagemLightbox =
    document.getElementById("imagem-lightbox");

const fecharLightbox =
    document.getElementById("fechar-lightbox");


document.querySelectorAll(".foto").forEach(
    function (foto) {

        foto.addEventListener("click", function () {

            const imagem =
                foto.querySelector("img");


            imagemLightbox.src =
                imagem.src;


            lightbox.classList.add("aberto");

            document.body.classList.add(
                "bloqueado"
            );

        });

    }
);


function fecharGaleria() {

    lightbox.classList.remove("aberto");

    document.body.classList.remove(
        "bloqueado"
    );

}


fecharLightbox.addEventListener(
    "click",
    fecharGaleria
);


lightbox.addEventListener(
    "click",
    function (evento) {

        if (evento.target === lightbox) {

            fecharGaleria();

        }

    }
);


// Depoimentos
const depoimentos =
    document.querySelectorAll(".depoimento");

const botaoAnterior =
    document.getElementById(
        "depoimento-anterior"
    );

const botaoProximo =
    document.getElementById(
        "depoimento-proximo"
    );

let depoimentoAtual = 0;


function mostrarDepoimento(indice) {

    depoimentos.forEach(function (depoimento) {

        depoimento.classList.remove("ativo");

    });


    depoimentoAtual =
        (indice + depoimentos.length)
        % depoimentos.length;


    depoimentos[depoimentoAtual]
        .classList
        .add("ativo");

}


botaoAnterior.addEventListener(
    "click",
    function () {

        mostrarDepoimento(
            depoimentoAtual - 1
        );

    }
);


botaoProximo.addEventListener(
    "click",
    function () {

        mostrarDepoimento(
            depoimentoAtual + 1
        );

    }
);


// Troca automática de depoimentos
setInterval(function () {

    mostrarDepoimento(
        depoimentoAtual + 1
    );

}, 6500);


// Máscara de telefone
const campoTelefone =
    document.getElementById("telefone");


campoTelefone.addEventListener(
    "input",
    function () {

        let numero =
            campoTelefone.value
                .replace(/\D/g, "")
                .slice(0, 11);


        if (numero.length > 10) {

            numero = numero.replace(
                /^(\d{2})(\d{5})(\d{4})$/,
                "($1) $2-$3"
            );

        } else if (numero.length > 6) {

            numero = numero.replace(
                /^(\d{2})(\d{4})(\d{0,4})$/,
                "($1) $2-$3"
            );

        } else if (numero.length > 2) {

            numero = numero.replace(
                /^(\d{2})(\d+)/,
                "($1) $2"
            );

        }


        campoTelefone.value =
            numero;

    }
);


// Formulário integrado ao WhatsApp
const formulario =
    document.getElementById("formulario");


formulario.addEventListener(
    "submit",
    function (evento) {

        evento.preventDefault();


        const nomeTutor =
            document
                .getElementById("nome-tutor")
                .value
                .trim();


        const telefone =
            document
                .getElementById("telefone")
                .value
                .trim();


        const nomePet =
            document
                .getElementById("nome-pet")
                .value
                .trim();


        const tipoPet =
            document
                .getElementById("tipo-pet")
                .value;


        const idadePet =
            document
                .getElementById("idade-pet")
                .value
                .trim();


        const periodo =
            document
                .getElementById("periodo")
                .value;


        const servico =
            document
                .getElementById("servico")
                .value;


        if (!nomeTutor || !telefone || !nomePet) {

            alert(
                "Preencha seu nome, telefone e o nome do pet."
            );

            return;

        }


        const mensagem =
            `Olá! Gostaria de solicitar um agendamento na NinhoVet.` +
            `\n\nTutor: ${nomeTutor}` +
            `\nTelefone: ${telefone}` +
            `\nNome do pet: ${nomePet}` +
            `\nAnimal: ${tipoPet}` +
            `\nIdade: ${idadePet || "Não informada"}` +
            `\nMotivo do atendimento: ${servico}` +
            `\nMelhor período: ${periodo}`;


        const linkWhatsApp =
            "https://wa.me/5521996144335?text=" +
            encodeURIComponent(mensagem);


        window.open(
            linkWhatsApp,
            "_blank"
        );

    }
);


// Fechar lightbox com ESC
document.addEventListener(
    "keydown",
    function (evento) {

        if (evento.key === "Escape") {

            fecharGaleria();

        }

    }
);


// Ano automático
document.getElementById("ano").textContent =
    new Date().getFullYear();