// Referencias a los elementos del DOM
const formulario = document.getElementById("formulario");
const inputNumero = document.getElementById("numero");
const resultado = document.getElementById("resultado");

// Calcula el factorial de n (usa BigInt para soportar números grandes)
function factorial(n) {
  let total = 1n;
  for (let i = 2n; i <= BigInt(n); i++) {
    total *= i;
  }
  return total;
}

// Convierte el texto ingresado a número y valida que sea de tipo number válido
function obtenerNumero(texto) {
  if (texto.trim() === "") return null;

  const numero = Number(texto);

  // typeof NaN también es number, se revisa con Number.isNaN
  if (typeof numero !== "number" || Number.isNaN(numero)) return null;

  return numero;
}

function mostrarError(mensaje) {
  resultado.textContent = mensaje;
  resultado.className = "error";
  // Se vuelve a solicitar el dato: se limpia y se enfoca el input
  inputNumero.value = "";
  inputNumero.focus();
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  // Se guarda el dato ingresado por el usuario
  const numero = obtenerNumero(inputNumero.value);

  if (numero === null) {
    mostrarError("Error: el dato ingresado no es un número. Inténtalo de nuevo.");
    return;
  }

  if (!Number.isInteger(numero) || numero < 0) {
    mostrarError("Error: el factorial solo existe para números enteros mayores o iguales a 0. Inténtalo de nuevo.");
    return;
  }

  const res = factorial(numero);
  resultado.textContent = `El factorial de ${numero} es: ${res}`;
  resultado.className = "ok";
  console.log(`${numero}! = ${res}`);
});
