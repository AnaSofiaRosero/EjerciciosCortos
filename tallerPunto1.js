// 1. Tipos de Variables (var, let, const)

// Ejercicio 1.1
var nombre = "Sofia";
console.log(nombre);

nombre = "Ana";
console.log(nombre);

// Ejercicio 1.2
const nombreConst = "Sofia";
// nombreConst = "Ana"; // ❌ Error: const no se puede reasignar

// Ejercicio 1.3
if (false) {
  let edad = 20;
}
// console.log(edad); // ❌ Error: let tiene scope de bloque