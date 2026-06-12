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

function verificarEdad(edad) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (edad >= 18) {
        resolve("Acceso concedido. Bienvenido a la plataforma");
      } else {
        reject("Acceso denegado. Registro permitido solo para mayores de edad");
      }
    }, 1000); // 1 segundo
  });
}

// Caso aprobado
verificarEdad(22)
  .then((msg) => console.log(msg))
  .catch((err) => console.error(err));

// Caso rechazado
verificarEdad(15)
  .then((msg) => console.log(msg))
  .catch((err) => console.error(err));