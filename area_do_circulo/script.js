let raioAtual = 0; // Raio atual do círculo desenhado

document.getElementById('calcularBtn').addEventListener('click', function() {
    let raioNovo = parseFloat(document.getElementById('raio').value);
    const resultadoDiv = document.getElementById('resultado');
    const canvas = document.getElementById('canvasCirculo');
    const ctx = canvas.getContext('2d');

    if (isNaN(raioNovo) || raioNovo <= 0) {
        resultadoDiv.innerHTML = "Por favor, insira um valor válido para o raio.";
        return;
    }

    const canvasCenterX = canvas.width / 2;
    const canvasCenterY = canvas.height / 2;
    const escalaMax = 120; // Raio máximo do círculo no canvas
    const escalaRaio = Math.min(raioNovo, escalaMax);

    const incremento = (escalaRaio - raioAtual) / 30; // Suavidade da animação
    let passo = 0;

    function animar() {
        if (passo <= 30) {
            let raioAnimado = raioAtual + incremento * passo;

            // Limpa canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Gradiente radial
            let gradiente = ctx.createRadialGradient(
                canvasCenterX, canvasCenterY, 0,
                canvasCenterX, canvasCenterY, raioAnimado
            );
            gradiente.addColorStop(0, 'rgba(144,238,144,0.8)');
            gradiente.addColorStop(1, 'rgba(0,128,0,0.4)');

            // Desenha círculo
            ctx.beginPath();
            ctx.arc(canvasCenterX, canvasCenterY, raioAnimado, 0, 2 * Math.PI);
            ctx.fillStyle = gradiente;
            ctx.fill();

            // Contorno
            ctx.strokeStyle = '#4CAF50';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Calcula área e perímetro
            let area = Math.PI * Math.pow(raioAnimado, 2);
            let perimetro = 2 * Math.PI * raioAnimado;

            // Texto dentro do círculo
            ctx.fillStyle = '#000';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(`Raio: ${raioAnimado.toFixed(2)}`, canvasCenterX, canvasCenterY - 15);
            ctx.fillText(`Área: ${area.toFixed(2)}`, canvasCenterX, canvasCenterY);
            ctx.fillText(`Perímetro: ${perimetro.toFixed(2)}`, canvasCenterX, canvasCenterY + 15);

            // Atualiza resultado fora do canvas
            resultadoDiv.innerHTML =
                `Para um círculo de raio <strong>${raioAnimado.toFixed(2)}</strong>:<br>` +
                `Área: <strong>${area.toFixed(2)}</strong><br>` +
                `Perímetro: <strong>${perimetro.toFixed(2)}</strong>`;

            passo++;
            requestAnimationFrame(animar);
        } else {
            raioAtual = escalaRaio;
        }
    }

    animar();
});
