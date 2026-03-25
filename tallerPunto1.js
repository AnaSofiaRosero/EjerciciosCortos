// 1. Tipos de Variables (var, let, const)

// Ejercicio 1.1
var nombre = "Sofia";
console.log(nombre);

nombre = "Ana";
console.log(nombre);
/*var nos permite declarar una variable y reasignar 
su valor, por eso se puede cambiar de "Sofia" a "Ana".*/


// Ejercicio 1.2
const nombreConst = "Sofia";
/*Error: const no nos permite reasignar, porque crea una variable 
constante. Por eso al intentar cambiar el valor genera error.*/


// Ejercicio 1.3
if (false) {
  let edad = 20;
}
/*Lo que pasa es que let tiene scope de bloque, es decir, solo existe dentro del if.
Como la condición no se cumple, la variable ni siquiera se crea y no puede usarse fuera*/