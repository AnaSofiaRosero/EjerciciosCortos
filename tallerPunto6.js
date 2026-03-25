// 6. Scope y Contextos


// Ejercicio 6.1
let global = "Soy la variable global :o";

function prueba() {
  let local = "Soy la variable local :)";

  console.log(global); 
  console.log(local);  
}

prueba();

console.log(global);

/*Variables:
Las variables globales son accesible en todo el programa
Las varibales locales solo dentro de la función*/


// Ejercicio 6.2
let coche = {
  marca: "Toyota",
  mostrarMarca: function () {
    console.log(this.marca);
  }
};

coche.mostrarMarca();

/*this hace referencia al objeto donde se está ejecutando el método.
En este caso, this.marca es "Toyota".*/