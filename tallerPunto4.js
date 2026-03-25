// 4. Operadores, Condicionales, Ciclos y Excepciones


// Ejercicio 4.1
console.log(10 === "10"); 
console.log(10 == "10");  
/* === compara valor y tipo por ello seria 
false, == solo compara valor osea true*/

// Ejercicio 4.2
let numeroPar = 7;

if (numeroPar % 2 === 0) {
  console.log("Par");
} else {
  console.log("Impar");
}


// Ejercicio 4.3
for (let i = 1; i <= 5; i++) {
  console.log(i);
}


// Ejercicio 4.4
try {
  throw new Error("Lo sentimos, este es un error :(.");
} catch (error) {
  console.log("Chispas, ocurrió un error:", error.message);
}

