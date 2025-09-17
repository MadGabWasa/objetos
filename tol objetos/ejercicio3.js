// Ejercicio 3: Remover a un participante del tablero

function removerParticipante(tablero, nombre) {
    delete tablero[nombre];
    return tablero;
}

