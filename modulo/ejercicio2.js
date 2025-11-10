// = EJERCICIO 2 =
// funcion que resiva 3 notas y retorne si aprobo o reprobo

export function calcularPromedio(nota1, nota2, nota3) {
  // Validar si todas las notas son números
  if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
    return "Por favor ingrese solo valores numéricos.";
  }

  let promedio = (nota1 + nota2 + nota3) / 3;

  if (promedio >= 3.0) {
    return "El estudiante aprobó con un promedio de " + promedio.toFixed(2);
  } else {
    return "El estudiante reprobó con un promedio de " + promedio.toFixed(2);
  }
}

