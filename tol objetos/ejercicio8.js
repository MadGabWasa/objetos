// Ejercicio 8: Calcular el puntaje total de todos los participantes

function calcularPuntajeTotal(tablero) {
    return Object.values(tablero).reduce((total, puntos) => total + puntos, 0);
}