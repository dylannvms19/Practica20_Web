console.log("Seccion de funciones");
console.log("");

function presentarProducto(nombre = "producto generico",precio=0) {
    return "Producto: "+nombre + " Precio: $"+precio;
}

//funciones declaradas
console.log(presentarProducto("Laptop",15000));
console.log(presentarProducto());

//funciones anonimas
let multiplicar = function(num1,num2) {
    return num1 * num2;
}

console.log("");

console.log("Resultado multiplicacion: "+multiplicar(3,4));
console.log("");

//funcion flecha
console.log("");

let dividir = (num1,num2)=>{
    return num1 / num2;
}
console.log("Resultado division: "+dividir(10,2));
console.log("");

//funcion autoinvocada
(async function() {
    console.log("Hola desde funcion autoinvocada");
    
})()
console.log("");

console.log("Arreglos dinamicos");
console.log("");

let frutas = ["manzana","pera","uva"]

console.log("Arreglo inicial: "+frutas);

frutas.push("mango")
console.log("Arreglo despues de push: "+frutas);

let ultimaFruta = frutas.pop();
console.log("Arreglo despues del pop: "+frutas);

let primeraFruta = frutas.shift();
console.log("Arreglo despues del shift: "+frutas);

//Objeto

console.log("");

const estudiante = {
    nombre: "Mariana",
    edad: 20,
    carrera: "MVZ",
    materias: ["java","estructura de datos"]
};

console.log("Nombre: ",estudiante.nombre);
