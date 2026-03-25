// 7. Arrays

// Ejercicio 7.1
let frutas = ["Manzana", "Banana"];

frutas.push("Naranja");
console.log(frutas);

frutas.pop();
console.log(frutas);


// Ejercicio 7.2
let numeros = [1, 2, 3];

let porDos = numeros.map(n => n * 2);
console.log(porDos);

let mayores = numeros.filter(n => n > 1);
console.log(mayores);


// Ejercicio 7.3
frutas.forEach(f => console.log(f));

console.log(frutas.find(f => f === "Banana"));
console.log(frutas.findIndex(f => f === "Manzana"));