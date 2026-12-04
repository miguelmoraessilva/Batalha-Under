const evento = {
    nome: "Batalha Under",
    local: "Praça da Matriz",
    endereco: "Praça da Matriz Julieta Tolesano"
};

const dias = [
    { dia: "Sábado",  data: "05/12", hora: "19h00", titulo: "Batalha Aberta",       desc: "Inscrições na hora. Quem chegar primeiro rima primeiro.", destaque: true },
    { dia: "Sábado",  data: "12/12", hora: "18h30", titulo: "Batalha de Sangue",    desc: "Confronto direto, 45 segundos por rodada." },
    { dia: "Sábado",  data: "19/12", hora: "20h00", titulo: "Final do Ano",         desc: "Os 8 melhores do ano disputam a coroa." },
    { dia: "Domingo", data: "20/12", hora: "16h00", titulo: "Roda Cultural",        desc: "Freestyle livre, DJ e grafite ao vivo." }
];

const mcs = [
    { nome: "MC Sombra",       cidade: "Zona Norte",  estilo: "Punchline pesada",   icone: "🧢" },
    { nome: "Lady Verso",      cidade: "Centro",      estilo: "Rima técnica",       icone: "👑" },
    { nome: "Dj Tijolão MC",   cidade: "Vila Nova",   estilo: "Humor e improviso",  icone: "🧱" },
    { nome: "Rafa Cinzento",   cidade: "Zona Sul",    estilo: "Flow acelerado",     icone: "🎧" },
    { nome: "MC Pixo",         cidade: "Bairro Alto", estilo: "Crítica social",     icone: "🎨" },
    { nome: "Nega Rimadora",   cidade: "Centro",      estilo: "Rima de resistência", icone: "🔥" }
];

/* Cada frame tem: id, título do botão, imagem e função que monta o conteúdo */
const frames = [
    {
        id: "horarios",
        botao: "Dias e Horários",
        imagem: "img/horarios.png",
        titulo: "Dias e Horários",
        texto: "Confira a agenda das próximas batalhas."
    },
    {
        id: "local",
        botao: "Local",
        imagem: "img/local.png",
        titulo: "Local",
        texto: "Todo mundo se encontra no coração da cidade."
    },
    {
        id: "mcs",
        botao: "MCs Confirmados",
        imagem: "img/mcs.png",
        titulo: "MCs Confirmados",
        texto: "Esses já garantiram presença no microfone."
    }
];

/* ---------- 2. FUNÇÕES QUE MONTAM O CONTEÚDO DE CADA FRAME ---------- */
function conteudoHorarios() {
    return `<div class="cards-container">` + dias.map(d => `
        <article class="card ${d.destaque ? "card-destaque" : ""}">
            <div class="card-icone">📅</div>
            <h3>${d.titulo}</h3>
            <p>${d.desc}</p>
            <span class="preco">${d.dia}, ${d.data} às ${d.hora}</span>
        </article>`).join("") + `</div>`;
}

function conteudoLocal() {
    const busca = encodeURIComponent(evento.endereco);
    return `
        <div class="cards-container">
            <article class="card card-destaque">
                <div class="card-icone">📍</div>
                <h3>${evento.local}</h3>
                <p>${evento.endereco}</p>
                <span class="preco">Entrada gratuita</span>
            </article>
            <article class="card">
                <div class="card-icone">🚌</div>
                <h3>Como chegar</h3>
                <p>Ponto de ônibus a 1 quadra e estacionamento no entorno da praça.</p>
                <a class="btn-primario"
                   href="https://www.google.com/maps/search/?api=1&query=${busca}"
                   target="_blank" rel="noopener">Abrir no mapa</a>
            </article>
        </div>`;
}

function conteudoMcs() {
    return `<div class="cards-container">` + mcs.map((m, i) => `
        <article class="card ${i === 0 ? "card-destaque" : ""}">
            <div class="card-icone">${m.icone}</div>
            <h3>${m.nome}</h3>
            <p>${m.estilo}</p>
            <span class="preco">${m.cidade}</span>
        </article>`).join("") + `</div>`;
}

const montadores = { horarios: conteudoHorarios, local: conteudoLocal, mcs: conteudoMcs };

/* ---------- 3. BOTÕES COM IMAGEM (rolam a página até o frame) ---------- */
const areaBotoes = document.getElementById("botoes");
const areaFrames = document.getElementById("frames-lista");

function criarBotoes() {
    frames.forEach(f => {
        const btn = document.createElement("a");
        btn.className = "btn-frame";
        btn.href = "#frame-" + f.id;
        btn.dataset.id = f.id;
        btn.innerHTML = `<img src="${f.imagem}" alt=""><span>${f.botao}</span>`;
        areaBotoes.appendChild(btn);
    });
}

/* ---------- 4. FRAMES UM EMBAIXO DO OUTRO ---------- */
function criarFrames() {
    areaFrames.innerHTML = frames.map(f => `
        <section id="frame-${f.id}" class="frame">
            <div class="frame-topo">
                <img src="${f.imagem}" alt="${f.titulo}">
                <div>
                    <h3>${f.titulo}</h3>
                    <p>${f.texto}</p>
                </div>
            </div>
            ${montadores[f.id]()}
        </section>`).join("");
}

/* ---------- 5. DESTACA O BOTÃO DO FRAME QUE ESTÁ NA TELA ---------- */
function observarRolagem() {
    const obs = new IntersectionObserver(entradas => {
        entradas.forEach(e => {
            if (e.isIntersecting) {
                const id = e.target.id.replace("frame-", "");
                document.querySelectorAll(".btn-frame").forEach(b => {
                    b.classList.toggle("ativo", b.dataset.id === id);
                });
            }
        });
    }, { rootMargin: "-40% 0px -50% 0px" });
    document.querySelectorAll(".frame").forEach(el => obs.observe(el));
}

/* ---------- 6. INICIALIZAÇÃO ---------- */
document.addEventListener("DOMContentLoaded", () => {
    criarBotoes();
    criarFrames();
    observarRolagem();
});
