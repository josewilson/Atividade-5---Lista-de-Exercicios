document.getElementById('calcularBtn').addEventListener('click', function() {
    let popA = parseFloat(document.getElementById('popA').value);
    let taxaA = parseFloat(document.getElementById('taxaA').value) / 100;
    let popB = parseFloat(document.getElementById('popB').value);
    let taxaB = parseFloat(document.getElementById('taxaB').value) / 100;

    let anos = 0;
    let tabelaBody = document.querySelector('#tabelaEvolucao tbody');
    tabelaBody.innerHTML = ''; // Limpa tabela antes de preencher

    while (popA < popB) {
        anos++;
        popA += popA * taxaA;
        popB += popB * taxaB;

        let row = document.createElement('tr');
        row.innerHTML = `
            <td>${anos}</td>
            <td>${Math.round(popA)}</td>
            <td>${Math.round(popB)}</td>
        `;
        tabelaBody.appendChild(row);
    }

    document.getElementById('resultado').innerHTML =
        `Serão necessários <strong>${anos}</strong> anos para que a população do país A ultrapasse ou iguale a do país B.<br>` +
        `População final: A = ${Math.round(popA)}, B = ${Math.round(popB)}`;

    document.getElementById('tabelaEvolucao').style.display = 'table'; // Mostra a tabela
});
