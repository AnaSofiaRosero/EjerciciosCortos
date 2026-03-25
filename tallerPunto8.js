
// 8. Objetos y Clases

// Ejercicio 8.1
let libro = {
  titulo: "Tres promesas",
  autor: "Ana Sofia",
  mostrarInfo: function () {
    console.log(this.titulo + " - " + this.autor);
  }
};

libro.mostrarInfo();


// Ejercicio 8.2
class Animal {
  constructor(nombre) {
    this.nombre = nombre;
  }

  saludar() {
    return "Hola soy " + this.nombre;
  }
}

let animal1 = new Animal("Spike");
console.log(animal1.saludar());


// Ejercicio 8.3
class Perro extends Animal {
  constructor(nombre, raza) {
    super(nombre);
    this.raza = raza;
  }
}

let perro1 = new Perro("Yeontan", "Pomerania");
console.log(perro1.saludar());