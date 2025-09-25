// Cria 10 inputs dinamicamente
const containerInputs = document.getElementById('inputsNumeros');
for (let i = 1; i <= 10; i++) {
    const input = document.createElement('input');
    input.type = 'number';
    input.placeholder = `Digite o ${i}º número`;
    input.required = true;
    containerInputs.appendChild(input);
}

// Evento do formulário
document.getElementById('formNumeros').addEventListener('submit', function(e) {
    e.preventDefault();

    const inputs = containerInputs.querySelectorAll('input');
    let pares = 0;
    let impares = 0;
    let resultadoHTML = '<p>Números digitados:</p>';

    inputs.forEach(input => {
        const num = parseInt(input.value);
        const classe = (num % 2 === 0) ? 'par' : 'impar';
        resultadoHTML += `<span class="numero ${classe}">${num}</span>`;
        if (num % 2 === 0) {
            pares++;
        } else {
            impares++;
        }
    });

    resultadoHTML += `<p>Quantidade de pares: <strong>${pares}</strong></p>`;
    resultadoHTML += `<p>Quantidade de ímpares: <strong>${impares}</strong></p>`;

    document.getElementById('resultado').innerHTML = resultadoHTML;
});
