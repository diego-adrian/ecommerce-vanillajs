// Aqui tenemos que generar el codigo
// www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita
const daysOfWeek = {
  domingo: "Domingo",
  lunes: "Lunes",
  martes: "Martes",
  miércoles: "Miércoles",
  jueves: "Jueves",
  viernes: "Viernes",
  sábado: "Sábado",
};

document.addEventListener("DOMContentLoaded", async () => {
  function getDayOfWeek(date, asdasdasdasdas) {
    // console.log(domingo, lunes, martes, miércoles, jueves, viernes, sábado);
    const day = date.getDay(); // 0 (Domingo) a 6 (Sábado)
    // const daysOfWeek = [
    //   "domingo",
    //   "lunes",
    //   "martes",
    //   "miércoles",
    //   "jueves",
    //   "viernes",
    //   "sábado",
    // ];
    return daysOfWeek[Object.keys(asdasdasdasdas)[day]]; // Devuelve el nombre del día de la semana
  }

  async function getData() {
    try {
      const response = await fetch(
        "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita",
      );
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  getData();

  const heroTitle = document.getElementById("hero-title");
  heroTitle.textContent = `Jugos para refrescar\n para el día ${getDayOfWeek(new Date(), daysOfWeek)}`;
});
