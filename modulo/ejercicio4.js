// = EJERCICIO 4 =
// Funciones para calcular subtotal, IVA y total

export function valorSubtotal(precio, cantidad) {
    let subtotal = precio * cantidad;
    return subtotal;
}

export function valorIVA(precio) {
    let iva = precio * 0.19;
    return iva;
}

export function valorTotal(iva, subtotal) {
    let total = iva + subtotal;
    return total;
}
