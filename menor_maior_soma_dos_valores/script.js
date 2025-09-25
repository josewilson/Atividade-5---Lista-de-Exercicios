const formNumeros = document.getElementById('formNumeros');
const formValores = document.getElementById('formValores');
const containerInputs = document.getElementById('inputsNumeros');
const resultado = document.getElementById('resultado');

formNumeros.addEventListener('submit', function(e) {
    e.preventDefault();
    containerInputs.innerHTML = '';
    resultado.innerHTML = '';

    const quantidade = parseInt(document.getElementById('numQuantidade').value);

    if (quantidade < 1) {
        alert("Digite uma quantidade válida!");
        return;
    }

    for (let i = 1; i <= quantidade; i++) {
        const input = document.createElement('input');
        input.type = 'number';
        input.placeholder = `Digite o ${i}º número`;
        input.required = true;
        containerInputs.appendChild(input);
    }

    formValores.style.display = 'block';
});

formValores.addEventListener('submit', function(e) {
    e.preventDefault();
    const inputs = containerInputs.querySelectorAll('input');
    let numeros = [];
    inputs.forEach(input => {
        numeros.push(parseFloat(input.value));
    });

    const menor = Math.min(...numeros);
    const maior = Math.max(...numeros);
    const soma = numeros.reduce((acc, val) => acc + val, 0);

    let numerosHTML = numeros.map(num => {
        if (num === menor) return `<span class="menor">${num}</span>`;
        if (num === maior) return `<span class="maior">${num}</span>`;
        return num;
    }).join(', ');

    resultado.innerHTML = `
        Números informados: ${numerosHTML}<br>
        Menor valor: <span class="menor">${menor}</span><br>
        Maior valor: <span class="maior">${maior}</span><br>
        Soma dos valores: <span class="soma">${soma}</span>
    `;
});
