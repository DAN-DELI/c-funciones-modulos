import { saludoPersonalizado,
    calcularPromedio,
    contarHasta,
    flechaContaHasra,
    valorTotal, 
    valorSubtotal,
    valorIVA,
    mostrarResultadoPrimo} from './modulo/index.js';


// === EJERCICIO 1 ===
console.log("=== EJERCICIO 1 ===");
let nombreUsuario = prompt("Por favor, ingresa tu nombre:");
let mensajeSaludo = saludoPersonalizado(nombreUsuario);
console.log(mensajeSaludo);

// === EJERCICIO 2 ===
console.log("\n=== EJERCICIO 2 ===");
let nota1 = parseFloat(prompt("Ingrese la primera nota:"));
let nota2 = parseFloat(prompt("Ingrese la segunda nota:"));
let nota3 = parseFloat(prompt("Ingrese la tercera nota:"));

console.log(calcularPromedio(nota1, nota2, nota3));

// === EJERCCICIO 3 ===
console.log("\n=== EJERCICIO 3 ===");
let n = parseInt(prompt("Ingrese un número para contar hasta él:"));
console.log(`Contando desde 1 hasta ${n} usando funcion tradicional:`);
contarHasta(n);

console.log(`\nContando desde 1 hasta ${n} usando función flecha:`);
flechaContaHasra(n);

// === EJERCICIO 4 === 
console.log("\n=== EJERCICIO 3 ===");
let precio = parseInt(prompt("Ingrese el precio del producto:"));
let cantidad = parseInt(prompt("Ingrese la cantidad del producto:"));

// Validar si son números
if (isNaN(precio) || isNaN(cantidad)) {
  console.log("Por favor ingrese solo valores numéricos.");
  alert("Por favor ingrese solo valores numéricos.");
} else {
  let subtotal = valorSubtotal(precio, cantidad);
  let iva = valorIVA(subtotal);
  let total = valorTotal(subtotal, iva);

  console.log(`Cantidad = ${cantidad} \nPrecio unitario = $${precio}`);
  console.log("Subtotal: $" + subtotal.toFixed(2));
  console.log("IVA (19%): $" + iva.toFixed(2));
  console.log("Total a pagar: $" + total.toFixed(2));
}

// == EJERCICIO 3 ===
console.log("\n=== EJERCICIO 5 ===");

let number = parseInt(prompt("Ingrese un número para verificar si es primo:"));

let resultado = mostrarResultadoPrimo(number);

console.log(resultado);
