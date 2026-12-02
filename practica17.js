console.log("Seccion de tipos de datos");
console.log("");

let nombre = "Mariana";          // string
let edad = 20;                   // number
let estatura = 1.65;             // number (decimal)
let esEstudiante = true;         // boolean
let sinValor;                    // undefined
let vacio = null;                // null
let grande = 12345678901234567890n; // bigint
let id = Symbol("id");           // symbol

console.log("Nombre: "+nombre+" -> "+typeof nombre);
console.log("Edad: "+edad+" -> "+typeof edad);
console.log("Estatura: "+estatura+" -> "+typeof estatura);
console.log("Es estudiante: "+esEstudiante+" -> "+typeof esEstudiante);
console.log("Sin valor: "+sinValor+" -> "+typeof sinValor);
console.log("Vacio: "+vacio+" -> "+typeof vacio);
console.log("Grande: "+grande+" -> "+typeof grande);
console.log("Id: "+id.toString()+" -> "+typeof id);
console.log("");

//tipos de datos no primitivos
let materias = ["java","estructura de datos","bioquimica"];
const persona = {
    nombre: "Mariana",
    edad: 20,
    carrera: "MVZ"
};
function saludar() {
    return "Hola";
}

console.log("Arreglo -> "+typeof materias);
console.log("Objeto -> "+typeof persona);
console.log("Funcion -> "+typeof saludar);
console.log("");

//conversion de tipos
console.log("Conversion de tipos");
console.log("");

console.log("5 + 5 = "+(5 + 5));
console.log("'5' + 5 = "+('5' + 5));
console.log("'5' - 2 = "+('5' - 2));
console.log("Number('10') = "+Number("10")+" -> "+typeof Number("10"));
console.log("String(99) = "+String(99)+" -> "+typeof String(99));
console.log("parseInt('42.7') = "+parseInt("42.7"));
console.log("parseFloat('42.7') = "+parseFloat("42.7"));
console.log("Number('hola') = "+Number("hola"));
console.log("");

console.log("Seccion de operadores logicos");
console.log("");

let a = true;
let b = false;

//AND
console.log("true && true = "+(a && a));
console.log("true && false = "+(a && b));
console.log("");

//OR
console.log("true || false = "+(a || b));
console.log("false || false = "+(b || b));
console.log("");

//NOT
console.log("!true = "+(!a));
console.log("!false = "+(!b));
console.log("");

//operadores de comparacion combinados
let nota = 85;
let asistencia = 90;

console.log("Nota: "+nota+" Asistencia: "+asistencia);
console.log("Aprueba (nota >= 70 && asistencia >= 80): "+(nota >= 70 && asistencia >= 80));
console.log("Extraordinario (nota < 70 || asistencia < 80): "+(nota < 70 || asistencia < 80));
console.log("No reprobo !(nota < 70): "+(!(nota < 70)));
console.log("");

//igualdad
console.log("5 == '5' -> "+(5 == '5'));
console.log("5 === '5' -> "+(5 === '5'));
console.log("5 != '5' -> "+(5 != '5'));
console.log("5 !== '5' -> "+(5 !== '5'));
console.log("");

//operador nullish
let usuario = null;
console.log("usuario ?? 'invitado' -> "+(usuario ?? "invitado"));
let cero = 0;
console.log("cero || 'valor por defecto' -> "+(cero || "valor por defecto"));
console.log("cero ?? 'valor por defecto' -> "+(cero ?? "valor por defecto"));
console.log("");

console.log("Seccion de truthy y falsy");
console.log("");

//valores falsy
console.log("Valores falsy");
console.log("");

let falsys = [false, 0, -0, 0n, "", null, undefined, NaN];

falsys.forEach(function(valor){
    console.log("Valor: "+String(valor)+" -> Boolean: "+Boolean(valor));
});
console.log("");

//valores truthy
console.log("Valores truthy");
console.log("");

console.log("true -> "+Boolean(true));
console.log("1 -> "+Boolean(1));
console.log("-1 -> "+Boolean(-1));
console.log("'hola' -> "+Boolean("hola"));
console.log("'0' -> "+Boolean("0"));
console.log("'false' -> "+Boolean("false"));
console.log("[] -> "+Boolean([]));
console.log("{} -> "+Boolean({}));
console.log("function(){} -> "+Boolean(function(){}));
console.log("");

//uso en condiciones
let texto = "";

if (texto) {
    console.log("El texto tiene contenido");
} else {
    console.log("El texto esta vacio (falsy)");
}

let lista = [];

if (lista) {
    console.log("Un arreglo vacio es truthy");
}

if (lista.length) {
    console.log("La lista tiene elementos");
} else {
    console.log("La lista no tiene elementos (length 0 es falsy)");
}
console.log("");

//doble negacion
console.log("!!'hola' -> "+(!!"hola"));
console.log("!!0 -> "+(!!0));
console.log("!!null -> "+(!!null));
console.log("");

//operadores logicos con valores truthy y falsy
console.log("'hola' && 'mundo' -> "+("hola" && "mundo"));
console.log("0 && 'mundo' -> "+(0 && "mundo"));
console.log("'' || 'por defecto' -> "+("" || "por defecto"));
console.log("'valor' || 'por defecto' -> "+("valor" || "por defecto"));
