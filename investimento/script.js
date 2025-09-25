document.getElementById('calcularBtn').addEventListener('click', function() {
    const capital = parseFloat(document.getElementById('capital').value);
    const taxa = parseFloat(document.getElementById('taxa').value);
    const tempo = parseInt(document.getElementById('tempo').value);
    const resultadoDiv = document.getElementById('resultado');

    // Validação de inputs
    if (isNaN(capital) || capital <= 0 ||
        isNaN(taxa) || isNaN(tempo) || tempo <= 0) {
        resultadoDiv.innerHTML = "Por favor, insira valores válidos.";
        return;
    }

    const i = taxa / 100;
    let montante = capital;
    let montantes = [montante.toFixed(2)];
    let meses = [0];

    // Calcula mês a mês
    for (let t = 1; t <= tempo; t++) {
        montante = montante * (1 + i);
        montantes.push(montante.toFixed(2));
        meses.push(t);
    }

    // Montante final formatado em pt-BR
    resultadoDiv.innerHTML = `Montante final após ${tempo} meses: <strong>R$ ${montante.toLocaleString('pt-BR', {minimumFractionDigits:2, maximumFractionDigits:2})}</strong>`;

    const ctx = document.getElementById('graficoInvestimento').getContext('2d');
    if (window.chartInstance) window.chartInstance.destroy();

    // Gradiente vertical para a linha do gráfico
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, '#006400'); // verde escuro
    gradient.addColorStop(1, '#90EE90'); // verde claro

    // Meses-chave: 25%, 50%, 75%
    const quarter1 = Math.floor(tempo * 0.25);
    const quarter2 = Math.floor(tempo * 0.5);
    const quarter3 = Math.floor(tempo * 0.75);

    // Criação do gráfico
    window.chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: meses,
            datasets: [{
                label: 'Montante (R$)',
                data: montantes,
                borderColor: gradient,
                backgroundColor: 'rgba(144, 238, 144, 0.2)',
                fill: true,
                tension: 0.3,
                pointRadius: meses.map(m => (m === quarter1 || m === quarter2 || m === quarter3 ? 6 : 3)),
                pointBackgroundColor: meses.map(m => 
                    (m === quarter1 || m === quarter2 || m === quarter3 ? '#FFD700' : '#4CAF50'))
            }]
        },
        options: {
            responsive: true,
            animation: {
                duration: 2500,
                easing: 'easeOutQuart'
            },
            plugins: {
                legend: { display: true },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `R$ ${parseFloat(context.raw).toLocaleString('pt-BR', {minimumFractionDigits:2, maximumFractionDigits:2})}`;
                        }
                    }
                }
            },
            scales: {
                y: { title: { display: true, text: 'Montante (R$)' } },
                x: { title: { display: true, text: 'Meses' } }
            }
        }
    });
});
