function calcular() {
    // 1. Captura de datos
    let nota1 = parseFloat(document.getElementById("n1").value);
    let nota2 = parseFloat(document.getElementById("n2").value);
    let nota3 = parseFloat(document.getElementById("n3").value);

    // 2. Operación matemática
    let promedio = (nota1 + nota2 + nota3) / 3;

    // 3. Condicional y salida
    let mensaje = "";
    if (promedio >= 60) {
        mensaje = "Aprobado con " + promedio.toFixed(2);
    } else {
        mensaje = "Reprobado con " + promedio.toFixed(2);
    }

    document.getElementById("resultado").innerText = mensaje;
}