document.getElementById('calcularBtn').addEventListener('click', function() {
    const salarioInput = parseFloat(document.getElementById('salarioInicial').value);

    if (isNaN(salarioInput) || salarioInput <= 0) {
        alert("Digite um salário inicial válido!");
        return;
    }

    let salario = salarioInput;
    let percentual = 0.0015; // 0,15%
    const anoAtual = new Date().getFullYear();

    const tabelaBody = document.querySelector('#tabelaSalarios tbody');
    tabelaBody.innerHTML = '';

    let anos = [];
    let salarios = [];
    let percentuais = [];

    const percentualMax = 0.15; // 15% ao ano

    for (let ano = 1996; ano <= anoAtual; ano++) {
        salario += salario * percentual;

        anos.push(ano);
        salarios.push(parseFloat(salario.toFixed(2)));
        percentuais.push(percentual);

        percentual = Math.min(percentual * 2, percentualMax);
    }

    // Preencher tabela com cores graduais mais claras
    const salarioMin = Math.min(...salarios);
    const salarioMax = Math.max(...salarios);

    let salarioTemp = salarioInput;
    percentual = 0.0015;

    for (let i = 0; i < anos.length; i++) {
        salarioTemp += salarioTemp * percentual;

        // Gradiente verde clarinho -> verde médio
        const intensidade = Math.floor(((salarioTemp - salarioMin) / (salarioMax - salarioMin)) * 120); // 0 a 120
        const corFundo = `rgb(${220 - intensidade}, ${255 - intensidade}, ${220})`; 

        const row = document.createElement('tr');
        row.style.backgroundColor = corFundo;
        row.innerHTML = `
            <td>${anos[i]}</td>
            <td>R$ ${salarioTemp.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
            <td>${(percentual * 100).toFixed(2)}%</td>
        `;
        tabelaBody.appendChild(row);

        percentual = Math.min(percentual * 2, percentualMax);
    }

    document.getElementById('resultado').innerHTML = `Salário atual: R$ ${salarios[salarios.length - 1].toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    document.getElementById('tabelaSalarios').style.display = 'table';

    // Criar gráfico
    const ctx = document.getElementById('graficoSalarios').getContext('2d');
    if (window.chartInstance) window.chartInstance.destroy();

    window.chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: anos,
            datasets: [{
                label: 'Salário',
                data: salarios,
                borderColor: '#4CAF50',
                backgroundColor: 'rgba(76, 175, 80, 0.2)',
                fill: true,
                tension: 0.2,
                pointRadius: 3,
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: true },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `R$ ${context.raw.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    title: { display: true, text: 'Salário (R$)' }
                },
                x: {
                    title: { display: true, text: 'Ano' }
                }
            }
        }
    });
});
