document.addEventListener('DOMContentLoaded', () => {
    const botao = document.getElementById('btnGerar');
    const resultado = document.getElementById('resultado');

    const dicasSolo = [
        "🌱 Plantio Direto: Palhada sobre o solo que evita a erosão pela chuva e mantém a umidade.",
        "🔄 Rotação de Culturas: Alternar espécies de plantas para não esgotar os nutrientes do solo.",
        "📐 Curvas de Nível: Barreiras que reduzem a velocidade da água da chuva em terrenos inclinados.",
        "☘️ Adubação Verde: Cultivo de plantas que melhoram a fertilidade natural da terra.",
        "🌳 Integração Lavoura-Pecuária-Floresta (ILPF): Combina árvores, pastagem e lavoura no mesmo espaço."
    ];

    botao.addEventListener('click', () => {
        const indice = Math.floor(Math.random() * dicasSolo.length);
        resultado.innerHTML = dicasSolo[indice];
        resultado.classList.remove('hidden');
    });
});
