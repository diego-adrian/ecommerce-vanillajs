"use strict";
var _a, _b, _c, _d, _e;
console.log("Hello, TypeScript!");
let edad = 28;
edad = 10;
let nombre = "Adrian";
nombre = '10'.toString();
let esDesarrollador = true;
let dni = 12345678;
dni = "12345678";
var Color;
(function (Color) {
    Color[Color["Rojo"] = 0] = "Rojo";
    Color[Color["Verde"] = 1] = "Verde";
    Color[Color["Azul"] = 2] = "Azul";
})(Color || (Color = {}));
;
;
const persona = {
    nombre: "Adrian",
    edad: 28,
    esDesarrollador: true,
    lugarNacimiento: {
        ciudad: "Madrid",
        pais: "España",
        zona: {
            nombre: "Zona Centro",
            codigoPostal: "28001",
            color: Color.Verde
        }
    }
};
const persona2 = {
    nombre: "Maria",
    esDesarrollador: false
};
console.log((_b = (_a = persona.lugarNacimiento) === null || _a === void 0 ? void 0 : _a.zona) === null || _b === void 0 ? void 0 : _b.codigoPostal); // Zona Centro
console.log((_d = (_c = persona2.lugarNacimiento) === null || _c === void 0 ? void 0 : _c.zona) === null || _d === void 0 ? void 0 : _d.nombre); // undefined
const numeros = [1, 2, 3, 4, 5];
numeros.push(6);
numeros.push("siete");
console.log(numeros); // [1, 2, 3, 4, 5, 6, "siete"]
let loquesea = "Esto puede ser cualquier cosa";
loquesea = 123;
loquesea = { mensaje: "Ahora es un objeto" };
console.log(loquesea); // { mensaje: "Ahora es un objeto" }
const personas = [];
personas.push(persona);
personas.push(persona2);
console.log(personas); // [persona, persona2]
personas.forEach(p => {
    var _a, _b;
    console.log((_b = (_a = p.lugarNacimiento) === null || _a === void 0 ? void 0 : _a.zona) === null || _b === void 0 ? void 0 : _b.codigoPostal);
});
function saludar(nombre) {
    return `Hola, ${nombre}!`;
}
console.log(saludar("Adrian")); // Hola, Adrian!
function error(message) {
    throw new Error(message);
}
const sumar = (a, b) => a + b;
console.log(sumar(5, 3)); // 8
function es246(num) {
    return true;
}
const result = es246(6); // true
;
const perro = {
    talla: 50,
    peso: 20,
    especie: "Canis lupus familiaris",
    esDomestico: true
};
console.log(perro);
const queEsEsto = (obj) => {
    return obj;
};
const response = queEsEsto(perro); // Animal
const response2 = queEsEsto(persona2); // Persona
console.log(response.especie); // { talla: 50, peso: 20, especie: "Canis lupus familiaris", esDomestico: true }
console.log((_e = response2.lugarNacimiento) === null || _e === void 0 ? void 0 : _e.zona); // { nombre: "Maria", esDesarrollador: false }
