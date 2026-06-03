/* ============================================================
   data.js — Catálogo mock de productos
   ============================================================ */

const PRODUCTOS = [
  {
    id: 0,
    nombre: "Jugo Edición Verano",
    precio: 105.36,
    volumen_ml: 300,
    rating: 5,
    imagen: "assets/img/hero-juice.svg",
  },
  {
    id: 1,
    nombre: "Jugo Verde Detox",
    precio: 110.3,
    volumen_ml: 300,
    rating: 5,
    imagen: "assets/img/juice-1.svg",
  },
  {
    id: 2,
    nombre: "Jugo de Fresa",
    precio: 120.0,
    volumen_ml: 300,
    rating: 5,
    imagen: "assets/img/juice-2.svg",
  },
  {
    id: 3,
    nombre: "Jugo de Naranja",
    precio: 105.89,
    volumen_ml: 300,
    rating: 5,
    imagen: "assets/img/juice-3.svg",
  },
  {
    id: 4,
    nombre: "Jugo de Manzana",
    precio: 118.23,
    volumen_ml: 300,
    rating: 5,
    imagen: "assets/img/juice-4.svg",
  },
  {
    id: 5,
    nombre: "Jugo de Mango",
    precio: 118.23,
    volumen_ml: 300,
    rating: 5,
    imagen: "assets/img/juice-4.svg",
  },
  {
    id: 6,
    nombre: "Jugo de Tamarindo",
    precio: 118.23,
    volumen_ml: 300,
    rating: 5,
    imagen: "assets/img/juice-4.svg",
  },
  {
    id: 7,
    nombre: "Jugo de Piña",
    precio: 118.23,
    volumen_ml: 300,
    rating: 5,
    imagen: "assets/img/juice-4.svg",
  },
];

function buscarProductoPorId(id) {
  return window._drinks.find((p) => +p.idDrink === id);
}
