const miPromesa = new Promise((resolve, reject) => {
  setTimeout(() => {
    const exito = true;
    if (exito) {
      resolve("¡Todo salió bien!");
    } else {
      reject("Algo falló");
    }
  }, 1000); // espera 1 segundo
});

// Consumo con .then() y .catch()
miPromesa
  .then((resultado) => console.log(resultado))
  .catch((error) => console.error(error));

// La promesa que simula la consulta al clima
function consultarClima(ciudad) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        temperatura: "24°C",
        condicion: "Soleado",
        ciudad: ciudad,
      });
    }, 1500);
  });
}

// Función async que consume la promesa
async function mostrarClima(ciudad) {
  try {
    console.log(`Consultando clima en ${ciudad}...`);
    const clima = await consultarClima(ciudad);
    console.log(`Ciudad: ${clima.ciudad}`);
    console.log(`Temperatura: ${clima.temperatura}`);
    console.log(`Condición: ${clima.condicion}`);
  } catch (error) {
    console.error("Error al consultar el clima:", error);
  }
}

// Llamada a la función
mostrarClima("Quito");