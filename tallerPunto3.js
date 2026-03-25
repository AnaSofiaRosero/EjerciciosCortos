// 3. Conversión de Tipos (Implícita y Explícita)

// Ejercicio 3.1
let numero1 = 10;
let numero2 = "5";

console.log(numero1 + numero2); 
/*En numero1 + numero2, javascript convierte el número 
a string y concatena por eso nos da 105*/

console.log(numero1 * numero2); 
/*En numero1 * numero2, javascript convierte
el string a número por eso da 50*/



// Ejercicio 3.2
console.log(String(25)); 
console.log(Number("100")); 

console.log(Boolean("")); 
console.log(Boolean("hola")); 
