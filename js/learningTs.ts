console.log("Hello, TypeScript!");
let edad: number = 28;
edad = 10;

let nombre: string = "Adrian";
nombre = '10'.toString();

let esDesarrollador: boolean = true;

let dni: number | string = 12345678;
dni = "12345678";

enum Color {
    Rojo,
    Verde,
    Azul
};

interface Zona {
    nombre: string;
    codigoPostal: string;
    color?: Color;
}

interface Persona {
    nombre: string;
    edad?: number;
    esDesarrollador: boolean;
    lugarNacimiento?: {
        ciudad: string;
        pais: string;
        zona?: Zona;
      }
    };

const persona: Persona = {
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

const persona2: Persona = {
  nombre: "Maria",
  esDesarrollador: false
}

console.log(persona.lugarNacimiento?.zona?.codigoPostal); // Zona Centro
console.log(persona2.lugarNacimiento?.zona?.nombre); // undefined


const numeros: (number|string)[] = [1, 2, 3, 4, 5];
numeros.push(6);
numeros.push("siete");
console.log(numeros); // [1, 2, 3, 4, 5, 6, "siete"]

let loquesea: any = "Esto puede ser cualquier cosa";
loquesea = 123;
loquesea = { mensaje: "Ahora es un objeto" };
console.log(loquesea); // { mensaje: "Ahora es un objeto" }

const personas: Persona[] = [];
personas.push(persona);
personas.push(persona2);
console.log(personas); // [persona, persona2]

personas.forEach(p => {
  console.log(p.lugarNacimiento?.zona?.codigoPostal);
});

function saludar(nombre: string): string {
    return `Hola, ${nombre}!`;
}

console.log(saludar("Adrian")); // Hola, Adrian!

function error(message: string): void {
    throw new Error(message);
}

const sumar = (a: number, b: number): number => a + b;

console.log(sumar(5, 3)); // 8

type Operacion = 2 | 4 | 6;

function es246(num: Operacion): boolean {
  return true;
}

const result = es246(6); // true


interface Animal {
    talla: number;
    peso: number;
    especie: string;
    esDomestico: boolean;
};

const perro: Animal = {
    talla: 50,
    peso: 20,
    especie: "Canis lupus familiaris",
    esDomestico: true
};

console.log(perro);

const queEsEsto = <T>(obj: T): T => {
  return obj;
};

const response  = queEsEsto(perro); // Animal
const response2 = queEsEsto(persona2); // Persona

console.log(response.especie); // { talla: 50, peso: 20, especie: "Canis lupus familiaris", esDomestico: true }
console.log(response2.lugarNacimiento?.zona); // { nombre: "Maria", esDesarrollador: false }




