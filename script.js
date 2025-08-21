const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "o que é reciclagem?",
        alternativas: [
            {
                texto: "é jogar lixo no chão",
                afirmacao: "Não sei muito bem o que é reciclagem"
            },
            {
                texto: "é jogar o lixo no lugar correto e saber separar",
                afirmacao: "tento fazer isso com frêquencia"
            }
        ]
    }
        {
        enunciado: "quais materiais podem ser reciclados?",
        alternativas: [
            {
                texto: "papelão sujo, metal pintado e óleos.",
                afirmacao: "não sei muito sobre o que pode ser reciclado."
            },
            {
                texto: "papel, garrafas pets, sacolas plásticas limpas e potes.",
                afirmacao: "tento o maxímo reciclar de forma correta."
            }
        ]
    },
    {
        enunciado: "como posso separar o lixo em casa?",
        alternativas: [
            {
                texto: "jogando lixo no quintal.",
                afirmacao: "foi assim que eu aprendi."
            },
            {
                texto: "separando os ôrganicos dos reciclados.",
                afirmacao: "foi assim que eu aprendi."
            }
        ]
    },
    ,
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2049...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
