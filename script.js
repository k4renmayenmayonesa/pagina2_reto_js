const botonCalcular = document.getElementById('Calcular');

botonCalcular.addEventListener('click', function() {
    const a = parseFloat(document.getElementById('valorA').value);
    const b = parseFloat(document.getElementById('valorB').value);
    const c = parseFloat(document.getElementById('valorC').value);

    const discriminante = b * b - 4 * a * c;

    let mensaje;

    if (discriminante > 0) {
        const x1 = (-b + Math.sqrt(discriminante)) / (2 * a);
        const x2 = (-b - Math.sqrt(discriminante)) / (2 * a);
        mensaje = `Las raíces son reales y distintas: x1 = ${x1.toFixed(2)}, x2 = ${x2.toFixed(2)}`;
    } else if (discriminante === 0) {
        const x = -b / (2 * a);
        mensaje = `La raíz es real y única: x = ${x.toFixed(2)}`;
    } else {
        mensaje = 'La ecuación no tiene raíces reales.';
    }

    alert(mensaje);
});