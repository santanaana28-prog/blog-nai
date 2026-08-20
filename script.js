// ================================
// MODO ESCURO
// ================================

const temaBtn = document.getElementById("temaBtn");

temaBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        temaBtn.textContent = "☀️";

        localStorage.setItem("tema", "escuro");

    } else {

        temaBtn.textContent = "🌙";

        localStorage.setItem("tema", "claro");
    }
});


// Verifica o tema salvo
const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "escuro") {

    document.body.classList.add("dark");

    temaBtn.textContent = "☀️";
}


// ================================
// PESQUISA DE POSTS
// ================================

const campoBusca = document.getElementById("campoBusca");

const posts = document.querySelectorAll(".post");

campoBusca.addEventListener("input", function () {

    const pesquisa = campoBusca.value.toLowerCase();

    posts.forEach(function (post) {

        const texto = post.textContent.toLowerCase();

        if (texto.includes(pesquisa)) {

            post.style.display = "block";

        } else {

            post.style.display = "none";

        }

    });

});


// ================================
// BOTÃO "LEIA MAIS"
// ================================

const botoes = document.querySelectorAll(".lerMais");

botoes.forEach(function (botao) {

    botao.addEventListener("click", function () {

        const post = botao.closest(".post");

        const titulo = post.querySelector("h3").textContent;

        alert(
            "Você selecionou o post:\n\n" +
            titulo +
            "\n\nEm breve você poderá ler o artigo completo!"
        );

    });

});


// ================================
// FORMULÁRIO DE CONTATO
// ================================

const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    const nome = document.getElementById("nome").value;

    alert(
        "Obrigado, " +
        nome +
        "! Sua mensagem foi enviada com sucesso."
    );

    formulario.reset();

});