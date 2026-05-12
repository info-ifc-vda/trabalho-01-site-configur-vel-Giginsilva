//Fiz a primeira e a terceira função com uso de IA
let index = 0;

function moveSlide(step) {
    const slider = document.getElementById('slider');
    const slides = document.querySelectorAll('.carousel-slide img');
    const totalSlides = slides.length;

    // Atualiza o índice
    index += step;

    // Se passar da última, volta para a primeira
    if (index >= totalSlides) {
        index = 0;
    }
    // Se for antes da primeira, vai para a última
    if (index < 0) {
        index = totalSlides - 1;
    }

    // Calcula o deslocamento em porcentagem
    const offset = -index * 100;
    slider.style.transform = `translateX(${offset}%)`;
}


function alterarCor() {
    const cor = document.getElementById("cor");
    const elementosNavFooter = document.querySelectorAll(".minha-nav-footer");
    const botao1 = document.getElementById("botao1");
    const botao2 = document.getElementById("botao2");
    const botao3 = document.getElementById("botao3");
    if (botao1.textContent == "Modo Escuro") {
        botao1.textContent = "Modo Claro";
        cor.classList.remove("bg-color-light");
        cor.classList.add("bg-color-dark");
        botao1.classList.add("bg-color-dark");
        botao1.classList.remove("bg-color-light");
        botao2.classList.add("bg-color-dark");
        botao2.classList.remove("bg-color-light");
        botao3.classList.add("bg-color-dark");
        botao3.classList.remove("bg-color-light");
        elementosNavFooter.forEach(el => {
            el.classList.remove("nav-light-color");
            el.classList.add("nav-dark-color");
        });
    } else {
        botao1.textContent = "Modo Escuro";
        cor.classList.remove("bg-color-dark");
        cor.classList.add("bg-color-light");
        botao1.classList.remove("bg-color-dark");
        botao1.classList.add("bg-color-light");
        botao2.classList.remove("bg-color-dark");
        botao2.classList.add("bg-color-light");
        botao3.classList.remove("bg-color-dark");
        botao3.classList.add("bg-color-light");
        elementosNavFooter.forEach(el => {
            el.classList.remove("nav-dark-color");
            el.classList.add("nav-light-color");
        });
    }
}

function alterarFonte(delta) {
    const corpo = document.body;
    let tamanhoAtual = window.getComputedStyle(corpo).fontSize;
    let novoTamanho = parseFloat(tamanhoAtual) + delta;

    corpo.style.fontSize = novoTamanho + "px";
}