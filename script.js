// --- FUNÇÃO DE ROLAGEM SUAVE ---
// Garante a animação de rolagem independentemente das configurações do navegador/SO.
function rolagemSuave(selector, duration = 800) {
    const targetElement = document.querySelector(selector);
    if (!targetElement) return;

    const targetPosition = targetElement.getBoundingClientRect().top;
    const startPosition = window.pageYOffset;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = ease(timeElapsed, startPosition, targetPosition, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    // Função de easing para uma aceleração e desaceleração suave
    function ease(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
}

const iconesGenero = {
    'Todos': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"></path></svg>', // Livro aberto (marcador)
    'Clássico': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 4h2v5l-1-0.75L9 9V4zm9 16H6V4h1v9l3-2.25L13 13V4h5v16z"></path></svg>', // Livro antigo
    'Fantasia': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.37 14.12 9h6.88l-5.56 4.04 2.12 6.59L12 15.37l-5.56 4.26 2.12-6.59L3 9h6.88L12 2.37z"></path></svg>', // Estrela/Magia
    'Ficção Científica': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.01 2.01C6.49 2.01 2.02 6.48 2.02 12s4.47 9.99 9.99 9.99s9.99-4.47 9.99-9.99S17.53 2.01 12.01 2.01zm0 18c-4.41 0-7.99-3.58-7.99-7.99s3.58-7.99 7.99-7.99 7.99 3.58 7.99 7.99-3.58 7.99-7.99 7.99z"></path></svg>', // Planeta
    'Aventura': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v5h-2zm0 6h2v2h-2z"></path></svg>', // Bússola
    'Mistério': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path></svg>', // Lupa
    'Ficção Histórica': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15 1H9v2h6V1zm-4 13h2V8h-2v6zm8.03-6.61l1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42C16.07 4.74 14.12 4 12 4c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-2.12-.74-4.07-1.97-5.61zM12 20c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z"></path></svg>', // Relógio/Ampulheta
    'Infantojuvenil': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20 12c0-1.1-.9-2-2-2h-1V7c0-2.76-2.24-5-5-5S7 4.24 7 7v3H6c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-8zM9 7c0-1.66 1.34-3 3-3s3 1.34 3 3v3H9V7z"></path></svg>', // Bloco de brinquedo
    'Comédia': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"></path></svg>', // Rosto sorrindo
    'Romance': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg>' // Coração
};

let cardContainer = document.querySelector(".card-container");
let campoBusca = document.getElementById("campo-busca");
let genreContainer = document.getElementById("genero-container");
let dados = [];
let generoAtivo = ""; // Variável para rastrear o gênero selecionado

// Função para carregar os dados e iniciar a aplicação
async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
        popularCardsDeGenero(dados);
        iniciarBusca(); // Renderiza todos os livros inicialmente
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
        cardContainer.innerHTML = "<p style='grid-column: 1 / -1; text-align: center; padding: 2rem; font-size: 1.2rem;'>Erro ao carregar o catálogo de livros.</p>";
    }
}

// Função para popular os cards de gênero
function popularCardsDeGenero(livros) {
    const generos = [...new Set(livros.map(livro => livro.genero))].sort();
    
    // Adiciona o card "Todos"
    const cardTodos = criarCardDeGenero("Todos", "Todos os Gêneros");
    cardTodos.classList.add("active"); // Inicia com "Todos" ativo
    genreContainer.appendChild(cardTodos);

    generos.forEach(genero => {
        const card = criarCardDeGenero(genero, genero);
        genreContainer.appendChild(card);
    });
}

// Função auxiliar para criar um card de gênero
function criarCardDeGenero(genero, texto) {
    const card = document.createElement("div");
    card.classList.add("genero-card");
    card.setAttribute("data-genero", genero);
    card.onclick = () => selecionarGenero(genero, card);
 
    const iconeSVG = iconesGenero[genero] || iconesGenero['Todos']; // Usa um ícone padrão se não encontrar
    
    card.innerHTML = `
        <div class="genero-icon">
            ${iconeSVG}
        </div>
        <p>${texto}</p>
    `;
    return card;
}

// Função para selecionar um gênero e filtrar
function selecionarGenero(genero, elemento) {
    // Remove a classe 'active' de todos os cards
    document.querySelectorAll(".genero-card").forEach(card => {
        card.classList.remove("active");
    });

    // Adiciona a classe 'active' ao card selecionado
    elemento.classList.add("active");

    // Atualiza o gênero ativo
    generoAtivo = (genero === "Todos") ? "" : genero;

    // Dispara a busca
    iniciarBusca();
}

// Função principal de busca e filtragem
function iniciarBusca() {
    let termoBusca = campoBusca.value.toLowerCase().trim();

    let dadosFiltrados = dados.filter(livro => {
        // 1. Filtro de busca por texto (título ou autor)
        const matchBusca = livro.titulo.toLowerCase().includes(termoBusca) ||
                           livro.autor.toLowerCase().includes(termoBusca);

        // 2. Filtro por gênero
        const matchGenero = generoAtivo === "" || livro.genero === generoAtivo;

        return matchBusca && matchGenero;
    });

    renderizarCards(dadosFiltrados);
}

// Função para renderizar os cards (mantida a mesma)
function renderizarCards(livros) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes

    if (livros.length === 0) {
        cardContainer.innerHTML = "<p style='grid-column: 1 / -1; text-align: center; padding: 2rem; font-size: 1.2rem;'>Nenhum livro encontrado com o termo de busca e gênero selecionado.</p>";
        return;
    }

    for (const livro of livros) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <img src="${livro.imagem}" alt="Capa do livro ${livro.titulo}">
        <div class="card-content">
            <h2>${livro.titulo}</h2>
            <p class="card-author">${livro.autor} (${livro.ano})</p>
            <p class="card-description">${livro.descricao}</p>
            <div class="card-links">
                <a href="${livro.link1}" target="_blank">Amazon</a>
                <a href="${livro.link2}" target="_blank">Estante Virtual</a>
                <a href="${livro.link3}" target="_blank">Mercado Livre</a>
                <a href="${livro.link4}" target="_blank">Magazine Luiza</a>
            </div>
        </div>
        `;
        cardContainer.appendChild(article);
    }
}

// Inicia o carregamento dos dados quando a página é carregada
document.addEventListener("DOMContentLoaded", () => {
    // Carrega os dados dos livros
    carregarDados();

    // --- EVENT LISTENERS ---

    // Evento para buscar ao digitar no campo de texto
    campoBusca.addEventListener("input", iniciarBusca);

    // Evento para o clique no botão de busca
    const botaoBusca = document.getElementById('botao-busca');
    botaoBusca.addEventListener('click', () => {
        iniciarBusca();
        // Usa nossa nova função de rolagem suave
        rolagemSuave('#acervo');
    });

    // --- CÓDIGO DO MENU HAMBÚRGUER ---
    // Adicione o código do menu aqui dentro
    const menuToggle = document.getElementById('menu-toggle');
    const menuNav = document.getElementById('menu-nav');

    if (menuToggle && menuNav) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            menuNav.classList.toggle('active');
        });

        // Fecha o menu ao clicar em um link da navegação
        menuNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', (event) => {
                event.preventDefault(); // Impede o salto padrão do link
                const targetId = link.getAttribute('href'); // Pega o href (ex: #acervo)
                rolagemSuave(targetId); // Rola suavemente para o alvo
                menuToggle.classList.remove('active');
                menuNav.classList.remove('active');
            });
        });
    }
});