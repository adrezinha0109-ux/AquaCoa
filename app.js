const perguntas = [
    {
        pergunta: "O que é coagulação da água?",
        respostas: [
            "Processo de ferver água",
            "Processo de juntar partículas de sujeira",
            "Processo de congelar água"
        ],
        correta: 1
    },
    {
        pergunta: "Qual produto é usado na coagulação?",
        respostas: [
            "Açúcar",
            "Sal",
            "Sulfato de alumínio"
        ],
        correta: 2
    },
    {
        pergunta: "Onde a coagulação é usada?",
        respostas: [
            "Em estações de tratamento",
            "Em carros",
            "Em celulares"
        ],
        correta: 0
    },
    {
        pergunta: "Qual é a ordem correta das etapas após a coagulação?",
        respostas: [
            "Filtração, sedimentação e floculação",
            "Floculação, sedimentação e filtração",
            "Sedimentação, filtração e floculação"
        ],
        correta: 1
    },
    {
        pergunta: "O que acontece com as partículas sujas durante a coagulação?",
        respostas: [
            "Elas evaporam com o calor",
            "Elas se dissolvem na água",
            "Elas se agrupam em flocos maiores"
        ],
        correta: 2
    }
];

let atual = 0;
let pontos = 0;

function mostrarPergunta() {
    const perguntaEl = document.getElementById("pergunta");
    const respostasEl = document.getElementById("respostas");

    perguntaEl.textContent = perguntas[atual].pergunta;
    respostasEl.innerHTML = "";

    perguntas[atual].respostas.forEach((resposta, index) => {
        const btn = document.createElement("button");
        btn.textContent = resposta;
        btn.onclick = () => verificarResposta(index);
        respostasEl.appendChild(btn);
    });
}

function verificarResposta(index) {
    const botoes = document.querySelectorAll("#respostas button");

    botoes.forEach((btn, i) => {
        btn.disabled = true;
        btn.style.cursor = "default";

        if (i === index) {
            btn.classList.add("selecionada");
        }
    });

    if (index === perguntas[atual].correta) {
        pontos++;
    }
}

function proximaPergunta() {
    atual++;

    if (atual < perguntas.length) {
        mostrarPergunta();
    } else {
        let emoji = "";
        if (pontos === 5) emoji = "🎉";
        else if (pontos === 4) emoji = "👏";
        else if (pontos === 3) emoji = "👌";
        else emoji = "❌";

        document.getElementById("quiz-container").innerHTML =
            `<h3 style="font-family:'Nunito',sans-serif;font-size:1.6rem;font-weight:900;color:#023e8a;text-align:center;padding:28px 0;">
                ${emoji} Você acertou ${pontos} de ${perguntas.length}!
             </h3>`;
    }
}

mostrarPergunta();