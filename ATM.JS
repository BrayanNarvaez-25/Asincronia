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

// Saldo disponible simulado
const SALDO = 500;

function retirarDinero(monto) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (monto <= SALDO) {
        const restante = SALDO - monto;
        resolve(`Retiro exitoso de $${monto}. Saldo restante: $${restante}`);
      } else {
        reject("Fondos insuficientes. Límite de retiro: $500");
      }
    }, 1500); // 1.5 segundos
  });
}

// Consumo — caso exitoso
retirarDinero(200)
  .then((msg) => console.log(msg))
  .catch((err) => console.error(err));

// Consumo — caso fallido
retirarDinero(600)
  .then((msg) => console.log(msg))
  .catch((err) => console.error(err));