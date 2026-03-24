// Função para navegar entre as "páginas"
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// Lógica do Simulador
const tempInput = document.getElementById('temp');
const arInput = document.getElementById('ar');
const soloInput = document.getElementById('solo');

const statusBox = document.getElementById('status-box');

function atualizarSimulacao() {
    const t = tempInput.value;
    const a = arInput.value;
    const s = soloInput.value;

    // Atualiza os números na tela
    document.getElementById('val-temp').innerText = t;
    document.getElementById('val-ar').innerText = a;
    document.getElementById('val-solo').innerText = s;

    // Lógica de saúde do morango
    let mensagem = "";
    let cor = "";

    if (t >= 18 && t <= 25 && a >= 50 && a <= 70 && s >= 40 && s <= 60) {
        mensagem = "🍓 Condições Ideais! O morango está crescendo de forma sustentável.";
        cor = "#dff9fb";
        statusBox.style.color = "#27ae60";
    } else if (t > 30 || s < 20) {
        mensagem = "⚠️ Alerta! Estresse hídrico/térmico detectado. Risco de perda de safra.";
        cor = "#fab1a0";
        statusBox.style.color = "#d63031";
    } else {
        mensagem = "⚖️ Equilíbrio instável. Ajuste os parâmetros para otimizar a produção.";
        cor = "#ffeaa7";
        statusBox.style.color = "#d35400";
    }

    statusBox.innerText = mensagem;
    statusBox.style.backgroundColor = cor;
}

// Escutando as mudanças nos sliders
[tempInput, arInput, soloInput].forEach(input => {
    input.addEventListener('input', atualizarSimulacao);
});

// Inicia o simulador com os valores padrão
atualizarSimulacao();