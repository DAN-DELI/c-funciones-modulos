// === EJERCICIO 5 ===
// Determinar si un número es primo

// Función para validar que el valor sea numérico
export function validarNumero(number) {
  if (isNaN(number) || number <= 1 || !Number.isInteger(number)) {
    return false;
  }
  return true;
}

// Función para contar cuántos divisores tiene el número
export function contarDivisores(number) {
  let divisores = 0;

  for (let i = 1; i <= number; i++) {
    if (number % i === 0) {
      divisores++;
    }
  }

  return divisores;
}

// Función para mostrar el resultado final
export function mostrarResultadoPrimo(number) {
  if (!validarNumero(number)) {
    return "Por favor ingrese un número entero mayor que 1.";
  }

  let divisores = contarDivisores(number);

  if (divisores === 2) {
    return `El número ${number} es primo.`;
  } else {
    return `El número ${number} no es primo.`;
  }
}

